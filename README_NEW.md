# AI Porn Blocker - Frontend

A modern, responsive web application built with Next.js 16, React 19, TypeScript, and Tailwind CSS. This is the frontend dashboard and landing page for the AI Porn Blocker extension.

## Features

- 🚀 **Modern Stack**: Next.js 16 with App Router, React 19, TypeScript, Tailwind CSS
- 🎨 **Responsive Design**: Mobile-first UI with shadcn/ui components
- 🔐 **Authentication**: Google OAuth integration ready, JWT token management
- 📊 **Dashboard**: Real-time statistics and activity logs with API integration
- 🛡️ **Protected Routes**: Middleware-based route protection
- 🎯 **Type Safe**: Full TypeScript support throughout
- 📱 **SEO Ready**: Next.js metadata and best practices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16.1.6 |
| **Runtime** | React 19.2.3 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + shadcn/ui |
| **Icons** | Lucide React |
| **Build** | Turbopack |
| **Package Manager** | npm |

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Available Scripts

```bash
npm run dev      # Start development server (Turbopack)
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── login/page.tsx      # Login page
│   ├── dashboard/page.tsx  # Protected dashboard
│   └── install/page.tsx    # Installation guide
├── components/
│   ├── ui/                 # shadcn UI components
│   ├── Header.tsx          # Navigation header
│   └── [Feature].tsx       # Feature components
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts          # Authentication
│   ├── useDashboardData.ts # Data fetching
│   └── useReportLogs.ts    # Logs fetching
├── services/               # API service layer
│   ├── apiClient.ts        # HTTP client
│   ├── authService.ts      # Auth API
│   └── dashboardService.ts # Dashboard API
└── types/                  # TypeScript types

middleware.ts              # Route protection
```

## Pages

| Route | Type | Description |
|-------|------|-------------|
| `/` | Public | Home with hero & features |
| `/install` | Public | Installation guide |
| `/login` | Public* | Google OAuth login |
| `/dashboard` | Protected | User dashboard |

*Redirects to dashboard if authenticated

## API Integration

### Environment Setup

Create `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1
```

### API Endpoints Expected

```
GET  /api/v1/dashboard/stats
GET  /api/v1/dashboard/logs
POST /api/v1/auth/google
POST /api/v1/auth/logout
```

See `tahap4-spec.md` for complete API documentation.

## Authentication

1. User visits `/login`
2. Clicks "Login with Google"
3. JWT token stored in localStorage
4. Redirects to `/dashboard`
5. Middleware protects routes

## Development with Mock Data

Use mock API in `src/lib/mockApi.ts`:

```typescript
import { mockDashboardStats } from "@/lib/mockApi"
// Use for testing without backend
```

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Docker
```bash
docker build -t siphan-fe .
docker run -p 3000:3000 siphan-fe
```

### Traditional VPS
```bash
npm run build
npm start
```

Production environment variables required:
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (if using OAuth)

## Features

### Dashboard
- Real-time blocking statistics
- Activity log with pagination
- Auto-refresh capability
- Loading and error states

### Authentication
- Google OAuth integration
- JWT token management
- Secure logout
- Route protection via middleware

### UI Components
- Responsive design (mobile-first)
- Dark mode ready (via Tailwind CSS)
- Accessible components (shadcn/ui)
- Loading skeletons

## Security

✅ JWT token authentication
✅ Protected routes with middleware
✅ Secure token storage (localStorage → httpOnly in production)
✅ CORS-ready API client
✅ No hardcoded secrets

## Performance

- Turbopack for fast rebuilds
- Automatic code splitting
- Optimized bundle size
- Image optimization ready

## Troubleshooting

### Port in use
```bash
npm run dev -- -p 3001
```

### Module errors
```bash
rm -rf .next node_modules
npm install
npm run dev
```

### API connection issues
1. Check `.env.local` has correct `NEXT_PUBLIC_API_BASE_URL`
2. Verify backend is running
3. Check browser Network tab

## Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

---

**Version**: 1.0.0  
**Last Updated**: February 21, 2026
