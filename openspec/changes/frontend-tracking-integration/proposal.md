## Why

Siphan's browser extension already collects tracking data (page scans, NSFW detections, sessions, daily stats) and the backend API at `https://kopihitamjava.hackathon.sev-2.com` exposes comprehensive endpoints for stats, tracking, and AI chat. However, the web frontend currently shows only placeholder/mock data on the dashboard with no real integration to the deployed backend. Users have no way to view their browsing protection analytics, explore trends over time, or interact with the Siphan AI wellness counselor through the website.

## What Changes

- **New Dashboard page**: Replace the current mock-data dashboard with a real stats overview that fetches from the backend's `/api/stats/overview/:userId` and `/api/stats/daily/:userId` endpoints. Display total pages scanned, images analyzed, unsafe content blocked, category breakdown (porn/hentai/sexy), and a daily trend chart.
- **New Analytics page**: Add an analytics page with deeper data visualization — daily trend line charts (via Recharts), category distribution pie/bar charts, recent detection feed from `/api/stats/recent/:userId`, session history from `/api/stats/sessions/:userId`, and top blocked domains.
- **New SiphanAI chatbot page**: Add an AI chatbot page integrated with the backend's `/api/chat/conversations` endpoints. Users can create conversations, browse history, send messages, and receive responses from the Gemini-powered Siphan wellness counselor.
- **Backend API service layer**: Create a centralized service module to call the deployed backend (`https://kopihitamjava.hackathon.sev-2.com`) with proper auth token handling, error handling, and type safety.
- **Sidebar navigation update**: Update the dashboard sidebar to link to the three new pages (Dashboard, Analytics, SiphanAI).
- **User identification bridge**: Map the Google OAuth user to their extension tracking user via device ID stored in localStorage, enabling stats lookup by tracking user ID.

## Capabilities

### New Capabilities
- `tracking-dashboard`: Real-time stats overview page showing aggregated tracking data (total scans, images analyzed, unsafe blocked, category breakdown, daily trend chart) fetched from the deployed backend API.
- `tracking-analytics`: Advanced analytics page with time-series charts, category distribution visualizations, recent detection feed, session history table, and top domain rankings.
- `siphan-ai-chat`: AI chatbot page with conversation management (create, list, view, delete) and message exchange with the Gemini-powered Siphan wellness counselor.
- `backend-api-client`: Centralized typed API client for the deployed backend, handling authentication, error states, and all tracking/stats/chat endpoint calls.

### Modified Capabilities
_(No existing specs to modify)_

## Impact

- **Pages affected**: `src/app/dashboard/` (rewrite), new `src/app/dashboard/analytics/`, new `src/app/dashboard/siphanai/`
- **Components**: New chart components, chat UI components, updated `Sidebar`, updated `StatsOverview`, new `AnalyticsCharts`, new `ChatInterface`
- **Services**: New `src/services/backendApi.ts` for external backend calls
- **Types**: New TypeScript interfaces for all backend API response shapes
- **Dependencies**: Recharts (already installed), no new packages needed
- **External API**: All data fetched from `https://kopihitamjava.hackathon.sev-2.com` — requires CORS compatibility (already configured on backend)
- **Auth**: JWT token from Google OAuth login used for chat endpoints; tracking/stats endpoints are public but require the user's tracking `userId`
