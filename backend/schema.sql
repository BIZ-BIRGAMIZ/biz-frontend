-- ==========================================================================
-- BIZ PLATFORM — PRODUCTION PostgreSQL DATABASE SCHEMA
-- Optimized for 1,000,000+ concurrent users
-- Author: BIZ Platform Team
-- ==========================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";      -- Fast text search (GIN index)
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- ==========================================================================
-- 1. USERS TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name       VARCHAR(120),
    phone           VARCHAR(20) UNIQUE NOT NULL,
    email           VARCHAR(120) UNIQUE,
    password_hash   TEXT,
    avatar_url      TEXT,
    role            VARCHAR(20) NOT NULL DEFAULT 'user'
                        CHECK (role IN ('user', 'admin', 'moderator')),
    is_verified     BOOLEAN NOT NULL DEFAULT FALSE,
    is_blocked      BOOLEAN NOT NULL DEFAULT FALSE,
    region          VARCHAR(100),
    district        VARCHAR(100),
    telegram_id     BIGINT UNIQUE,
    refresh_token   TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_login_at   TIMESTAMPTZ
);

-- Indexes for users
CREATE INDEX IF NOT EXISTS idx_users_phone       ON users (phone);
CREATE INDEX IF NOT EXISTS idx_users_email       ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users (telegram_id);
CREATE INDEX IF NOT EXISTS idx_users_role        ON users (role);
CREATE INDEX IF NOT EXISTS idx_users_created_at  ON users (created_at DESC);

-- ==========================================================================
-- 2. LISTINGS (E'LONLAR) TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS listings (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title           VARCHAR(220) NOT NULL,
    description     TEXT,
    category        VARCHAR(80) NOT NULL,
    sub_category    VARCHAR(80),
    district        VARCHAR(100),
    region          VARCHAR(100),
    price_usd       NUMERIC(14, 2),
    deal_type       VARCHAR(30) DEFAULT 'sotish'
                        CHECK (deal_type IN ('sotish', 'ijara', 'xizmat', 'ish', 'bepul')),
    is_vip          BOOLEAN NOT NULL DEFAULT FALSE,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    is_approved     BOOLEAN NOT NULL DEFAULT TRUE,
    views_count     INTEGER NOT NULL DEFAULT 0,
    contacts_count  INTEGER NOT NULL DEFAULT 0,
    -- Geospatial
    lat             DOUBLE PRECISION,
    lng             DOUBLE PRECISION,
    -- Timestamps
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at      TIMESTAMPTZ DEFAULT NOW() + INTERVAL '30 days'
);

-- Indexes for listings (critical for 1M+ rows)
CREATE INDEX IF NOT EXISTS idx_listings_user_id      ON listings (user_id);
CREATE INDEX IF NOT EXISTS idx_listings_category     ON listings (category);
CREATE INDEX IF NOT EXISTS idx_listings_district     ON listings (district);
CREATE INDEX IF NOT EXISTS idx_listings_region       ON listings (region);
CREATE INDEX IF NOT EXISTS idx_listings_is_vip       ON listings (is_vip);
CREATE INDEX IF NOT EXISTS idx_listings_is_active    ON listings (is_active);
CREATE INDEX IF NOT EXISTS idx_listings_created_at   ON listings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listings_price        ON listings (price_usd);
-- Geo index (removed PostGIS dependency)
-- Full-text search
CREATE INDEX IF NOT EXISTS idx_listings_fulltext     ON listings 
    USING GIN (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(description,'')));
