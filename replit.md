# StyleMix - Smart Outfit Generator PWA

## Overview

StyleMix is a Progressive Web Application (PWA) that generates stylish outfit combinations from a user's wardrobe. The app considers mood, color preferences, and weather conditions to suggest outfits. Users can upload clothing items, which are automatically classified, and then generate outfit combinations based on their preferences.

Key features:
- User authentication with session-based login
- Wardrobe management with image uploads
- AI-powered outfit generation based on mood, weather, and color preferences
- Outfit history with like/dislike functionality
- Mobile-first PWA with Tinder-style card interactions

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite with custom build script
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack React Query for server state
- **Routing**: Custom page-based navigation (no router library - uses state-based page switching)
- **Design Pattern**: Mobile-first PWA following Instagram/Tinder/Pinterest hybrid design (see design_guidelines.md)

The frontend uses a single-page application pattern with manual page state management in App.tsx. Pages are conditionally rendered based on authentication state and current navigation.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript compiled with tsx
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage
- **API Pattern**: RESTful JSON API under `/api/*` routes
- **Authentication**: Session-based auth with bcrypt password hashing (not JWT despite initial spec)

The server handles both API routes and serves the static frontend in production. Development uses Vite middleware for hot module replacement.

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - contains users, clothingItems, and outfits tables
- **Migrations**: Drizzle Kit with `db:push` command
- **Storage Layer**: `server/storage.ts` provides a DatabaseStorage class implementing IStorage interface

Database schema includes:
- `users`: Authentication and preferences (favorite colors, default weather, gender)
- `clothingItems`: Wardrobe items with category, type, color, warmth, and formality ratings
- `outfits`: Generated outfit combinations linking top and bottom items with mood/weather context

### Authentication
- Session-based authentication stored in PostgreSQL
- Password hashing with bcryptjs
- Session middleware protects authenticated routes via `requireAuth` middleware
- 30-day session cookie lifetime

## External Dependencies

### Database
- **PostgreSQL**: Required for data persistence and session storage
- Connection via `DATABASE_URL` environment variable
- Session table created automatically by connect-pg-simple

### Third-Party Services (Planned)
- **Google Cloud Vision API**: Mentioned in requirements for automatic clothing classification (not yet implemented)

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `@tanstack/react-query`: Server state management
- `shadcn/ui` components via Radix UI primitives
- `express-session` + `connect-pg-simple`: Session management
- `bcryptjs`: Password hashing

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Secret key for session encryption (falls back to default in development)