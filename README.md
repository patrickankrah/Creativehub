# CreativeHub

**A production-ready platform for creatives to showcase work, build audiences, sell products/services, and for users to discover ideas and purchase resources.**

CreativeHub is a hybrid of Behance, Instagram, Pinterest, Fiverr, and a digital marketplace — purpose-built for Africa's creative ecosystem.

---

## Tech Stack

| Layer          | Technology                                      |
|----------------|--------------------------------------------------|
| Frontend       | Next.js 14, TypeScript, TailwindCSS              |
| Backend        | Next.js API Routes, Node.js                      |
| Database       | PostgreSQL, Prisma ORM                           |
| Authentication | NextAuth.js (Google + Credentials)               |
| Storage        | AWS S3 (large files), Cloudinary (images/media)  |
| Payments       | Stripe, Paystack, MTN MoMo, Telecel, AirtelTigo  |
| Realtime       | Socket.io                                        |
| State          | Zustand                                          |

---

## Features

### User Types
- **Consumer** — Browse, discover, purchase, follow creatives
- **Creative** — Portfolio, products, services, dashboard, analytics, earnings
- **Admin** — User management, content moderation, reports, platform analytics

### 15 Creative Categories
Photographer · DJ · Graphic Designer · Motion Designer · Painter · Videographer · Illustrator · Music Producer · Fashion Designer · Animator · Craftsman · Event Decorator · Makeup Artist · Content Creator · Other

### Core Features
- Social feed with infinite scroll
- Masonry explore page
- Marketplace (digital, physical, services)
- Real-time messaging
- Notification system
- Service bookings
- Multi-provider payment processing
- Creative dashboard with analytics & earnings
- Admin panel with moderation tools

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm, yarn, or pnpm

### 1. Clone & Install

```bash
git clone https://github.com/your-org/creativehub.git
cd creativehub
npm install
```

### 2. Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Required variables:
```
DATABASE_URL=postgresql://user:password@localhost:5432/creativehub
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-strong-secret

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud
CLOUDINARY_API_KEY=your-key
CLOUDINARY_API_SECRET=your-secret

# AWS S3
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_S3_BUCKET=your-bucket
AWS_REGION=us-east-1

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Paystack
PAYSTACK_SECRET_KEY=sk_test_...
PAYSTACK_PUBLIC_KEY=pk_test_...
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed with demo data
npx prisma db seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo Credentials
| Role     | Email                     | Password     |
|----------|---------------------------|--------------|
| Admin    | admin@creativehub.com     | admin123456  |
| Creative | adwoa@demo.com            | demo123456   |
| Consumer | akua@demo.com             | demo123456   |

---

## Docker

### Development
```bash
docker-compose up -d
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### Production
```bash
docker-compose -f docker-compose.yml up -d --build
```

---

## Project Structure

```
creativehub/
├── prisma/
│   ├── schema.prisma          # Database schema (20+ models)
│   └── seed.ts                # Demo data seeder
├── src/
│   ├── app/
│   │   ├── (auth)/            # Login, Register, Verify
│   │   ├── (main)/            # Feed, Explore, Marketplace, Messages, etc.
│   │   ├── (dashboard)/       # Creative dashboard
│   │   ├── (admin)/           # Admin panel
│   │   ├── api/               # API routes
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── auth/              # AuthProvider
│   │   ├── layout/            # Navbar
│   │   ├── feed/              # PostCard
│   │   └── product/           # ProductCard
│   ├── lib/
│   │   ├── auth/              # NextAuth configuration
│   │   ├── constants/         # App constants
│   │   ├── hooks/             # Custom React hooks
│   │   ├── payments/          # Stripe, Paystack, MoMo
│   │   ├── prisma/            # Prisma client singleton
│   │   ├── socket/            # Socket.io server & client
│   │   ├── storage/           # S3 + Cloudinary helpers
│   │   ├── store/             # Zustand stores
│   │   ├── utils/             # Utility functions
│   │   └── validators/        # Zod schemas
│   ├── middleware.ts           # Route protection
│   └── types/                 # TypeScript definitions
├── Dockerfile
├── docker-compose.yml
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## API Routes

| Method | Route                    | Description              |
|--------|--------------------------|--------------------------|
| POST   | /api/auth/register       | User registration        |
| GET    | /api/feed                | Paginated feed           |
| POST   | /api/creatives/posts     | Create post              |
| GET    | /api/products            | List products            |
| POST   | /api/products            | Create product           |
| GET    | /api/orders              | List orders              |
| POST   | /api/orders              | Create order             |
| GET    | /api/messages            | List conversations       |
| POST   | /api/messages            | Send message             |
| GET    | /api/search              | Unified search           |
| GET    | /api/notifications       | Get notifications        |
| PATCH  | /api/notifications       | Mark as read             |
| POST   | /api/upload              | File upload              |
| GET    | /api/users               | Get profile              |
| POST   | /api/users               | Follow/unfollow          |
| GET    | /api/admin               | Admin stats/users/reports|
| POST   | /api/admin               | Admin actions            |

---

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

Add to `next.config.js` for standalone output:
```js
output: 'standalone'
```

### Self-hosted
```bash
npm run build
npm start
```

### Database
Use a managed PostgreSQL service:
- **Neon** (recommended, free tier)
- **Supabase**
- **Railway**
- **AWS RDS**

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License. See [LICENSE](LICENSE) for details.
