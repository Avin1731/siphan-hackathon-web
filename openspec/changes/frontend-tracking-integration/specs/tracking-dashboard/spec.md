## ADDED Requirements

### Requirement: Dashboard displays aggregated tracking overview
The system SHALL display a stats overview page at `/dashboard` showing aggregated tracking data for the authenticated user. The page SHALL fetch data from the backend's `GET /api/stats/overview/:userId` endpoint and display: total pages scanned, total images analyzed, total unsafe content blocked, and a protection success percentage. Each stat SHALL be rendered as a card with an icon, numeric value, and label.

#### Scenario: User views dashboard with tracking data
- **WHEN** an authenticated user navigates to `/dashboard` and has tracking data
- **THEN** the system displays 4 stat cards showing total pages scanned, images analyzed, unsafe content blocked, and protection percentage, all fetched from the backend API

#### Scenario: User views dashboard with no tracking data
- **WHEN** an authenticated user navigates to `/dashboard` and has no tracking data (new user)
- **THEN** the system displays stat cards with zero values and a friendly empty state message

### Requirement: Dashboard displays category breakdown
The system SHALL display a category breakdown section showing the count of detections per category (Porn, Hentai, Sexy) from the backend's overview endpoint. Each category SHALL be shown with its count, a color-coded indicator, and its percentage of total unsafe detections.

#### Scenario: Category breakdown with detections
- **WHEN** the overview data contains category counts (porn_count, hentai_count, sexy_count)
- **THEN** the system renders each category with its count, a colored badge, and percentage of total

#### Scenario: Category breakdown with zero detections
- **WHEN** the overview data contains all zero category counts
- **THEN** the system renders the breakdown section with zero values and no division errors

### Requirement: Dashboard displays daily trend chart
The system SHALL display a line chart showing daily tracking trends over the last 30 days, fetched from `GET /api/stats/daily/:userId?days=30`. The chart SHALL show two series: pages scanned and unsafe content blocked per day, rendered using Recharts `LineChart` with a responsive container.

#### Scenario: Daily trend chart with data
- **WHEN** the backend returns daily stats for the last 30 days
- **THEN** the system renders a line chart with date on the X-axis and two lines (pages scanned in blue, unsafe blocked in red)

#### Scenario: Daily trend chart with sparse data
- **WHEN** the backend returns daily stats with gaps (not all days have data)
- **THEN** the system renders the chart with available data points only, without interpolating missing days

### Requirement: Dashboard loading and error states
The system SHALL display skeleton loading placeholders while fetching stats data and SHALL display an error message with a retry button if the API request fails.

#### Scenario: Dashboard loading state
- **WHEN** the dashboard page is loading data from the backend
- **THEN** the system displays skeleton placeholders for stat cards and chart area

#### Scenario: Dashboard API error with retry
- **WHEN** the backend API request fails (network error, 5xx, timeout)
- **THEN** the system displays an error message and a "Coba Lagi" (retry) button that re-fetches data

### Requirement: Dashboard auto-registers tracking user
The system SHALL automatically register the user as a tracking user on first dashboard visit by calling `POST /api/tracking/register` with the user's Google `sub` as `deviceId`. The returned tracking `userId` SHALL be stored in localStorage as `siphan_tracking_user_id` and used for all subsequent stats API calls.

#### Scenario: First-time user registration
- **WHEN** a user visits the dashboard and `siphan_tracking_user_id` is not in localStorage
- **THEN** the system calls `POST /api/tracking/register` with the Google `sub` as `deviceId`, stores the returned `userId` in localStorage, and uses it to fetch stats

#### Scenario: Returning user with existing tracking ID
- **WHEN** a user visits the dashboard and `siphan_tracking_user_id` exists in localStorage
- **THEN** the system uses the stored ID directly without calling the register endpoint
