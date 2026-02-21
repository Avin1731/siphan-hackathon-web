# Quick Reference

## Running the App

```bash
npm install       # Install once
npm run dev       # Development (hot reload)
npm run build     # Production build
npm start         # Run production build
npm run lint      # Check code quality
```

## App Routes

| URL | Authentication | Purpose |
|-----|----------------|---------|
| http://localhost:3000/ | Public | 🏠 Home page with hero & features |
| http://localhost:3000/install | Public | 📥 Installation guide for extension |
| http://localhost:3000/login | Public* | 🔐 Google OAuth login page |
| http://localhost:3000/dashboard | Protected | 📊 User dashboard with stats & logs |

*Logged-in users auto-redirect to dashboard

## Quick Setup

1. `npm install` - Install dependencies
2. `cp .env.example .env.local` - Setup environment
3. `npm run dev` - Start development server
4. Open `http://localhost:3000` in browser

## Project Features

✅ **Home Page**
- Large headline: "AI Porn Blocker for a Safer, Cleaner Internet Experience"
- Two buttons: Install & Dashboard
- Three feature cards: Real-Time Blur, AI Detection, Parental Log

✅ **Install Page**
- 5-step installation guide
- System requirements
- Feature highlights
- Call-to-action buttons

✅ **Login Page**
- Centered card layout
- Google OAuth button
- Error handling
- Auto-redirect on success

✅ **Dashboard** (Protected)
- Real-time stats with Shield icon
- Activity logs table with pagination
- Loading states
- Error handling
- Auto-refreshes every 30 seconds

✅ **Navigation**
- Header on all pages
- Navigation links
- Auth buttons (Sign In / Logout)
- Responsive mobile menu

✅ **Authentication**
- JWT token management
- Route protection with middleware
- Google OAuth ready
- Secure logout

## Component Files

```
Home Page          → src/app/page.tsx
├── Header         → src/components/Header.tsx
├── HeroSection    → src/components/HeroSection.tsx
└── FeatureCards   → src/components/FeatureCards.tsx

Install Page       → src/app/install/page.tsx

Login Page         → src/app/login/page.tsx
└── useAuth hook   → src/hooks/useAuth.ts

Dashboard Page     → src/app/dashboard/page.tsx
├── StatsOverview  → src/components/StatsOverview.tsx
├── HistoryTable   → src/components/HistoryTable.tsx
├── useDashboardData hook → src/hooks/useDashboardData.ts
└── useReportLogs hook    → src/hooks/useReportLogs.ts
```

## API Integration

**Backend Required:**
```
GET  /api/v1/dashboard/stats
GET  /api/v1/dashboard/logs?limit=50&offset=0
POST /api/v1/auth/google
POST /api/v1/auth/logout
```

**Environment Variable:**
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1
```

**Mock Data Available:** `src/lib/mockApi.ts`

## Styling

- Framework: Tailwind CSS 4
- Components: shadcn/ui (Button, Card, Table)
- Icons: Lucide React
- Responsive: Mobile-first design
- Colors: CSS variables (light/dark mode ready)

## Browser Support

✅ Chrome 90+
✅ Edge/Chromium-based browsers
✅ Firefox
✅ Safari
✅ Mobile browsers

## File Structure Summary

```
.env.example              # Environment template
.gitignore               # Git ignore rules
middleware.ts            # Route protection
README_NEW.md            # Full documentation
SETUP.md                 # Deployment guide
tahap4-spec.md           # API specifications
src/
├── app/                 # Pages & routes
├── components/          # React components
├── hooks/               # Custom hooks
├── services/            # API calls
├── types/               # TypeScript types
└── lib/                 # Utilities & config
public/                  # Static assets
package.json             # Dependencies
tsconfig.json            # TypeScript config
next.config.ts           # Next.js config
tailwind.config.ts       # Tailwind config
eslint.config.mjs        # ESLint rules
```

## Key Technologies

| What | Technology | Why |
|------|-----------|-----|
| Framework | Next.js 16 | Fast, production-ready |
| Runtime | React 19 | Latest features |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Rapid UI development |
| Components | shadcn/ui | Accessible, customizable |
| Icons | Lucide React | Beautiful icons |
| Icons | Lucide React | Beautiful icons |
| Build | Turbopack | Fast rebuilds |
| Linting | ESLint 10 | Code quality |

## Dependencies Summary

**Core**: next@16, react@19, react-dom@19, typescript@5

**UI**: class-variance-authority, clsx, lucide-react, radix-ui, tailwind-merge, recharts

**Styling**: @tailwindcss/postcss@4, tailwindcss@4

**Dev**: eslint@9, @types packages

## Stats

- **Pages**: 4 (Home, Install, Login, Dashboard)
- **Components**: 10+ (Header, HeroSection, FeatureCards, etc.)
- **Hooks**: 3 (useAuth, useDashboardData, useReportLogs)
- **API Services**: 3 (apiClient, authService, dashboardService)
- **Lines of Code**: ~3000+ (production-ready)

## Next Steps

1. ✅ Frontend complete
2. 🚀 Deploy to Vercel (see SETUP.md)
3. 🔌 Connect backend API (set NEXT_PUBLIC_API_BASE_URL)
4. 🔐 Setup Google OAuth
5. 📱 Create Chrome extension
6. 🧪 Add automated tests

---

**Status**: 🟢 Ready for Development/Deployment

**Last Built**: February 21, 2026
