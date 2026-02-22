## ADDED Requirements

### Requirement: Analytics page displays daily trend details
The system SHALL provide an analytics page at `/dashboard/analytics` that displays detailed daily trend charts fetched from `GET /api/stats/daily/:userId?days=30`. The chart SHALL show multiple series: pages scanned, images analyzed, unsafe blocked, and per-category counts (porn, hentai, sexy) — each toggleable by the user. The chart SHALL use Recharts `LineChart` with a responsive container.

#### Scenario: User views daily trends with all series
- **WHEN** a user navigates to `/dashboard/analytics` and daily data is available
- **THEN** the system renders a multi-line chart with date on X-axis and toggleable series for pages_scanned, images_analyzed, unsafe_blocked, porn_count, hentai_count, sexy_count

#### Scenario: User toggles series visibility
- **WHEN** a user clicks a legend item to hide/show a series
- **THEN** that series is hidden/shown on the chart without refetching data

### Requirement: Analytics page displays category distribution
The system SHALL display a category distribution visualization showing the proportion of Porn, Hentai, and Sexy detections from the overview stats. The visualization SHALL use a Recharts `PieChart` with labeled segments and a color legend.

#### Scenario: Category distribution with data
- **WHEN** the overview data contains non-zero category counts
- **THEN** the system renders a pie chart with three segments (Porn in red, Hentai in purple, Sexy in amber), each labeled with percentage and count

#### Scenario: Category distribution with no detections
- **WHEN** the overview data contains all zero category counts
- **THEN** the system renders an empty state message instead of an empty chart

### Requirement: Analytics page displays recent detections feed
The system SHALL display a feed of recent NSFW detections fetched from `GET /api/stats/recent/:userId?limit=20`. Each detection SHALL show: category, confidence score, domain, element type, and timestamp. The feed SHALL be displayed as a scrollable table with color-coded category badges.

#### Scenario: Recent detections with data
- **WHEN** the backend returns recent detection records
- **THEN** the system displays a table with columns: Category (badge), Confidence (%), Domain, Type, Time — sorted newest first

#### Scenario: Recent detections empty
- **WHEN** the backend returns an empty detections array
- **THEN** the system displays "Belum ada deteksi" (no detections yet) empty state

### Requirement: Analytics page displays session history
The system SHALL display a session history table fetched from `GET /api/stats/sessions/:userId`. Each session SHALL show: start time, end time (or "Active" if still open), pages scanned count, and unsafe count.

#### Scenario: Session history with completed sessions
- **WHEN** the backend returns sessions with both started_at and ended_at
- **THEN** the system displays sessions with formatted start/end times, duration, pages_count, and unsafe_count

#### Scenario: Session with active status
- **WHEN** a session has no ended_at value
- **THEN** the system displays "Aktif" with a green indicator instead of an end time

### Requirement: Analytics page displays top blocked domains
The system SHALL display a horizontal bar chart of the top 10 domains with the most unsafe detections, extracted from the overview stats `topDomains` field. Each bar SHALL show the domain name and detection count.

#### Scenario: Top domains with data
- **WHEN** the overview data contains a topDomains array with entries
- **THEN** the system renders a horizontal bar chart ranking domains by detection count

#### Scenario: Top domains empty
- **WHEN** the overview data contains no topDomains entries
- **THEN** the system displays an empty state message

### Requirement: Analytics loading and error states
The system SHALL display skeleton loading placeholders while fetching analytics data and SHALL display error messages with retry capability if any API call fails.

#### Scenario: Analytics loading state
- **WHEN** the analytics page is loading data
- **THEN** the system displays skeleton placeholders for all chart and table sections

#### Scenario: Analytics API error
- **WHEN** any analytics API request fails
- **THEN** the system displays an error card for the affected section with a retry button, while other sections that succeeded still render normally
