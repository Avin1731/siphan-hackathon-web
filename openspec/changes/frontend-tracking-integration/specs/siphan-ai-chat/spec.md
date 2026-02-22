## ADDED Requirements

### Requirement: Chat page displays conversation list
The system SHALL provide a chatbot page at `/dashboard/siphanai` with a conversation sidebar listing all conversations fetched from `GET /api/chat/conversations`. Each conversation SHALL show its title and last updated timestamp. The list SHALL be sorted by most recently updated first.

#### Scenario: User views conversation list with existing conversations
- **WHEN** an authenticated user navigates to `/dashboard/siphanai` and has existing conversations
- **THEN** the system displays a scrollable conversation list with title and relative timestamp for each

#### Scenario: User views conversation list with no conversations
- **WHEN** an authenticated user has no conversations
- **THEN** the system displays a welcome message and a "Mulai Percakapan Baru" (start new conversation) prompt

### Requirement: User can create a new conversation
The system SHALL allow users to create a new conversation by clicking a "New Chat" button. The system SHALL call `POST /api/chat/conversations` and navigate to the new conversation view.

#### Scenario: Create new conversation
- **WHEN** a user clicks the "New Chat" button
- **THEN** the system creates a new conversation via the API, adds it to the conversation list, and opens the empty conversation view

### Requirement: User can view conversation messages
The system SHALL display the message history for a selected conversation by fetching `GET /api/chat/conversations/:id`. Messages SHALL be displayed in chronological order with visual distinction between user messages (right-aligned, indigo background) and assistant messages (left-aligned, slate background). Messages SHALL support markdown-like formatting.

#### Scenario: View conversation with messages
- **WHEN** a user selects a conversation from the list
- **THEN** the system fetches and displays all messages with proper role-based styling, scrolled to the most recent message

#### Scenario: View empty conversation
- **WHEN** a user selects a newly created conversation with no messages
- **THEN** the system displays a welcome prompt suggesting topics the user can discuss with Siphan

### Requirement: User can send messages and receive AI responses
The system SHALL allow users to send a message by typing in an input field and pressing Enter or clicking a send button. The system SHALL call `POST /api/chat/conversations/:id/messages` with the message content. While waiting for the AI response, a loading indicator SHALL be shown. Both the user message and the AI response SHALL be appended to the message thread.

#### Scenario: Send message and receive response
- **WHEN** a user types a message and submits it
- **THEN** the user message appears immediately in the thread, a typing indicator shows while waiting, and the AI response is appended when received

#### Scenario: Send message with API error
- **WHEN** the chat API returns an error (502 Gemini failure, network error)
- **THEN** the system displays an error message inline with a "Coba Lagi" retry option for that specific message

#### Scenario: Empty message submission prevented
- **WHEN** a user attempts to send an empty or whitespace-only message
- **THEN** the send button is disabled and the message is not submitted

### Requirement: User can delete a conversation
The system SHALL allow users to delete a conversation by clicking a delete button (with confirmation). The system SHALL call `DELETE /api/chat/conversations/:id` and remove the conversation from the list.

#### Scenario: Delete conversation with confirmation
- **WHEN** a user clicks the delete button on a conversation
- **THEN** a confirmation prompt appears, and upon confirming, the conversation is deleted and removed from the list

#### Scenario: Delete active conversation
- **WHEN** a user deletes the currently active conversation
- **THEN** after deletion, the view resets to the empty/welcome state

### Requirement: Chat authentication with backend JWT
The system SHALL authenticate with the backend for chat functionality. On first SiphanAI page visit, the system SHALL initiate backend authentication to obtain a JWT token stored as `siphan_backend_token` in localStorage. All chat API requests SHALL include this token as `Authorization: Bearer` header.

#### Scenario: First-time chat authentication
- **WHEN** a user visits `/dashboard/siphanai` and `siphan_backend_token` is not in localStorage
- **THEN** the system initiates the backend OAuth flow to obtain a JWT and stores it

#### Scenario: Authenticated chat request
- **WHEN** the user has a valid `siphan_backend_token`
- **THEN** all chat API requests include the token in the Authorization header

#### Scenario: Expired or invalid token
- **WHEN** a chat API request returns 401/403
- **THEN** the system clears the stored token and prompts the user to re-authenticate

### Requirement: Chat loading and error states
The system SHALL display appropriate loading states while fetching conversations and messages, and SHALL handle errors gracefully.

#### Scenario: Conversation list loading
- **WHEN** the conversation list is being fetched
- **THEN** the system displays skeleton placeholders in the conversation sidebar

#### Scenario: Message thread loading
- **WHEN** messages for a conversation are being fetched
- **THEN** the system displays a loading spinner in the message area
