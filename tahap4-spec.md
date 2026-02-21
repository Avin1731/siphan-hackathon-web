# Tahap 4: API Integration for Dashboard

## Executive Summary
This document outlines the detailed proposal for integrating backend API endpoints into the AI Porn Blocker dashboard. The goal is to replace mock data with real-time data from the server while maintaining type safety and component responsiveness.

---

## Design Proposal

### Overview
The dashboard will transition from static mock data to dynamic data fetched from a RESTful API backend. This integration will enable real-time statistics, activity logs, and user session management.

### Architecture Diagram
```
┌─────────────────────────────────────┐
│    Next.js Frontend (App Router)    │
├─────────────────────────────────────┤
│  Pages & Components                 │
│  ├── /dashboard (DashboardPage)     │
│  ├── StatsOverview.tsx              │
│  └── HistoryTable.tsx               │
├─────────────────────────────────────┤
│  API Service Layer                  │
│  ├── dashboardService.ts            │
│  └── Fetch/Axios Client             │
├─────────────────────────────────────┤
│  Data Hooks (React Hooks)           │
│  ├── useDashboardData()             │
│  └── useReportLogs()                │
├─────────────────────────────────────┤
│  Types & Interfaces                 │
│  └── src/types/index.ts             │
└─────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────┐
│    Backend API Endpoints            │
│  (External/Third-party)             │
├─────────────────────────────────────┤
│  GET /api/v1/dashboard/stats        │
│  GET /api/v1/dashboard/logs         │
│  POST /api/v1/auth/login            │
│  GET /api/v1/user/profile           │
└─────────────────────────────────────┘
```

---

## API Endpoints Specification

### 1. Dashboard Stats Endpoint
**Endpoint:** `GET /api/v1/dashboard/stats`

**Description:** Retrieve aggregated blocking statistics.

**Response (200 OK):**
```json
{
  "totalBlocked": 128,
  "blockedToday": 12,
  "blockedThisWeek": 68,
  "protectionStatus": "active"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Unauthorized",
  "message": "Authentication required"
}
```

---

### 2. Report Logs Endpoint
**Endpoint:** `GET /api/v1/dashboard/logs`

**Query Parameters:**
- `limit` (optional, default: 50) - Number of logs to retrieve
- `offset` (optional, default: 0) - Pagination offset
- `sortBy` (optional, default: "timestamp") - Sort field

**Response (200 OK):**
```json
{
  "logs": [
    {
      "id": "log-001",
      "url": "https://example.com/unsafe",
      "timestamp": "2026-02-21T08:30:00.000Z"
    }
  ],
  "total": 128,
  "limit": 50,
  "offset": 0
}
```

---

### 3. Google Auth Endpoint
**Endpoint:** `POST /api/v1/auth/google`

**Request Body:**
```json
{
  "token": "google-oauth-token-string"
}
```

**Response (200 OK):**
```json
{
  "accessToken": "jwt-token",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

---

## Project Structure

### New Files to Create
```
src/
├── services/
│   ├── dashboardService.ts       (API calls for dashboard)
│   ├── authService.ts            (Authentication API calls)
│   └── apiClient.ts              (Centralized HTTP client)
├── hooks/
│   ├── useDashboardData.ts        (Dashboard data hook)
│   ├── useReportLogs.ts           (Report logs hook)
│   └── useAuth.ts                 (Authentication hook)
├── lib/
│   └── api.ts                     (API configuration constants)
└── types/
    └── api.ts                     (API response types)
```

### Modified Files
```
src/
├── types/
│   └── index.ts                   (Extended with API types)
├── app/
│   └── dashboard/
│       └── page.tsx               (Integrated with API hooks)
└── components/
    ├── StatsOverview.tsx          (No changes to signature)
    └── HistoryTable.tsx           (No changes to signature)