-- Combined composite index for common filter queries
CREATE INDEX IF NOT EXISTS idx_listings_cat_district ON listings (category, district, is_active, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listings_vip_active   ON listings (is_vip, is_active, created_at DESC);

-- ==========================================================================
-- 3. LISTING IMAGES TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS listing_images (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    listing_id      UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
    url             TEXT NOT NULL,
    is_main         BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order      SMALLINT DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_listing_images_listing ON listing_images (listing_id, sort_order);

-- ==========================================================================
-- 4. CATEGORIES TABLE (for dynamic category management)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS categories (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL UNIQUE,
    slug            VARCHAR(100) NOT NULL UNIQUE,
    parent_id       INTEGER REFERENCES categories(id),
    icon            VARCHAR(80),
    color_class     VARCHAR(60),
    sort_order      SMALLINT DEFAULT 0,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE
);

-- ==========================================================================
-- 5. FAVORITES (SAQLANGANLAR) TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS favorites (
    id          BIGSERIAL PRIMARY KEY,
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    listing_id  UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, listing_id)
);
CREATE INDEX IF NOT EXISTS idx_favorites_user    ON favorites (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_favorites_listing ON favorites (listing_id);

-- ==========================================================================
-- 6. REVIEWS TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS reviews (
    id          BIGSERIAL PRIMARY KEY,
    from_user   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    to_user     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    listing_id  UUID REFERENCES listings(id) ON DELETE SET NULL,
    rating      SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment     TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reviews_to_user   ON reviews (to_user, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_listing   ON reviews (listing_id);

-- ==========================================================================
-- 7. MESSAGES / CHAT TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS messages (
    id          BIGSERIAL PRIMARY KEY,
    from_user   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    to_user     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    listing_id  UUID REFERENCES listings(id) ON DELETE SET NULL,
    body        TEXT NOT NULL,
    is_read     BOOLEAN NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Composite index for conversation inbox queries
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages (from_user, to_user, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_to_user_read ON messages (to_user, is_read, created_at DESC);

-- ==========================================================================
-- 8. PAYMENTS / VIP ORDERS TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS payments (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID NOT NULL REFERENCES users(id),
    listing_id      UUID REFERENCES listings(id) ON DELETE SET NULL,
    gateway         VARCHAR(30) NOT NULL CHECK (gateway IN ('Click', 'Payme', 'Uzum', 'Stripe', 'Cash')),
    amount_uzs      BIGINT NOT NULL,
    status          VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
    transaction_id  VARCHAR(200),
    plan            VARCHAR(30) DEFAULT 'VIP_7',
    vip_days        SMALLINT DEFAULT 7,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    paid_at         TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_payments_user    ON payments (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_status  ON payments (status);

-- ==========================================================================
-- 9. OTP / SMS VERIFICATION TABLE
-- ==========================================================================
CREATE TABLE IF NOT EXISTS otp_codes (
    id          BIGSERIAL PRIMARY KEY,
    phone       VARCHAR(20) NOT NULL,
    code        CHAR(6) NOT NULL,
    is_used     BOOLEAN NOT NULL DEFAULT FALSE,
    expires_at  TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '5 minutes',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_otp_phone       ON otp_codes (phone, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otp_expires_at  ON otp_codes (expires_at);

-- ==========================================================================
-- 10. ANALYTICS / LISTING VIEWS TABLE (partitioned for performance)
-- ==========================================================================
CREATE TABLE IF NOT EXISTS listing_views (
    id          BIGSERIAL,
    listing_id  UUID NOT NULL,
    user_id     UUID,
    ip_hash     VARCHAR(64),
    user_agent  VARCHAR(200),
    viewed_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
) PARTITION BY RANGE (viewed_at);

-- Create monthly partitions
CREATE TABLE IF NOT EXISTS listing_views_2026_07 PARTITION OF listing_views
    FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');
CREATE TABLE IF NOT EXISTS listing_views_2026_08 PARTITION OF listing_views
    FOR VALUES FROM ('2026-08-01') TO ('2026-09-01');
CREATE TABLE IF NOT EXISTS listing_views_2026_09 PARTITION OF listing_views
    FOR VALUES FROM ('2026-09-01') TO ('2026-10-01');

-- 11. USER CONTACTS (TELEFON KONTAKTLARI) TABLE
-- Foydalanuvchilarning telefon daftarchasini sinxronlash va tanishlarini topish uchun
CREATE TABLE IF NOT EXISTS user_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    contact_name VARCHAR(255),
    contact_phone VARCHAR(20) NOT NULL,
    is_registered BOOLEAN DEFAULT FALSE, -- BIZ platformasida bormi?
    registered_user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Agar ro'yxatdan o'tgan bo'lsa, uning ID si
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, contact_phone)
);

CREATE INDEX IF NOT EXISTS idx_user_contacts_user_id ON user_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_contacts_phone ON user_contacts(contact_phone);

-- ==============================================================================
-- INITIAL DATA SEEDING (Optional)
-- ==============================================================================
-- AUTO-UPDATE updated_at TRIGGER
-- ==========================================================================
CREATE INDEX IF NOT EXISTS idx_views_listing_id ON listing_views (listing_id, viewed_at DESC);

-- ==========================================================================
-- AUTO-UPDATE updated_at TRIGGER
-- ==========================================================================
CREATE OR REPLACE FUNCTION trigger_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at_users
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE PROCEDURE trigger_set_updated_at();

CREATE TRIGGER set_updated_at_listings
    BEFORE UPDATE ON listings
    FOR EACH ROW EXECUTE PROCEDURE trigger_set_updated_at();

-- ==========================================================================
-- SEED INITIAL CATEGORIES
-- ==========================================================================
INSERT INTO categories (name, slug, icon, color_class, sort_order) VALUES
    ('Xizmat Ko''rsatish & Usta',     'xizmatlar',         'wrench',    'cat-icon-emerald', 1),
    ('Kunlik Ish & Ishchilar',         'kunlik-ish',        'briefcase', 'cat-icon-indigo',  2),
    ('Uy & Ko''chmas Mulk',            'kochmas-mulk',      'building-2','cat-icon-amber',   3),
    ('Bozor & Mahsulotlar',            'bozor-sotuv',       'store',     'cat-icon-cyan',    4),
    ('Qishloq Texnikasi & Traktor',    'qishloq-texnikasi', 'tractor',   'cat-icon-teal',    5),
    ('Chorva & Yem-Xashak',            'chorvachilik',      'sprout',    'cat-icon-rose',    6),
    ('Yuk Tashish & Kirakashlik',      'yuk-tashish',       'truck',     'cat-icon-orange',  7),
    ('Texnika & Uskunalar',            'texnika',           'cpu',       'cat-icon-purple',  8)
ON CONFLICT (slug) DO NOTHING;
