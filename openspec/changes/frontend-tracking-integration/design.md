## Context

The Siphan web frontend (Next.js 16 / React 19 / Tailwind 4 / shadcn-ui) currently has a dashboard page that fetches from internal Next.js API routes (`/api/v1/dashboard/stats`, `/api/v1/dashboard/logs`) and falls back to hardcoded mock data. The deployed backend at `https://kopihitamjava.hackathon.sev-2.com` exposes comprehensive public endpoints for tracking stats and JWT-protected endpoints for AI chat. The extension collects data into the backend's `tracking_users` / `page_scans` / `tracking_detections` / `daily_stats` tables — but the website doesn't consume any of it.

**Current state issues:**
- Dashboard page does raw `fetch()` bypassing the existing `apiClient`, `dashboardService`, and hooks
- `ApiClient` reads `authToken` from localStorage but login stores JWT as `siphan_token` — mismatch
- Middleware checks cookie `authToken` but nothing sets it — protection is ineffective
- Sidebar has two nav items marked "Mendatang" (coming soon) that are dead links
- Types are duplicated locally in the dashboard page instead of using shared `@/types`

## Goals / Non-Goals

**Goals:**
- Integrate the dashboard with real backend stats data (`/api/stats/overview/:userId`, `/api/stats/daily/:userId`)
- Add an analytics page with rich data visualizations (Recharts) for daily trends, category breakdowns, recent detections, sessions, and top domains
- Add an AI chatbot page (SiphanAI) using the backend's `/api/chat/conversations` endpoints
- Create a typed backend API client that correctly handles auth tokens and the deployed API URL
- Fix the token key mismatch so all services consistently use `siphan_token`
- Update the sidebar to route to the three real pages
- Match all new UI to the existing dark-slate/indigo glassmorphism design system

**Non-Goals:**
- Modifying any backend code — all changes are strictly within `siphan-hackathon-web`
- Implementing Google OAuth callback flow for the backend JWT (currently the website uses a Google ID token directly; backend JWT-based auth is only needed for chat endpoints and will be handled via a backend login call)
- Mobile-responsive sidebar (current sidebar is desktop-fixed at 256px and we keep it that way)
- Real-time WebSocket connections — all data is fetched via REST polling
- Modifying the extension code

## Decisions

### 1. Backend API Client Architecture
**Decision:** Create a new `src/services/backendApi.ts` module with a class `BackendApiClient` that wraps `fetch` calls to `https://kopihitamjava.hackathon.sev-2.com`.

**Why not reuse `apiClient.ts`?** The existing `ApiClient` is configured for internal Next.js API routes (`/api/v1/...`) and has a broken localStorage key (`authToken`). The backend API is an external service with different base URL, different auth semantics (some endpoints public, chat requires JWT), and different response shapes. A separate client avoids coupling with the broken internal API layer.

**Alternatives considered:**
- Refactor existing `apiClient.ts` — would break existing internal API calls and require fixing the middleware/cookie issue simultaneously (out of scope)
- Use Next.js API routes as proxy — adds unnecessary latency and complexity; backend already has CORS enabled

### 2. User Identity Mapping (Tracking userId)
**Decision:** Store the tracking `userId` (numeric, from `tracking_users` table) in localStorage as `siphan_tracking_user_id`. On first dashboard load, call `POST /api/tracking/register` with a device ID derived from the user's Google `sub` (subject identifier) to get or create the tracking user. This bridges the OAuth user to the anonymous tracking system.

**Why `sub` as device ID?** The extension uses a random `deviceId`, but the web user doesn't have access to the extension's device ID. Using the Google `sub` (unique per account) as a deterministic device ID for web-originated registrations ensures the same Google account always maps to the same tracking user. If the user also has extension data under a different device ID, those stats remain separate — this is acceptable since the web dashboard shows "web-registered" tracking data, and the extension can be updated later to link accounts.

**Alternatives considered:**
- Prompt user to enter extension device ID — poor UX
- Share device ID via a browser cookie between extension and web — not possible across domains

### 3. Chat Authentication Flow
**Decision:** The chat endpoints require a backend-issued JWT (not the Google ID token). On the SiphanAI page, call `GET /auth/google` flow or directly use the Google credential token to authenticate with the backend. Specifically: store the backend JWT when the user first authenticates, by adding a step in the login flow that also calls the backend's OAuth. For simplicity in this iteration, we'll use the Google ID token to create a backend session — but since the backend's auth is OAuth-redirect-based (not API-based), we'll implement a lightweight approach:

1. On first SiphanAI page visit, open the backend OAuth flow in a popup/redirect
2. Capture the returned JWT and store as `siphan_backend_token` in localStorage
3. Use this token for all `/api/chat/*` requests