```

---

## Implementation Checklist

### Phase 1: API Client Setup
- [ ] Create `src/lib/api.ts` with API base URL and configuration
- [ ] Create `src/services/apiClient.ts` with HTTP client (fetch or axios)
- [ ] Add error handling and request/response interceptors
- [ ] Configure authentication token management (localStorage/cookies)

### Phase 2: Service Layer
- [ ] Create `src/services/dashboardService.ts` with:
  - [ ] `fetchDashboardStats()` function
  - [ ] `fetchReportLogs(limit, offset)` function
  - [ ] Error handling and type safety
- [ ] Create `src/services/authService.ts` with:
  - [ ] `loginWithGoogle(token)` function
  - [ ] `logout()` function
  - [ ] Token storage/retrieval

### Phase 3: React Hooks
- [ ] Create `src/hooks/useDashboardData.ts`:
  - [ ] Fetches stats on mount
  - [ ] Handles loading/error states
  - [ ] Returns typed data
- [ ] Create `src/hooks/useReportLogs.ts`:
  - [ ] Supports pagination
  - [ ] Handles loading/error states
  - [ ] Returns typed logs array
- [ ] Create `src/hooks/useAuth.ts`:
  - [ ] Manages auth state globally
  - [ ] Persists tokens
  - [ ] Provides login/logout functions

### Phase 4: Type Definitions
- [ ] Extend `src/types/index.ts` with API response types
- [ ] Create `src/types/api.ts` with:
  - [ ] `DashboardStatsResponse` interface
  - [ ] `ReportLogsResponse` interface
  - [ ] `AuthResponse` interface
  - [ ] `ApiError` interface

### Phase 5: Dashboard Integration
- [ ] Update `src/app/dashboard/page.tsx`:
  - [ ] Replace mock data with `useDashboardData()` hook
  - [ ] Add loading skeleton states
  - [ ] Add error boundaries
  - [ ] Handle empty states gracefully
- [ ] Add loading spinners and skeleton loaders
- [ ] Add error toast notifications

### Phase 6: Authentication Integration
- [ ] Update `src/app/login/page.tsx`:
  - [ ] Wire Google button to `loginWithGoogle()`
  - [ ] Handle redirect to dashboard on success
  - [ ] Show error messages on failure
- [ ] Create protected route wrapper
- [ ] Add session persistence

### Phase 7: Testing & Validation
- [ ] Test API error scenarios (401, 500, network errors)
- [ ] Verify pagination works correctly
- [ ] Confirm data types match interfaces
- [ ] Test token refresh logic
- [ ] Validate authentication flow end-to-end

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| HTTP Client | fetch API (native) or axios | API requests |
| State Management | React Hooks (useState, useEffect) | Local component state |
| Data Fetching | SWR or React Query (optional) | Caching and revalidation |
| Type Safety | TypeScript interfaces | Type checking |
| Error Handling | Error boundaries + toast notifications | UX feedback |

---

## Error Handling Strategy

### Client-Side Errors
- Network timeouts (retry with exponential backoff)
- 401 Unauthorized (redirect to login)
- 403 Forbidden (show access denied message)
- 500 Server errors (show retry button)
- Invalid JSON response (fallback to mock data)

### User Feedback
- Loading states with skeleton screens
- Error toast notifications with retry actions
- Graceful degradation to cached/mock data

---

## Security Considerations

1. **Token Management**
   - Store JWT tokens securely (httpOnly cookies preferred over localStorage)
   - Implement token expiration and refresh logic
   - Clear tokens on logout

2. **API Configuration**
   - Use environment variables for API base URL
   - NEVER commit API keys or secrets
   - Implement CORS handling

3. **Data Validation**
   - Validate API responses against TypeScript interfaces
   - Sanitize URLs before rendering in table
   - Escape user input in logs

---

## Performance Optimization

1. **Caching Strategy**
   - Cache dashboard stats for 5 minutes
   - Implement SWR (Stale-While-Revalidate) pattern
   - Paginate logs instead of loading all at once

2. **Request Optimization**
   - Debounce search/filter inputs
   - Batch multiple API calls when possible
   - Use conditional requests (304 Not Modified)

3. **UI Optimization**
   - Virtual scrolling for large log tables
   - Lazy load components
   - Minimize re-renders with React.memo

---

## Testing Plan

### Unit Tests
- [ ] API clients and error handling
- [ ] Data formatting utilities
- [ ] Hook logic and side effects

### Integration Tests
- [ ] Full dashboard flow (fetch → render → interact)
- [ ] Authentication flow (login → dashboard → logout)
- [ ] Error scenarios (network failure, auth errors)

### E2E Tests
- [ ] User login journey
- [ ] Dashboard data loading and pagination
- [ ] Real API integration (staging environment)

---

## Deployment Notes

1. **Environment Variables Required**
   - `NEXT_PUBLIC_API_BASE_URL` - Backend API endpoint
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` - Google OAuth client ID

2. **Build Configuration**
   - Ensure API environment variables are set before build
   - Test API requests in staging before production

3. **Monitoring**
   - Log API errors to monitoring service (Sentry, DataDog)
   - Track API response times
   - Monitor authentication failures

---

## Timeline Estimate

| Phase | Duration | Dependencies |
|-------|----------|--------------|
| Phase 1: API Client Setup | 2-3 hours | None |
| Phase 2: Service Layer | 3-4 hours | Phase 1 |
| Phase 3: React Hooks | 4-5 hours | Phase 2 |
| Phase 4: Type Definitions | 1-2 hours | Phase 3 |
| Phase 5: Dashboard Integration | 4-5 hours | Phases 3, 4 |
| Phase 6: Auth Integration | 3-4 hours | Phase 3 |
| Phase 7: Testing | 4-6 hours | All phases |
| **Total** | **21-29 hours** | — |

---

## Questions & Assumptions

1. **API Availability**: Assuming backend API is already deployed or will be ready
2. **Google OAuth**: Assuming Google OAuth credentials are available
3. **Rate Limiting**: No specific rate limits mentioned; will implement standard best practices
4. **Data Retention**: Logs pagination limit set to 50; can be adjusted based on backend capabilities

---

## Next Steps (Awaiting Approval)

Once this specification is approved, proceed with:
1. Confirm API endpoint URLs and response formats
2. Validate authentication flow requirements
3. Begin Phase 1 implementation
4. Create mock API server/stubs for local testing

---

**Document Version**: 1.0  
**Last Updated**: February 21, 2026  
**Status**: ⏳ **AWAITING APPROVAL**
