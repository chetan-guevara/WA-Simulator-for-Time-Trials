# Chat Simulator

## Overview

A WhatsApp Web-style chat simulator built with React and TypeScript. This is a client-side only application that simulates messaging functionality including message delivery status progression, typing indicators, and conversation management. All data is stored in-memory using Zustand state management - no real backend messaging occurs.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled with Vite
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand for in-memory chat store (conversations, messages, UI state)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Data Fetching**: TanStack React Query (minimal usage since app is client-side simulated)

### Application Structure
- **Two-pane layout**: Left sidebar shows conversation list, right pane displays active chat
- **Mobile responsive**: Sidebar collapses on small screens with navigation controls
- **Simulated messaging**: Messages progress through sent → delivered → read status with timed delays

### Key Design Decisions

1. **Client-side only simulation**: No real backend API calls for messaging. The Express server exists primarily to serve static files and provide a minimal health check endpoint.

2. **In-memory state with Zustand**: All conversations and messages live in browser memory. Reset functionality restores hardcoded initial data from `client/src/lib/data.ts`.

3. **Import-ready architecture**: Includes `importConversationDump()` function in the chat store for future bulk data import capability.

4. **Component library**: Uses shadcn/ui components with Radix UI primitives for accessible, customizable UI elements.

### File Organization
- `client/src/` - React frontend application
- `client/src/components/` - UI components (Avatar, ChatList, ChatWindow, Composer, MessageBubble)
- `client/src/components/ui/` - shadcn/ui component library
- `client/src/hooks/` - Custom hooks including `use-chat-store.ts` (Zustand store)
- `client/src/lib/` - Utilities and initial data
- `client/src/pages/` - Page components (home, not-found)
- `server/` - Express server for static file serving
- `shared/` - Shared TypeScript types and schemas

## External Dependencies

### Database
- **PostgreSQL with Drizzle ORM**: Schema defined in `shared/schema.ts` but primarily used for type definitions. The actual app runs client-side only with in-memory state. Database integration is prepared for future backend features.

### UI Libraries
- **Radix UI**: Headless UI primitives for accessibility
- **Lucide React**: Icon library
- **date-fns**: Date formatting for message timestamps
- **clsx/tailwind-merge**: Utility class management

### Build Tools
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server bundling for production
- **TypeScript**: Type safety across the codebase

### State & Data
- **Zustand**: Lightweight state management for chat data
- **Zod**: Schema validation for data structures
- **nanoid**: Unique ID generation for messages and conversations