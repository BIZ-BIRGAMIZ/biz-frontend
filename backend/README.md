# BIZ Platform — Backend API

## Production Stack (1M+ foydalanuvchiga mo'ljallangan)

| Layer | Texnologiya | Maqsad |
|---|---|---|
| HTTP Server | Node.js + Express | REST API |
| Database | PostgreSQL + PostGIS | Asosiy ma'lumotlar va Geo |
| Cache | Redis | 60x tezroq javob |
| Auth | JWT (Access + Refresh) | Xavfsiz kirish |
| Scaling | Node.js cluster | Barcha CPU core'lar |
| Security | Helmet, CORS, Rate Limit | DDoS, XSS himoyasi |
| Logging | Winston | Production logs |

## Ishga tushirish

```bash
cd backend
cp .env.example .env
# .env faylini to'ldiring

npm install
npm run dev        # Development
npm start          # Production
```

## API Endpoints

### Auth
| Method | URL | Tavsif |
|---|---|---|
| POST | `/api/auth/send-otp` | SMS OTP yuborish |
| POST | `/api/auth/verify-otp` | OTP tasdiqlash + Token olish |

### Listings (E'lonlar)
| Method | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/api/listings` | - | Barcha e'lonlar (filter, sort, pagination) |
| GET | `/api/listings/:id` | - | Bitta e'lon |
| POST | `/api/listings` | ✅ | Yangi e'lon yaratish |
| PATCH | `/api/listings/:id` | ✅ | E'lonni yangilash |
| DELETE | `/api/listings/:id` | ✅ | E'lonni o'chirish |
| GET | `/api/listings/geo/nearby` | - | Yaqin atrofdagi e'lonlar |

### Users
| Method | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/api/users/me` | ✅ | O'z profilim |
| PATCH | `/api/users/me` | ✅ | Profilni yangilash |

### Favorites
| Method | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/api/favorites` | ✅ | Saqlangan e'lonlar |
| POST | `/api/favorites/:id` | ✅ | Saqlash |
| DELETE | `/api/favorites/:id` | ✅ | O'chirish |

### Payments
| Method | URL | Auth | Tavsif |
|---|---|---|---|
| POST | `/api/payments/init` | ✅ | To'lov boshlash |

### Other
| Method | URL | Tavsif |
|---|---|---|
| GET | `/api/categories` | Kategoriyalar ro'yxati |
| GET | `/health` | Server holati |

## 1M+ Foydalanuvchi uchun Arxitektura

```
                    ┌─────────────────────┐
                    │   Nginx (Load Bal.)  │
                    └──────────┬──────────┘
                               │
              ┌────────────────┴────────────────┐
              │                                 │
       ┌──────▼──────┐                  ┌──────▼──────┐
       │  Node Worker │  cluster mode   │  Node Worker │
       │   (CPU 0)    │ ◄──────────────►│   (CPU 1)   │
       └──────┬───────┘                 └──────┬───────┘
              │                                │
       ┌──────▼────────────────────────────────▼──────┐
       │              Redis Cache (60s TTL)            │
       └──────────────────────┬────────────────────────┘
                              │
       ┌──────────────────────▼────────────────────────┐
       │          PostgreSQL + PostGIS                  │
       │  (Connection Pool: 50 per worker)              │
       │  (Partitioned tables, GIN indexes)             │
       └───────────────────────────────────────────────┘
```

## Database Schema

- `users` — foydalanuvchilar, UUID PK, phone UNIQUE
- `listings` — e'lonlar, PostGIS geo index, full-text GIN index
- `listing_images` — e'lon rasmlari (ko'p rasm)
- `categories` — kategoriyalar (dynamic)
- `favorites` — saqlanganlar
- `reviews` — reytinglar
- `messages` — chat xabarlar
- `payments` — Click/Payme/Uzum to'lovlar
- `otp_codes` — SMS tasdiqlash
- `listing_views` — ko'rishlar statistikasi (PARTITIONED)
