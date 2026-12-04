# Mythic Hosting — Minimalist Cloud Infrastructure Platform

A production-ready, full-stack web application for **Mythic Hosting**, a high-performance developer and game infrastructure provider. Built with Next.js 15, TypeScript, Tailwind CSS, and Prisma ORM.

## 🎯 Features

### Public Landing Pages
- **Hero Section** — Sharp headline, live infrastructure status badge, dual CTAs
- **Interactive Pricing** — Tabbed plan configurator (Bot Runtimes, Lavalink, Databases, Workers), INR/USD toggle, Monthly/Quarterly billing
- **Live Status Page** — Real-time node telemetry (CPU, RAM, Disk, Network), incident history
- **Legal Pages** — Terms of Service, Privacy Policy, Refund Policy

### Client Area (`/dashboard`)
- **Overview** — Active services, wallet balance, unpaid invoices, expiring services
- **My Services** — Data table with status pills, IP:Port, node region, expiry dates
- **Server Control Panel** — Live resource telemetry, power controls (Start/Restart/Stop/Kill), web console, SFTP credentials, startup configuration
- **Billing & Wallet** — UPI QR payment flow with UTR verification, crypto checkout (LTC, USDT BEP20/Polygon, SOL), transaction history, invoice downloads
- **Support Tickets** — Threaded ticket system with categories (Technical, Billing, Node Inquiry)

### Admin Panel (`/admin`)
- **Dashboard** — Revenue metrics, pending payments, recent tickets, node health
- **User Management** — View/edit/suspend users, wallet balances, server counts
- **Payment Management** — Approve/reject UPI payments, view crypto confirmations
- **Server Management** — Overview of all servers with power controls
- **Ticket Management** — Assign, respond, change status
- **Node Management** — Monitor Pterodactyl nodes, register new nodes

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Database** | PostgreSQL (Supabase) via Prisma ORM |
| **Auth** | NextAuth v5 (Credentials + Discord OAuth) |
| **UI Components** | Custom (shadcn-inspired), Lucide Icons |
| **Charts** | Recharts / Tremor ready |
| **Integrations** | Pterodactyl API, UPI, Crypto (Tatum/BlockCypher) |

## 🎨 Design System

- **Background Primary**: `#09090B` (Obsidian Black)
- **Background Surface**: `#111114` with `1px solid #1F1F24` borders
- **Primary Accent**: `#6C3CE9` (Deep Electric Purple)
- **Secondary Accent**: `#2B59FF` (Cobalt Blue)
- **Typography**: Inter / Geist Sans, JetBrains Mono / Geist Mono
- **Inspiration**: Linear, Vercel, Railway, Stripe

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database (Supabase recommended)
- Pterodactyl panel (for server provisioning)

### Installation

```bash
# Clone and install dependencies
cd mythic-hosting
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# Set up database
npx prisma generate
npx prisma db push
npx prisma db seed

# Start development server
npm run dev
```

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/mythic"

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Discord OAuth
DISCORD_CLIENT_ID="your-client-id"
DISCORD_CLIENT_SECRET="your-client-secret"

# Pterodactyl
PTERODACTYL_URL="https://panel.example.com"
PTERODACTYL_API_KEY="your-api-key"

# Supabase
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Payments
UPI_ID="mythichosting@upi"
LTC_ADDRESS="your-ltc-address"
USDT_BEP20_ADDRESS="your-usdt-bep20-address"
USDT_POLYGON_ADDRESS="your-usdt-polygon-address"
SOL_ADDRESS="your-sol-address"
```

## 📁 Project Structure

```
mythic-hosting/
├── app/
│   ├── (auth)/           # Login, Register pages
│   ├── admin/            # Admin panel pages
│   ├── api/              # API routes
│   ├── dashboard/        # Client area pages
│   ├── pricing/          # Pricing page
│   ├── status/           # Status page
│   ├── terms/            # Legal pages
│   ├── privacy/
│   ├── refunds/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── providers.tsx     # Session provider
├── components/
│   ├── layout/           # Navbar, Footer, DashboardLayout
│   └── ui/               # Reusable UI components
├── lib/
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Prisma client
│   ├── supabase.ts       # Supabase client
│   ├── pterodactyl.ts    # Pterodactyl API client
│   └── payments.ts       # Payment utilities
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
├── middleware.ts         # Auth middleware
├── next.config.mjs       # Next.js config
├── tailwind.config.ts    # Tailwind config
├── tsconfig.json         # TypeScript config
└── package.json
```

## 🔐 Authentication

- **Email/Password** — Bcrypt hashed, JWT sessions (30 days)
- **Discord OAuth** — One-click login for gamers/developers
- **Role-based Access** — USER / ADMIN roles
- **Protected Routes** — Middleware guards `/dashboard` and `/admin`

## 💳 Payments

### UPI (India)
- Auto-generated QR codes with exact amounts
- Manual UTR submission → admin approval queue
- Instant wallet credit on approval

### Cryptocurrency
- **LTC** — Litecoin (6 confirmations)
- **USDT BEP20** — Binance Smart Chain (15 confirmations)
- **USDT Polygon** — Polygon Network (50 confirmations)
- **SOL** — Solana (32 confirmations)
- Automatic blockchain verification via webhook/polling

## 🖥 Pterodactyl Integration

The `lib/pterodactyl.ts` client provides:

```typescript
// Application API (Admin)
pterodactyl.createServer(data)
pterodactyl.getServer(id)
pterodactyl.getNodes()
pterodactyl.getEggs()

// Client API (User)
pterodactyl.getClientServer(identifier)
pterodactyl.getClientServerResources(identifier)
pterodactyl.sendPowerSignal(identifier, "start" | "stop" | "restart" | "kill")
pterodactyl.sendCommand(identifier, command)
pterodactyl.getConsoleWS(identifier)
pterodactyl.getSFTPDetails(identifier)
```

## 🌱 Seed Data

Run `npx prisma db seed` to populate:
- **2 Nodes** — Mumbai Node-01, Noida Node-01
- **11 Plans** — Across 4 categories
- **3 Demo Servers** — Running/offline states
- **Demo Invoices** — Paid/pending
- **Demo Tickets** — With replies
- **2 Users** — Admin + demo user

**Demo Credentials:**
```
Admin: admin@mythichosting.com / admin123
User:  demo@mythichosting.com / user123
```

## 📦 Deployment

### Vercel + Supabase (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔧 Development

```bash
# Run dev server
npm run dev

# Type check
npm run lint

# Database commands
npx prisma studio      # Open Prisma Studio
npx prisma migrate dev # Create migration
npx prisma db push     # Push schema changes
```

## 📄 License

MIT License — feel free to use for your own hosting business.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a PR

---

Built with ❤️ for the hosting community. Made in India 🇮🇳