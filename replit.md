# B&B Civico 250 - Bed & Breakfast Website

## Overview

This is a comprehensive bed and breakfast website for "Civico 250" located in Pescara, Italy. The application is built as a modern full-stack web application with a React frontend and Express backend, featuring room management, booking quotes, breakfast gallery, reviews, and comprehensive admin capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation
- **Styling**: Custom CSS variables system with light/dark theme support

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based auth with bcrypt password hashing
- **File Uploads**: Multer for handling breakfast image uploads
- **Email Service**: SendGrid for quote notifications
- **Process Management**: PM2 for production deployment

### Database Design
- **ORM**: Drizzle with schema-first approach
- **Schema Location**: `shared/schema.ts` for type sharing
- **Tables**: users, rooms, pricing, quotes, breakfast_images, reviews, site_settings, super_admin_settings, site_visits
- **Relationships**: One-to-many between rooms and pricing, with proper foreign key constraints

## Key Components

### Room Management System
- Dynamic room creation with slug-based routing
- Image gallery with lightbox functionality
- Amenities and guest capacity tracking
- Booking integration with external platforms (Booking.com, Airbnb)
- Seasonal pricing with range support (e.g., "70-85€")

### Quote/Booking System
- Multi-step quote form with validation
- Email notifications to both admin and customers
- Additional services selection (shuttle, crib, etc.)
- Quote status tracking and management

### Content Management
- Breakfast image gallery with admin upload capabilities
- Customer review system with approval workflow
- Site settings for business hours, contact info, and services
- Banner management system for different device types

### Admin Panel
- Two-tier admin system (regular admin + super admin)
- Room management with pricing updates
- Quote management and status tracking
- Review moderation system
- Site configuration and offline mode

### Super Admin Features
- Site-wide offline mode toggle
- Banner management for different positions
- Analytics tracking code integration
- Advanced site configuration

## Data Flow

1. **User Interaction**: Visitors browse rooms, view pricing, and submit quote requests
2. **Form Processing**: Quote data is validated client-side and server-side
3. **Database Storage**: All quote requests are stored with timestamps and status
4. **Email Notifications**: Automatic emails sent to admin and confirmation to customer
5. **Admin Management**: Admins can view, manage, and respond to quotes through the admin panel

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity
- **@sendgrid/mail**: Email service integration
- **@radix-ui/react-***: Headless UI components
- **@tanstack/react-query**: Server state management
- **drizzle-orm**: Type-safe database interactions
- **multer**: File upload handling
- **bcrypt**: Password hashing
- **wouter**: Client-side routing

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast bundling for production
- **vite**: Frontend build tool and dev server
- **@types/***: TypeScript definitions

### External Services
- **SendGrid**: Email delivery service
- **Neon Database**: PostgreSQL hosting (can be replaced with any PostgreSQL provider)
- **Hetzner VPS**: Deployment target (configurable)

## Deployment Strategy

### Production Build Process
1. **Frontend Build**: Vite compiles React app to static assets
2. **Backend Build**: esbuild bundles server code with external dependencies
3. **Database Migrations**: Drizzle handles schema updates
4. **Process Management**: PM2 manages Node.js processes

### Environment Configuration
- **DATABASE_URL**: PostgreSQL connection string
- **SENDGRID_API_KEY**: Email service authentication
- **NODE_ENV**: Environment indicator
- **PORT**: Server port (defaults to 3001)

### File Structure
```
├── client/          # React frontend
├── server/          # Express backend
├── shared/          # Shared types and schemas
├── attached_assets/ # Static images and assets
├── uploads/         # User-uploaded files
└── dist/           # Production build output
```

The application follows a monorepo structure with clear separation between frontend, backend, and shared code. The shared schema ensures type safety across the entire application stack.

### Database Strategy
Currently configured for PostgreSQL with Drizzle ORM. The schema is designed to be easily portable to other SQL databases if needed. Migration files are generated in the `migrations/` directory for version control and deployment consistency.

### Security Considerations
- Password hashing with bcrypt
- Session-based authentication
- Input validation with Zod schemas
- File upload restrictions (image types only, 5MB limit)
- Super admin access with hardcoded key protection
- CORS and security headers configured