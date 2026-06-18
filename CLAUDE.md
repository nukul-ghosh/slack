# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-featured Slack clone built with React 19.2, TypeScript 5.9, Redux Toolkit, and Tailwind CSS. The application supports real-time messaging, channels, threads, reactions, file sharing, and multiple backend options (Socket.io, Firebase, WebSocket, or Mock).

## Development Commands

### Essential Commands
- `npm run dev` - Start Vite development server (runs on http://localhost:5173)
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint across the codebase

### Testing Commands
- `npm test` - Run Vitest in watch mode
- `npm run test:ui` - Run tests with Vitest UI
- `npm run test:coverage` - Generate test coverage report

### Running a Single Test
```bash
npm test -- src/path/to/test-file.test.tsx
```

Or use the Vitest UI for interactive test selection:
```bash
npm run test:ui
```

## Architecture

### Real-time Backend System

The application uses a **pluggable real-time backend architecture** via the Factory pattern:

1. **Factory Entry Point** (`src/services/realtimeFactory.ts`):
   - `createRealtimeService()` - Creates appropriate service based on `VITE_REALTIME_BACKEND` env var
   - `getRealtimeConfig()` - Reads environment variables and returns configuration
   - Supports: `socketio`, `firebase`, `websocket`, or `mock` backends

2. **Service Interface** (`src/services/realtimeService.ts`):
   - All backends implement the `RealtimeService` interface
   - Provides methods for: messages, reactions, typing indicators, user presence, channels
   - `MockRealtimeService` is the default implementation for development

3. **Backend Implementations**:
   - `socketIOService.ts` - Socket.io client implementation
   - `firebaseService.ts` - Firebase Realtime Database implementation
   - `websocketService.ts` - Native WebSocket implementation
   - `realtimeService.ts` - Mock implementation with simulated delays

**Switching backends:** Edit `.env` and change `VITE_REALTIME_BACKEND` to one of: `mock`, `socketio`, `firebase`, or `websocket`.

### State Management (Redux Toolkit)

The Redux store (`src/store/index.ts`) manages four slices:

1. **authSlice** - User authentication state (current user, isAuthenticated flag)
2. **channelsSlice** - Channel list and active channel ID
3. **messagesSlice** - Messages organized by channelId in a dictionary
4. **usersSlice** - User directory and online status tracking

**Important:** The store has `serializableCheck` middleware configured to ignore message-related actions/paths since messages contain Date objects.

### Component Structure

Components are organized by feature domain:

- **auth/** - Login flow and protected route wrapper
- **channels/** - Channel list, header, view, and creation modal
- **messages/** - Message composer, list, individual items, and thread view
- **layout/** - Sidebar, workspace container, and main layout wrapper
- **common/** - Reusable components (emoji picker, file preview)

### Authentication Flow

The app uses a **mock authentication system** (`src/services/authService.ts`) that:
- Stores users in `localStorage` under the key `slack_users`
- Stores current user in `localStorage` under the key `slack_current_user`
- Authenticates by username, email, and alias (display name)
- On app initialization (`App.tsx`), checks for existing user session and auto-logs in

### Demo Data

`App.tsx` initializes two default channels on startup:
- **general** - General discussion channel
- **random** - Random stuff channel

These are defined in the `DEMO_CHANNELS` constant. To add more default channels, modify this array.

## Configuration

### Environment Variables (.env)

Key variables:
- `VITE_REALTIME_BACKEND` - Choose backend: `mock`, `socketio`, `firebase`, or `websocket`
- `VITE_SOCKETIO_URL` - Socket.io server URL (if using socketio backend)
- `VITE_FIREBASE_*` - Firebase configuration (if using firebase backend)
- `VITE_WEBSOCKET_URL` - WebSocket server URL (if using websocket backend)

### Tailwind Theme

**IMPORTANT:** When working with UI/styling in this project, you MUST first reference `CLAUDE_TAILWIND.md` for the dark theme design system.

The app now uses a **modern dark theme** with the following design system:
- Primary Background: `bg-slate-900` - Main app background
- Secondary Background: `bg-slate-800` - Cards, panels, elevated surfaces
- Sidebar Background: `bg-slate-950` - Sidebar and navigation
- Primary Text: `text-slate-100` - Main body text
- Accent Color: `bg-indigo-600` - Primary actions, links
- Success/Online: `bg-emerald-500` - Online indicators

See `CLAUDE_TAILWIND.md` for complete component patterns, color palette, and implementation guidelines.

## TypeScript Types

All core types are defined in `src/types/index.ts`:
- `User` - User profile with username, email, alias, status
- `Channel` - Channel with members array (user IDs)
- `Message` - Message with reactions, files, thread support
- `Reaction` - Emoji with users who reacted
- `FileAttachment` - File metadata and URL
- State types: `AuthState`, `ChannelsState`, `MessagesState`, `UsersState`

## Testing Setup

- **Framework:** Vitest with React Testing Library
- **Environment:** jsdom (browser simulation)
- **Setup file:** `src/test/setup.ts`
- **Coverage:** Available via `npm run test:coverage`

The Vitest config (`vitest.config.ts`) includes:
- `globals: true` - No need to import `describe`, `it`, `expect`
- `css: true` - CSS imports work in tests
- Path alias: `@` resolves to `./src`

## Key Features to Understand

### Thread Replies
Messages can have a `parentMessageId` field for threaded conversations. The `ThreadView` component displays replies in a side panel.

### Reactions
Each message has a `reactions` array containing `{ emoji, users[], count }`. Multiple users can react with the same emoji.

### File Uploads
Files are attached to messages via the `files` array. The `FileAttachment` interface includes file metadata and a data URL (for mock mode) or remote URL (for real backends).

### Message Editing
Messages have `edited` and `editedAt` fields. Only the message author can edit their own messages (enforced in UI).

### User Presence
Infrastructure is ready (`onUserPresenceChanged` in service interface), but not fully implemented in the UI. Users have an `onlineUsers` array in the store.
