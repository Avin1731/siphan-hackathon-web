## ADDED Requirements

### Requirement: Backend API client with base URL configuration
The system SHALL provide a centralized API client module at `src/services/backendApi.ts` that targets the deployed backend at `https://kopihitamjava.hackathon.sev-2.com`. The client SHALL provide typed methods for all tracking, stats, and chat endpoints. The base URL SHALL be configurable via `NEXT_PUBLIC_BACKEND_URL` environment variable with a default of `https://kopihitamjava.hackathon.sev-2.com`.

#### Scenario: API client uses configured base URL
- **WHEN** the API client is initialized
- **THEN** all requests are sent to the configured backend URL with appropriate path appended

#### Scenario: API client uses default URL when env var is not set
- **WHEN** `NEXT_PUBLIC_BACKEND_URL` is not configured
- **THEN** the client defaults to `https://kopihitamjava.hackathon.sev-2.com`

### Requirement: API client handles authentication headers
The system SHALL automatically attach authentication headers to requests that require them. Public endpoints (tracking, stats) SHALL be called without auth headers. Protected endpoints (chat) SHALL include `Authorization: Bearer <token>` using the `siphan_backend_token` from localStorage.

#### Scenario: Public endpoint request
- **WHEN** the client calls a stats or tracking endpoint
- **THEN** the request is sent without an Authorization header

#### Scenario: Protected endpoint request with token
- **WHEN** the client calls a chat endpoint and `siphan_backend_token` exists
- **THEN** the request includes `Authorization: Bearer <token>` header

#### Scenario: Protected endpoint request without token
- **WHEN** the client calls a chat endpoint and `siphan_backend_token` is not stored
- **THEN** the client throws an authentication error that the calling code can handle

### Requirement: API client provides typed tracking methods
The system SHALL provide typed methods for tracking endpoints:
- `registerUser(deviceId, browserInfo?, extensionVersion?)` → calls `POST /api/tracking/register`
- `startSession(userId)` → calls `POST /api/tracking/session/start`
- `endSession(sessionId)` → calls `POST /api/tracking/session/end`

All methods SHALL return typed response objects.

#### Scenario: Register new tracking user
- **WHEN** `registerUser` is called with a deviceId
- **THEN** the client POSTs to `/api/tracking/register` and returns the user object with numeric `userId`

#### Scenario: Register existing tracking user
- **WHEN** `registerUser` is called with a deviceId that already exists
- **THEN** the client returns the existing user object (200 response)

### Requirement: API client provides typed stats methods
The system SHALL provide typed methods for stats endpoints:
- `getOverview(userId)` → calls `GET /api/stats/overview/:userId`
- `getDailyStats(userId, days?)` → calls `GET /api/stats/daily/:userId?days=N`
- `getRecentDetections(userId, limit?)` → calls `GET /api/stats/recent/:userId?limit=N`
- `getSessions(userId)` → calls `GET /api/stats/sessions/:userId`

All methods SHALL return typed response objects matching the backend's response shapes.

#### Scenario: Fetch overview stats
- **WHEN** `getOverview(userId)` is called
- **THEN** the client returns typed overview data including totalPages, imagesAnalyzed, unsafeBlocked, categoryBreakdown, avgConfidence, topDomains

#### Scenario: Fetch daily stats with custom range
- **WHEN** `getDailyStats(userId, 7)` is called
- **THEN** the client appends `?days=7` and returns an array of daily stat objects

### Requirement: API client provides typed chat methods
The system SHALL provide typed methods for chat endpoints:
- `getConversations()` → calls `GET /api/chat/conversations`
- `createConversation(title?)` → calls `POST /api/chat/conversations`
- `getConversation(id)` → calls `GET /api/chat/conversations/:id`
- `sendMessage(conversationId, message)` → calls `POST /api/chat/conversations/:id/messages`
- `deleteConversation(id)` → calls `DELETE /api/chat/conversations/:id`

All chat methods SHALL include the backend JWT in the Authorization header.

#### Scenario: Fetch conversations list
- **WHEN** `getConversations()` is called with valid auth
- **THEN** the client returns an array of conversation objects with id, title, created_at, updated_at

#### Scenario: Send chat message
- **WHEN** `sendMessage(conversationId, message)` is called
- **THEN** the client POSTs the message and returns both the user message and AI assistant response objects

### Requirement: API client handles errors consistently
The system SHALL handle API errors with consistent error types. Network errors, timeout errors (10s), 4xx errors, and 5xx errors SHALL all be caught and wrapped in a typed `BackendApiError` object containing `status`, `message`, and `code` fields. The caller SHALL be able to distinguish between auth errors (401/403), client errors (4xx), and server errors (5xx).

#### Scenario: Network error handling
- **WHEN** a request fails due to network connectivity
- **THEN** the client throws a `BackendApiError` with status 0 and message "Network error"

#### Scenario: Timeout error handling
- **WHEN** a request exceeds the 10-second timeout
- **THEN** the client throws a `BackendApiError` with a timeout message

#### Scenario: Server error handling
- **WHEN** the backend returns a 5xx status
- **THEN** the client throws a `BackendApiError` with the status code and the server's error message

### Requirement: TypeScript type definitions for backend responses
The system SHALL provide TypeScript interfaces at `src/types/backend.ts` for all backend API response shapes, including:
- `TrackingUser` — id, device_id, browser_info, extension_version, created_at, updated_at
- `StatsOverview` — totalPages, imagesAnalyzed, unsafeBlocked, pornCount, hentaiCount, sexyCount, avgConfidence, topDomains
- `DailyStat` — date, pages_scanned, images_analyzed, unsafe_blocked, porn_count, hentai_count, sexy_count, top_domain
- `RecentDetection` — category, confidence, scores, domain, element_type, image_width, image_height, detected_at
- `Session` — id, started_at, ended_at, is_active, pages_count, unsafe_count
- `Conversation` — id, user_id, title, created_at, updated_at
- `Message` — id, conversation_id, role, content, created_at
- `BackendApiError` — status, message, code

#### Scenario: Type definitions are importable
- **WHEN** a component or service imports types from `@/types/backend`
- **THEN** all backend response interfaces are available with full property typing
