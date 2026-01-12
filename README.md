# RCM App

A modern Revenue Cycle Management (RCM) application built with Next.js, Tailwind CSS, Prisma, and PostgreSQL.

## Tech Stack

- **Frontend**: Next.js 14 + React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: Auth.js (NextAuth) + Supabase
- **Background Jobs**: Inngest
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Supabase account (for Auth)

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd rcm-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your actual credentials
```

4. Generate Prisma Client:
```bash
npm run prisma:generate
```

5. Set up the database:
```bash
npm run prisma:migrate
```

6. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

- Email: demo@example.com
- Password: demo

## Project Structure

```
app/                    # Next.js App Router
├── (auth)/             # Auth routes (login, register)
├── (dashboard)/        # Protected dashboard routes
├── api/                # API routes (webhooks, health checks)
├── layout.tsx          # Root layout
└── page.tsx            # Landing page

components/
├── ui/                 # shadcn/ui components (button, card, input)
├── layout/             # Layout components (navbar, sidebar)
├── charts/             # Financial dashboards
└── forms/              # Form components

lib/                    # Shared utilities
├── auth-config.ts      # NextAuth configuration
├── db.ts               # Prisma client singleton
├── auth.ts             # Auth helpers
├── permissions.ts      # RBAC utilities
├── validators.ts       # Validation schemas
├── money.ts            # Currency helpers
└── dates.ts            # Date utilities

server/                 # Server-side logic
├── claims/             # Claims service & workflow
├── billing/            # Billing logic
├── payments/           # Payment processing
├── insurance/          # Insurance integration
└── reports/            # Report generation

jobs/                   # Background jobs (Inngest/Cron)
├── claim-retry.ts
├── payment-posting.ts
└── denial-check.ts

prisma/
├── schema.prisma       # Database schema
├── migrations/         # Migration files
└── seed.ts             # Database seeding
```

## Development

### Run linting:
```bash
npm run lint
```

### Push schema changes to database:
```bash
npm run prisma:migrate
```

### View the database:
```bash
npx prisma studio
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project is configured for Vercel. Connect your repository and deploy with one click.

## License

See LICENSE file for details.
