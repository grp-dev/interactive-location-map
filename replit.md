# Interactive Location Map - CSV Upload & Visualization Tool

## Overview

This is a web-based interactive map application that allows users to upload CSV files containing location data and visualize them on an interactive map with tag-based filtering capabilities. The application provides an intuitive interface for managing and exploring geographic data with custom categorization through tags.

**Primary Use Case**: Upload location datasets (restaurants, landmarks, stores, etc.) via CSV and visualize them on a map with interactive filtering by categories/tags.

**Tech Stack**: React + TypeScript frontend, Express backend, PostgreSQL database (via Drizzle ORM), Leaflet for maps, shadcn/ui component library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript in strict mode
- Vite as the build tool and development server
- Component-based architecture with functional components and hooks
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component Strategy**
- shadcn/ui component library (Radix UI primitives + Tailwind CSS)
- "New York" style variant configured in components.json
- Utility-first CSS approach with Tailwind CSS
- Custom design tokens defined in index.css with CSS variables for theming
- Support for light/dark mode through CSS variable switching

**State Management**
- TanStack Query (React Query) for server state management
- Local component state using React hooks (useState, useMemo)
- No global state management library - props drilling for shared state

**Map Integration**
- Leaflet library for interactive maps (@types/leaflet for TypeScript)
- react-leaflet for React bindings
- OpenStreetMap tile layer as the map provider
- Custom marker clustering and auto-fit bounds based on loaded locations

**CSV Processing**
- PapaParse library for client-side CSV parsing
- Validates latitude/longitude coordinates during parsing
- Supports flexible column naming (latitude/lat, longitude/lng/lon, etc.)
- Tag parsing from comma-separated values

### Backend Architecture

**Server Framework**
- Express.js for REST API
- TypeScript with ES modules
- Custom middleware for request logging and error handling
- Development mode uses Vite middleware for HMR

**API Design Pattern**
- RESTful endpoints under `/api` prefix
- Simple CRUD operations for locations
- JSON request/response format
- Zod schema validation for incoming data

**API Endpoints**
- `GET /api/locations` - Retrieve all locations
- `POST /api/locations` - Bulk add locations from CSV upload
- `DELETE /api/locations` - Clear all locations

**Storage Layer Abstraction**
- `IStorage` interface defines data operations contract
- `MemStorage` class implements in-memory storage (current implementation)
- Design allows easy swapping to database-backed storage
- Locations stored with generated UUIDs

**Data Validation**
- Zod schemas in shared directory for type-safe validation
- Schema shared between client and server for consistency
- Validates location structure: name, latitude, longitude, tags array, optional description

### Database & ORM

**Database Strategy**
- Drizzle ORM configured for PostgreSQL (see drizzle.config.ts)
- Schema defined in shared/schema.ts for client-server sharing
- DATABASE_URL environment variable required for connection
- Migration files output to ./migrations directory
- Currently using in-memory storage, but database infrastructure is ready

**Schema Design**
- Location entity with fields: id (UUID), name, latitude, longitude, tags (array), description (optional)
- Zod schemas serve dual purpose: runtime validation + TypeScript types
- Insert schemas exclude auto-generated fields (id)

### External Dependencies

**Third-Party Services**
- **OpenStreetMap**: Map tile provider (no API key required)
- **Google Fonts**: Inter font family for UI, JetBrains Mono for monospace/data display

**Key NPM Packages**
- **Frontend UI**: @radix-ui/* components (accordion, dialog, dropdown, etc.), class-variance-authority, clsx, tailwind-merge
- **Data Fetching**: @tanstack/react-query
- **Maps**: leaflet, react-leaflet, @types/leaflet
- **CSV Parsing**: papaparse, @types/papaparse
- **Forms**: react-hook-form, @hookform/resolvers
- **Database**: drizzle-orm, @neondatabase/serverless (Postgres driver)
- **Validation**: zod
- **Session Management**: connect-pg-simple (PostgreSQL session store)
- **Utilities**: date-fns, nanoid

**Development Tools**
- tsx for running TypeScript in development
- esbuild for production server builds
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner

### Build & Deployment

**Development Workflow**
- `npm run dev` - Runs server with Vite middleware in development mode
- Hot module replacement for frontend code
- Automatic TypeScript compilation

**Production Build**
- `npm run build` - Builds frontend with Vite, bundles server with esbuild
- Frontend assets output to dist/public
- Server bundle output to dist/index.js
- `npm start` - Runs production server from dist

**Configuration Files**
- TypeScript: Strict mode, ESNext modules, path aliases (@/, @shared/)
- Tailwind: Custom border radius, extended color system with CSS variables
- PostCSS: Tailwind + Autoprefixer

### Key Design Decisions

**Why In-Memory Storage Currently**
- Simplifies initial development and testing
- Easy to migrate to PostgreSQL when needed (IStorage interface provides abstraction)
- Database configuration already in place (Drizzle + Postgres)

**Why Client-Side CSV Parsing**
- Reduces server load for file processing
- Immediate feedback to users during upload
- Simplifies server API (accepts JSON instead of multipart form data)

**Why Leaflet Over Google Maps**
- Open-source and free
- No API keys or billing required
- Sufficient features for location marking and basic interactions

**Why shadcn/ui Components**
- Copy-paste components instead of package dependency
- Full customization control through source code
- Built on Radix UI primitives for accessibility
- Tailwind-based styling matches project approach

**Why Shared Schema Directory**
- Single source of truth for data structures
- Eliminates type mismatches between frontend and backend
- Enables runtime validation on both sides