**Alternatives considered:**
- Proxy chat through Next.js API routes — adds complexity, latency
- Skip backend auth and use system-level API key — insecure, loses per-user conversation isolation

### 4. Page Routing Structure
**Decision:** All three pages live under the `/dashboard` layout to reuse the Sidebar:
- `/dashboard` — Stats overview (rewrite existing)
- `/dashboard/analytics` — Analytics deep-dive
- `/dashboard/siphanai` — AI chatbot

This reuses the existing `src/app/dashboard/layout.tsx` which renders `<Sidebar>` and applies `ml-64`. The sidebar nav items update to point to these routes.

**Alternatives considered:**
- Top-level routes (`/analytics`, `/siphanai`) — would require duplicating the sidebar layout or creating a shared layout group

### 5. Chart Library
**Decision:** Use Recharts (already installed in `package.json`). Specific chart types:
- `LineChart` for daily trends (pages scanned, unsafe blocked over time)
- `PieChart` / `RadialBarChart` for category distribution (porn/hentai/sexy)
- `BarChart` for top domains

**Why Recharts?** Already a dependency. Supports responsive containers, dark theme via prop styling, and integrates well with React 19.

### 6. Data Fetching Pattern
**Decision:** Create custom hooks per page that call the `BackendApiClient`:
- `useTrackingStats(userId)` — fetches overview + daily stats
- `useAnalyticsData(userId)` — fetches daily, recent detections, sessions
- `useChatConversations()` — fetches conversation list
- `useChatMessages(conversationId)` — fetches messages for a conversation

Each hook manages its own loading/error state and supports manual refetch. No global state management (consistent with current app pattern of React hooks + localStorage).

**Why not SWR/React Query?** Not currently in the project, and adding a data-fetching library for 4 hooks isn't justified. Raw `useState` + `useEffect` + `useCallback` pattern is consistent with codebase.

### 7. Token Key Standardization
**Decision:** The new `BackendApiClient` reads from `siphan_token` for the Google ID token and `siphan_backend_token` for the backend-issued JWT. We do NOT fix the existing `apiClient.ts` (`authToken` key) as that's a separate concern and those internal API routes will be deprecated in favor of direct backend calls.

### 8. Component Structure
**Decision:** New components organized by feature:
```
src/components/
  dashboard/
    TrackingStatsCards.tsx    — 4 stat cards (pages scanned, images, unsafe blocked, protection %)
    DailyTrendChart.tsx       — Line chart for 30-day trends
  analytics/
    CategoryBreakdown.tsx     — Pie chart for porn/hentai/sexy distribution
    DomainRanking.tsx         — Bar chart for top 10 domains
    RecentDetections.tsx      — Feed/table of recent detection events
    SessionHistory.tsx        — Table of browsing sessions
    DailyAnalyticsChart.tsx   — Multi-line chart with category-level daily data
  chat/
    ConversationList.tsx      — Sidebar list of conversations
    ChatMessages.tsx          — Message thread display
    ChatInput.tsx             — Message input with send button
```

Shared design tokens (card styling, glassmorphism, color palette) remain inline Tailwind classes consistent with the rest of the codebase — no new utility classes or CSS modules.

## Risks / Trade-offs

**[Risk] Backend OAuth is redirect-based, not API-based** → For chat auth, we'll attempt to use the Google credential token directly with backend verification. If the backend doesn't accept it, we'll fall back to an OAuth popup flow that captures the JWT from the callback URL. Mitigation: test the backend's `/auth/google` endpoint behavior with different token formats.

**[Risk] Tracking userId mismatch between extension and web** → Web users registering via Google `sub` as device ID won't see data collected by the extension (which uses a random device ID). Mitigation: this is acceptable for the hackathon scope; a future account-linking feature can merge tracking users.

**[Risk] CORS issues with external backend calls from browser** → The backend has `cors` middleware enabled. Mitigation: if specific headers are blocked, we can proxy through Next.js API route as a fallback.

**[Risk] Recharts bundle size** → Already included as a dependency. No additional cost.

**[Risk] Rate limiting on stats endpoints** → Public stats endpoints have no rate limiting on the backend. Mitigation: polling interval set to 60 seconds minimum, no aggressive refetching.

## Open Questions

1. **Extension device ID linking** — Should we add a UI to let users manually enter their extension device ID to merge tracking data? Deferred to a future change.
2. **Backend token refresh** — The backend JWT expires in 7 days. Should we handle token refresh? For hackathon scope, we'll re-authenticate on 401 by prompting re-login.
