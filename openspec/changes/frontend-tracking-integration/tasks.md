## 1. TypeScript Types & Backend API Client

- [x] 1.1 Create `src/types/backend.ts` with TypeScript interfaces for all backend response shapes: `TrackingUser`, `StatsOverview`, `DailyStat`, `RecentDetection`, `Session`, `Conversation`, `Message`, `BackendApiError`
- [x] 1.2 Create `src/services/backendApi.ts` with `BackendApiClient` class — base URL from `NEXT_PUBLIC_BACKEND_URL` (default `https://kopihitamjava.hackathon.sev-2.com`), 10s timeout, consistent error wrapping in `BackendApiError`
- [x] 1.3 Add public tracking methods to `BackendApiClient`: `registerUser(deviceId, browserInfo?, extensionVersion?)`, `startSession(userId)`, `endSession(sessionId)`
- [x] 1.4 Add public stats methods to `BackendApiClient`: `getOverview(userId)`, `getDailyStats(userId, days?)`, `getRecentDetections(userId, limit?)`, `getSessions(userId)`
- [x] 1.5 Add authenticated chat methods to `BackendApiClient`: `getConversations()`, `createConversation(title?)`, `getConversation(id)`, `sendMessage(conversationId, message)`, `deleteConversation(id)` — reads `siphan_backend_token` for Authorization header
- [x] 1.6 Export singleton `backendApi` instance from `backendApi.ts`

## 2. Tracking User Registration Hook

- [x] 2.1 Create `src/hooks/useTrackingUser.ts` hook that checks localStorage for `siphan_tracking_user_id`, calls `backendApi.registerUser()` with Google `sub` as device ID if missing, and returns `{ userId, loading, error }`
- [x] 2.2 Extract Google `sub` from the decoded JWT stored in `siphan_user` (or decode `siphan_token`) for use as device ID

## 3. Dashboard Page Rewrite

- [x] 3.1 Create `src/hooks/useTrackingStats.ts` hook: fetches `backendApi.getOverview(userId)` and `backendApi.getDailyStats(userId, 30)`, returns `{ overview, dailyStats, loading, error, refetch }`
- [x] 3.2 Create `src/components/dashboard/TrackingStatsCards.tsx` — 4 stat cards (pages scanned, images analyzed, unsafe blocked, protection %) using existing `Card` shadcn component, with skeleton loading state
- [x] 3.3 Create `src/components/dashboard/CategoryBreakdown.tsx` — category counts (Porn/Hentai/Sexy) with color-coded badges and percentages
- [x] 3.4 Create `src/components/dashboard/DailyTrendChart.tsx` — Recharts `LineChart` with responsive container, two series (pages scanned blue, unsafe blocked red), date X-axis, dark theme styling
- [x] 3.5 Rewrite `src/app/dashboard/page.tsx` — remove mock data and raw fetch, use `useTrackingUser` + `useTrackingStats` hooks, render `TrackingStatsCards`, `CategoryBreakdown`, `DailyTrendChart`, handle loading/error states with skeleton and retry button

## 4. Analytics Page

- [x] 4.1 Create `src/hooks/useAnalyticsData.ts` hook: fetches overview, daily stats, recent detections, and sessions — returns `{ overview, dailyStats, recentDetections, sessions, loading, error, refetch }`
- [x] 4.2 Create `src/components/analytics/DailyAnalyticsChart.tsx` — multi-line Recharts `LineChart` with toggleable series (pages_scanned, images_analyzed, unsafe_blocked, porn_count, hentai_count, sexy_count), legend click to toggle
- [x] 4.3 Create `src/components/analytics/CategoryBreakdownPie.tsx` — Recharts `PieChart` with Porn (red), Hentai (purple), Sexy (amber) segments, labels with percentage and count
- [x] 4.4 Create `src/components/analytics/RecentDetections.tsx` — scrollable table showing category badge, confidence %, domain, element type, timestamp for each recent detection
- [x] 4.5 Create `src/components/analytics/SessionHistory.tsx` — table with start time, end time (or "Aktif" green badge), duration, pages_count, unsafe_count per session
- [x] 4.6 Create `src/components/analytics/DomainRanking.tsx` — horizontal Recharts `BarChart` of top 10 domains by detection count
- [x] 4.7 Create `src/app/dashboard/analytics/page.tsx` — analytics page using `useTrackingUser` + `useAnalyticsData` hooks, renders all analytics components in a grid layout with section headers, loading skeletons, and per-section error handling with retry

## 5. SiphanAI Chat Page

- [x] 5.1 Create `src/hooks/useChatConversations.ts` hook: fetches conversation list via `backendApi.getConversations()`, returns `{ conversations, loading, error, refetch, createConversation, deleteConversation }`
- [x] 5.2 Create `src/hooks/useChatMessages.ts` hook: fetches messages for a conversation via `backendApi.getConversation(id)`, provides `sendMessage(text)` that calls `backendApi.sendMessage()` and appends response, returns `{ messages, loading, sending, error, sendMessage }`
- [x] 5.3 Create `src/components/chat/ConversationList.tsx` — scrollable sidebar list of conversations with title, relative timestamp, delete button, "New Chat" button at top, active conversation highlighted
- [x] 5.4 Create `src/components/chat/ChatMessages.tsx` — message thread with user messages (right-aligned, indigo bg) and assistant messages (left-aligned, slate bg), auto-scroll to bottom, typing indicator while waiting for AI response
- [x] 5.5 Create `src/components/chat/ChatInput.tsx` — text input with send button, disabled when empty or while sending, Enter key to submit, Shift+Enter for newline
- [x] 5.6 Create `src/app/dashboard/siphanai/page.tsx` — full chat page with two-panel layout (conversation list left, messages + input right), empty/welcome state when no conversation selected, backend auth check on mount
- [x] 5.7 Implement backend auth flow for chat: on first visit, attempt to use Google credential to authenticate with backend OAuth, store returned JWT as `siphan_backend_token`, handle 401 with re-auth prompt

## 6. Sidebar & Navigation Update

- [x] 6.1 Update `src/components/Sidebar.tsx` — change NAV_ITEMS to: Dashboard (`/dashboard`, `LayoutDashboard`), Analytics (`/dashboard/analytics`, `BarChart2`), SiphanAI (`/dashboard/siphanai`, `MessageCircle`), Profil (`/profile`, `User`) — remove "(Mendatang)" labels
- [x] 6.2 Update sidebar active state to use `pathname.startsWith(href)` for nested routes (so `/dashboard/analytics` highlights correctly)

## 7. Polish & Quality Assurance

- [x] 7.1 Ensure all new components match existing design system: dark slate palette (950/900/800), indigo/blue accents, glassmorphism `backdrop-blur-xl`, `rounded-2xl` cards, `border-slate-800` borders, Framer Motion transitions
- [x] 7.2 Add empty state designs for all pages (no data, first-time user) with Indonesian language text
- [x] 7.3 Verify no TypeScript errors across all new files (`tsc --noEmit`)
- [x] 7.4 Test error handling: API timeout, network error, 401/403, 5xx — confirm retry buttons and error messages work
- [x] 7.5 Verify Recharts dark theme styling: chart backgrounds transparent, grid lines slate-800, text slate-400, tooltip with slate-900 bg
