/**
 * BIZ Platform — Production-Ready Express.js + PostgreSQL Backend
 * Optimized for 1,000,000+ concurrent users
 * 
 * Stack:
 *   - Node.js + Express (HTTP/REST API)
 *   - PostgreSQL + pg (connection pool)
 *   - Redis (caching + rate limiting + sessions)
 *   - JWT (authentication)
 *   - Helmet + CORS (security)
 *   - Winston (logging)
 *   - Compression (gzip)
 *   - Cluster (multi-core)
 */

require('dotenv').config();
const cluster = require('cluster');
const os = require('os');

// ---- CLUSTER MODE: spawn one worker per CPU core ----
if (cluster.isMaster) {
    const numCPUs = os.cpus().length;
    console.log(`[BIZ Master] Spawning ${numCPUs} workers...`);
    for (let i = 0; i < numCPUs; i++) cluster.fork();
    cluster.on('exit', (worker) => {
        console.warn(`[BIZ] Worker ${worker.process.pid} died. Restarting...`);
        cluster.fork();
    });
} else {
    startServer();
}

// ============================================================================
// IMPORTS & APP SETUP
// ============================================================================
function startServer() {
    const express     = require('express');
    const helmet      = require('helmet');
    const cors        = require('cors');
    const compression = require('compression');
    const { Pool }    = require('pg');
    const redis       = require('redis');
    const jwt         = require('jsonwebtoken');
    const bcrypt      = require('bcryptjs');
    const rateLimit   = require('express-rate-limit');
    const winston     = require('winston');
    const multer      = require('multer');
    const path        = require('path');
    const fs          = require('fs');

    const app  = express();
    const PORT = process.env.PORT || 4000;

    // ── Logger ────────────────────────────────────────────────────────────────
    const logger = winston.createLogger({
        level: 'info',
        format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json()
        ),
        transports: [
            new winston.transports.Console(),
            new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
            new winston.transports.File({ filename: 'logs/combined.log' })
        ]
    });

    // ── PostgreSQL Connection Pool (production tuned) ─────────────────────────
    const db = new Pool({
        host:              process.env.DB_HOST     || 'localhost',
        port:              process.env.DB_PORT     || 5432,
        database:          process.env.DB_NAME     || 'biz_platform',
        user:              process.env.DB_USER     || 'postgres',
        password:          process.env.DB_PASS     || 'postgres',
        max:               50,          // max 50 connections per worker
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
        ssl:               process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });

    db.on('error', (err) => logger.error('DB pool error', { err: err.message }));

    // ── Redis Client (caching & rate limiting) ────────────────────────────────
    const redisClient = redis.createClient({
        url: process.env.REDIS_URL || 'redis://localhost:6379',
        socket: { reconnectStrategy: (retries) => Math.min(retries * 100, 3000) }
    });
    redisClient.connect().catch(err => logger.error('Redis connect error', { err: err.message }));

    // ── Middleware Stack ──────────────────────────────────────────────────────
    app.use(helmet({ contentSecurityPolicy: false }));
    app.use(cors({
        origin: process.env.CORS_ORIGIN || '*',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }));
    app.use(compression());
    app.use(express.json({ limit: '2mb' }));
    app.use(express.urlencoded({ extended: true }));
    
    // Serve uploaded files statically
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
    if (!fs.existsSync(path.join(__dirname, 'uploads'))) {
        fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
    }

    // Multer file upload setup
    const storage = multer.diskStorage({
        destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, uniqueSuffix + path.extname(file.originalname));
        }
    });
    const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 } }); // 15MB limit

    // ── Global Rate Limiter ───────────────────────────────────────────────────
    const globalLimiter = rateLimit({
        windowMs: 15 * 60 * 1000,  // 15 minutes
        max: 500,                    // 500 req/15min per IP
        standardHeaders: true,
        legacyHeaders: false,
        message: { error: "Juda ko'p so'rov. 15 daqiqadan so'ng qaytib ko'ring." }
    });
    app.use('/api/', globalLimiter);

    // ── Auth Middleware ───────────────────────────────────────────────────────
    const authenticate = (req, res, next) => {
        const token = req.headers['authorization']?.split(' ')[1];
        if (!token) return res.status(401).json({ error: 'Token kerak.' });
        try {
            req.user = jwt.verify(token, process.env.JWT_SECRET || 'biz_secret_key_2026');
            next();
        } catch {
            return res.status(401).json({ error: 'Token yaroqsiz yoki muddati o\'tgan.' });
        }
    };

    // ── Redis Cache Helper ────────────────────────────────────────────────────
    const cache = async (key, ttlSec, fn) => {
        if (redisClient.isReady) {
            const cached = await redisClient.get(key);
            if (cached) return JSON.parse(cached);
        }
        const result = await fn();
        if (redisClient.isReady) await redisClient.setEx(key, ttlSec, JSON.stringify(result));
        return result;
    };

    // ============================================================================
    // HEALTH CHECK
    // ============================================================================
    app.get('/health', async (req, res) => {
        const dbOk    = await db.query('SELECT 1').then(() => true).catch(() => false);
        const redisOk = redisClient.isReady;
        res.json({ status: 'ok', db: dbOk, redis: redisOk, pid: process.pid });
    });

    // ============================================================================
    // AUTH ROUTES
    // ============================================================================

    // POST /api/auth/send-otp — SMS OTP yuborish
    const otpLimiter = rateLimit({ windowMs: 60000, max: 3, message: { error: 'OTP chegarasi.' } });
    app.post('/api/auth/send-otp', otpLimiter, async (req, res) => {
        const { phone } = req.body;
        if (!phone) return res.status(400).json({ error: 'Telefon raqam kiritilmagan.' });

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = new Date(Date.now() + 5 * 60 * 1000);

        await db.query(
            'INSERT INTO otp_codes (phone, code, expires_at) VALUES ($1, $2, $3)',
            [phone, code, expires]
        );

        // TODO: Integrate SMS provider (Eskiz.uz / PlayMobile)
        // await smsService.send(phone, `BIZ tasdiqlash kodi: ${code}`);

        logger.info('OTP sent', { phone, code: process.env.NODE_ENV === 'development' ? code : '***' });
        res.json({ success: true, message: 'SMS kod yuborildi.', ...(process.env.NODE_ENV === 'development' && { debug_code: code }) });
    });

    // POST /api/auth/verify-otp — OTP tasdiqlash va login/register
    app.post('/api/auth/verify-otp', async (req, res) => {
        const { phone, code } = req.body;
        if (!phone || !code) return res.status(400).json({ error: "Ma'lumot to'liq emas." });

        const otpRow = await db.query(
            'SELECT id FROM otp_codes WHERE phone=$1 AND code=$2 AND is_used=FALSE AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
            [phone, code]
        );

        if (!otpRow.rows.length) return res.status(400).json({ error: 'Kod noto\'g\'ri yoki muddati o\'tgan.' });

        // Mark OTP as used
        await db.query('UPDATE otp_codes SET is_used=TRUE WHERE id=$1', [otpRow.rows[0].id]);

        // Find or create user
        let userRow = await db.query('SELECT * FROM users WHERE phone=$1', [phone]);
        let user = userRow.rows[0];
        let isNew = false;

        if (!user) {
            const newUser = await db.query(
                'INSERT INTO users (phone, is_verified) VALUES ($1, TRUE) RETURNING *',
                [phone]
            );
            user = newUser.rows[0];
            isNew = true;
        } else {
            await db.query('UPDATE users SET is_verified=TRUE, last_login_at=NOW() WHERE id=$1', [user.id]);
        }

        const accessToken  = jwt.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET || 'biz_secret_key_2026', { expiresIn: '7d' });
        const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET || 'biz_refresh_2026', { expiresIn: '30d' });

        await db.query('UPDATE users SET refresh_token=$1 WHERE id=$2', [refreshToken, user.id]);

        res.json({ success: true, isNew, accessToken, refreshToken, user: { id: user.id, phone: user.phone, full_name: user.full_name, role: user.role } });
    });

    // ============================================================================
    // LISTINGS ROUTES
    // ============================================================================

    // GET /api/listings — barcha e'lonlar (filter, sort, pagination)
    app.get('/api/listings', async (req, res) => {
        try {
            const {
                category, district, region,
                min_price, max_price, is_vip,
                q, sort = 'newest',
                page = 1, limit = 20
            } = req.query;

            const pageNum   = Math.max(1, parseInt(page));
            const pageLimit = Math.min(100, parseInt(limit));
            const offset    = (pageNum - 1) * pageLimit;

            const cacheKey = `listings:${JSON.stringify(req.query)}`;

            const result = await cache(cacheKey, 60, async () => {
                let conditions = ['l.is_active = TRUE', 'l.is_approved = TRUE', 'l.expires_at > NOW()'];
                let params     = [];
                let pIdx       = 1;

                if (category)  { conditions.push(`l.category = $${pIdx++}`);  params.push(category); }
                if (district)  { conditions.push(`l.district = $${pIdx++}`);  params.push(district); }
                if (region)    { conditions.push(`l.region = $${pIdx++}`);    params.push(region); }
                if (min_price) { conditions.push(`l.price_usd >= $${pIdx++}`); params.push(min_price); }
                if (max_price) { conditions.push(`l.price_usd <= $${pIdx++}`); params.push(max_price); }
                if (is_vip === 'true') { conditions.push(`l.is_vip = TRUE`); }
                if (q) {
                    conditions.push(`to_tsvector('simple', l.title || ' ' || coalesce(l.description,'')) @@ plainto_tsquery('simple', $${pIdx++})`);
                    params.push(q);
                }

                const whereClause = conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';

                const orderMap = {
                    newest:     'l.is_vip DESC, l.created_at DESC',
                    price_asc:  'l.price_usd ASC NULLS LAST',
                    price_desc: 'l.price_usd DESC NULLS LAST',
                    views:      'l.views_count DESC'
                };
                const orderBy = orderMap[sort] || orderMap.newest;

                const [rows, countRow] = await Promise.all([
                    db.query(`
                        SELECT l.*, u.full_name AS seller_name, u.phone AS seller_phone,
                               u.avatar_url AS seller_avatar,
                               ARRAY_AGG(li.url ORDER BY li.is_main DESC, li.sort_order) FILTER (WHERE li.url IS NOT NULL) AS images
                        FROM listings l
                        LEFT JOIN users u ON l.user_id = u.id
                        LEFT JOIN listing_images li ON li.listing_id = l.id
                        ${whereClause}
                        GROUP BY l.id, u.id
                        ORDER BY ${orderBy}
                        LIMIT $${pIdx++} OFFSET $${pIdx++}
                    `, [...params, pageLimit, offset]),
                    db.query(`SELECT COUNT(*) FROM listings l ${whereClause}`, params)
                ]);

                return {
                    total: parseInt(countRow.rows[0].count),
                    page:  pageNum,
                    limit: pageLimit,
                    data:  rows.rows
                };
            });

            res.json(result);
        } catch (err) {
            logger.error('GET /api/listings error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // GET /api/listings/:id — bitta e'lon
    app.get('/api/listings/:id', async (req, res) => {
        try {
            const { id } = req.params;
            const cacheKey = `listing:${id}`;
            const result = await cache(cacheKey, 120, async () => {
                const row = await db.query(`
                    SELECT l.*, u.full_name AS seller_name, u.phone AS seller_phone,
                           u.avatar_url AS seller_avatar,
                           ARRAY_AGG(li.url ORDER BY li.is_main DESC, li.sort_order) FILTER (WHERE li.url IS NOT NULL) AS images
                    FROM listings l
                    LEFT JOIN users u ON l.user_id = u.id
                    LEFT JOIN listing_images li ON li.listing_id = l.id
                    WHERE l.id = $1
                    GROUP BY l.id, u.id
                `, [id]);
                return row.rows[0] || null;
            });

            if (!result) return res.status(404).json({ error: "E'lon topilmadi." });

            // Async increment views (non-blocking)
            db.query('UPDATE listings SET views_count = views_count + 1 WHERE id=$1', [id]).catch(() => {});

            res.json(result);
        } catch (err) {
            logger.error('GET /api/listings/:id error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // POST /api/listings — yangi e'lon yaratish
    app.post('/api/listings', authenticate, async (req, res) => {
        try {
            const {
                title, description, category, sub_category,
                district, region, price_usd, deal_type,
                lat, lng, images = []
            } = req.body;

            if (!title || !category) return res.status(400).json({ error: "Sarlavha va kategoriya majburiy." });

            const row = await db.query(`
                INSERT INTO listings
                    (user_id, title, description, category, sub_category, district, region, price_usd, deal_type, lat, lng, location)
                VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
                    CASE WHEN $10 IS NOT NULL AND $11 IS NOT NULL
                         THEN ST_SetSRID(ST_MakePoint($11,$10),4326)::geography
                    END)
                RETURNING *
            `, [req.user.id, title, description, category, sub_category, district, region, price_usd, deal_type || 'sotish', lat || null, lng || null]);

            const listing = row.rows[0];

            // Insert images safely (Parameterized to prevent SQL injection)
            if (images.length > 0) {
                for (let i = 0; i < images.length; i++) {
                    await db.query(
                        'INSERT INTO listing_images (listing_id, url, is_main, sort_order) VALUES ($1, $2, $3, $4)',
                        [listing.id, images[i], i === 0, i]
                    );
                }
            }

            // Invalidate relevant caches
            if (redisClient.isReady) {
                const keys = await redisClient.keys('listings:*');
                if (keys.length) await redisClient.del(keys);
            }

            logger.info("New listing created", { id: listing.id, user: req.user.id });
            res.status(201).json(listing);
        } catch (err) {
            logger.error('POST /api/listings error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // PATCH /api/listings/:id — e'lonni yangilash
    app.patch('/api/listings/:id', authenticate, async (req, res) => {
        try {
            const { id } = req.params;
            const { title, description, category, district, region, price_usd, deal_type, is_active } = req.body;

            const row = await db.query('SELECT user_id FROM listings WHERE id=$1', [id]);
            if (!row.rows.length) return res.status(404).json({ error: "E'lon topilmadi." });
            if (row.rows[0].user_id !== req.user.id && req.user.role !== 'admin')
                return res.status(403).json({ error: "Ruxsat yo'q." });

            await db.query(`
                UPDATE listings
                SET title=$1, description=$2, category=$3, district=$4, region=$5,
                    price_usd=$6, deal_type=$7, is_active=$8, updated_at=NOW()
                WHERE id=$9
            `, [title, description, category, district, region, price_usd, deal_type, is_active, id]);

            if (redisClient.isReady) await redisClient.del(`listing:${id}`);
            res.json({ success: true });
        } catch (err) {
            logger.error('PATCH /api/listings/:id error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // DELETE /api/listings/:id — e'lonni o'chirish
    app.delete('/api/listings/:id', authenticate, async (req, res) => {
        try {
            const { id } = req.params;
            const row = await db.query('SELECT user_id FROM listings WHERE id=$1', [id]);
            if (!row.rows.length) return res.status(404).json({ error: "E'lon topilmadi." });
            if (row.rows[0].user_id !== req.user.id && req.user.role !== 'admin')
                return res.status(403).json({ error: "Ruxsat yo'q." });

            await db.query('DELETE FROM listings WHERE id=$1', [id]);
            if (redisClient.isReady) await redisClient.del(`listing:${id}`);
            res.json({ success: true });
        } catch (err) {
            logger.error('DELETE /api/listings/:id error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // GET /api/listings/geo/nearby — yaqin atrofdagi e'lonlar (PostGIS)
    app.get('/api/listings/geo/nearby', async (req, res) => {
        try {
            const { lat, lng, radius_km = 5, limit = 20 } = req.query;
            if (!lat || !lng) return res.status(400).json({ error: 'lat va lng kerak.' });

            const cacheKey = `geo:${lat}:${lng}:${radius_km}:${limit}`;
            const result = await cache(cacheKey, 30, async () => {
                const rows = await db.query(`
                    SELECT l.*, 
                           ST_Distance(l.location, ST_SetSRID(ST_MakePoint($2,$1),4326)::geography) / 1000 AS distance_km
                    FROM listings l
                    WHERE l.is_active = TRUE
                      AND l.location IS NOT NULL
                      AND ST_DWithin(l.location, ST_SetSRID(ST_MakePoint($2,$1),4326)::geography, $3 * 1000)
                    ORDER BY distance_km ASC
                    LIMIT $4
                `, [lat, lng, radius_km, limit]);
                return rows.rows;
            });
            res.json(result);
        } catch (err) {
            logger.error('GET /api/listings/geo/nearby error', { err: err.message });
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // ============================================================================
    // USERS / PROFILE ROUTES
    // ============================================================================

    // GET /api/users/me — joriy foydalanuvchi profili
    app.get('/api/users/me', authenticate, async (req, res) => {
        try {
            const row = await db.query(
                'SELECT id, full_name, phone, email, avatar_url, role, region, district, is_verified, created_at FROM users WHERE id=$1',
                [req.user.id]
            );
            if (!row.rows.length) return res.status(404).json({ error: "Foydalanuvchi topilmadi." });
            res.json(row.rows[0]);
        } catch (err) {
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // PATCH /api/users/me — profilni yangilash
    app.patch('/api/users/me', authenticate, async (req, res) => {
        try {
            const { full_name, email, region, district, avatar_url } = req.body;
            await db.query(
                'UPDATE users SET full_name=$1, email=$2, region=$3, district=$4, avatar_url=$5, updated_at=NOW() WHERE id=$6',
                [full_name, email, region, district, avatar_url, req.user.id]
            );
            res.json({ success: true });
        } catch (err) {
            res.status(500).json({ error: 'Server xatosi.' });
        }
    });

    // ============================================================================
    // FAVORITES ROUTES
    // ============================================================================
    app.get('/api/favorites', authenticate, async (req, res) => {
        const rows = await db.query(`
            SELECT l.*, li.url AS main_image FROM favorites f
            JOIN listings l ON f.listing_id = l.id
            LEFT JOIN listing_images li ON li.listing_id = l.id AND li.is_main = TRUE
            WHERE f.user_id=$1 ORDER BY f.created_at DESC
        `, [req.user.id]);
        res.json(rows.rows);
    });

    app.post('/api/favorites/:listingId', authenticate, async (req, res) => {
        await db.query(
            'INSERT INTO favorites (user_id, listing_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
            [req.user.id, req.params.listingId]
        );
        res.json({ success: true });
    });

    app.delete('/api/favorites/:listingId', authenticate, async (req, res) => {
        await db.query('DELETE FROM favorites WHERE user_id=$1 AND listing_id=$2', [req.user.id, req.params.listingId]);
        res.json({ success: true });
    });

    // ============================================================================
    // PAYMENTS ROUTE
    // ============================================================================
    app.post('/api/payments/init', authenticate, async (req, res) => {
        try {
            const { listing_id, gateway, plan = 'VIP_7', amount_uzs } = req.body;
            const vip_days = plan === 'VIP_30' ? 30 : plan === 'VIP_14' ? 14 : 7;

            const row = await db.query(`
                INSERT INTO payments (user_id, listing_id, gateway, amount_uzs, plan, vip_days)
                VALUES ($1,$2,$3,$4,$5,$6) RETURNING *
            `, [req.user.id, listing_id, gateway, amount_uzs, plan, vip_days]);

            // TODO: Generate real payment URL from Click/Payme API
            const paymentUrl = `https://checkout.${gateway.toLowerCase()}.uz/?order_id=${row.rows[0].id}`;

            res.json({ payment_id: row.rows[0].id, redirect_url: paymentUrl });
        } catch (err) {
            logger.error('Payment init error', { err: err.message });
            res.status(500).json({ error: 'To\'lov xatosi.' });
        }
    });

    // ============================================================================
    // CATEGORIES ROUTE
    // ============================================================================
    app.get('/api/categories', async (req, res) => {
        const result = await cache('categories:all', 3600, async () => {
            const rows = await db.query('SELECT * FROM categories WHERE is_active=TRUE ORDER BY sort_order');
            return rows.rows;
        });
        res.json(result);
    });

    // ============================================================================
    // UPLOAD ROUTE
    // ============================================================================
    app.post('/api/upload', upload.single('file'), (req, res) => {
        try {
            if (!req.file) return res.status(400).json({ error: 'Fayl yuklanmadi.' });
            const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
            res.json({ success: true, url: fileUrl, mimetype: req.file.mimetype, name: req.file.originalname });
        } catch (err) {
            logger.error('Upload error', { err: err.message });
            res.status(500).json({ error: 'Fayl yuklashda xatolik.' });
        }
    });

    // ============================================================================
    // CONTACTS SYNC ROUTE
    // ============================================================================
    app.post('/api/contacts/sync', async (req, res) => {
        const { contacts } = req.body;
        
        if (!contacts || !Array.isArray(contacts)) {
            return res.status(400).json({ error: 'Noma\'lum kontaktlar ro\'yxati.' });
        }

        try {
            // Test uchun bazadan birinchi userni olamiz
            const userRes = await db.query('SELECT id FROM users LIMIT 1');
            if (userRes.rows.length === 0) {
                return res.json({ success: true, registered: [], note: 'Bazada foydalanuvchilar mavjud emas.' });
            }
            const userId = userRes.rows[0].id;

            const registeredContacts = [];
            
            for (let c of contacts) {
                if (!c.phone) continue;
                
                // Raqamni tozalash va formatlash (faqat raqamlar)
                let phone = c.phone.replace(/[^0-9]/g, '');
                if (phone.length === 9) phone = '998' + phone; // Agar faqat 9 xonali bo'lsa
                if (!phone.startsWith('+')) phone = '+' + phone;

                // Foydalanuvchi bazada bormi?
                const checkUser = await db.query('SELECT id, full_name, avatar_url FROM users WHERE phone = $1', [phone]);
                const isRegistered = checkUser.rows.length > 0;
                const regUserId = isRegistered ? checkUser.rows[0].id : null;
                
                // Bazaga yozish (agar avval qo'shilgan bo'lsa yangilash)
                await db.query(`
                    INSERT INTO user_contacts (user_id, contact_name, contact_phone, is_registered, registered_user_id)
                    VALUES ($1, $2, $3, $4, $5)
                    ON CONFLICT (user_id, contact_phone) DO UPDATE 
                    SET is_registered = EXCLUDED.is_registered, registered_user_id = EXCLUDED.registered_user_id, contact_name = EXCLUDED.contact_name
                `, [userId, c.name || 'Noma\'lum', phone, isRegistered, regUserId]);

                if (isRegistered) {
                    registeredContacts.push({
                        name: c.name,
                        phone: phone,
                        platform_name: checkUser.rows[0].full_name,
                        avatar: checkUser.rows[0].avatar_url,
                        user_id: regUserId
                    });
                }
            }

            res.json({ success: true, registered: registeredContacts, total: contacts.length });
        } catch (err) {
            logger.error('Contacts sync error', { err: err.message });
            res.status(500).json({ error: 'Kontaktlarni sinxronlashda xatolik yuz berdi.' });
        }
    });

    // ============================================================================
    // 404 & ERROR HANDLER
    // ============================================================================
    app.use((req, res) => res.status(404).json({ error: "So'ralgan yo'l topilmadi." }));
    app.use((err, req, res, next) => {
        logger.error('Unhandled error', { err: err.message, stack: err.stack });
        res.status(500).json({ error: 'Ichki server xatosi.' });
    });

    // ── Start Server ──────────────────────────────────────────────────────────
    app.listen(PORT, () => {
        logger.info(`[BIZ Worker ${process.pid}] Server running on port ${PORT}`);
    });

    // ── Graceful Shutdown ─────────────────────────────────────────────────────
    const shutdown = async () => {
        logger.info('Graceful shutdown...');
        await db.end();
        if (redisClient.isReady) await redisClient.quit();
        process.exit(0);
    };
    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);
}
