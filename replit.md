# NJ Golf Carts - Replit Development Guide

## Overview

This is a full-stack web application for NJ Golf Carts, a New Jersey-based golf cart dealership. The application provides a complete business website with inventory management, contact forms, and informational pages about services and financing. The website features a professional design with comprehensive SEO optimization, enhanced hero section, brand partnerships, and detailed golf cart inventory.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (January 2025)

### Enhanced Front Page Design
- **Enhanced Hero Section**: Added trust indicators (5-star rating, 15+ years experience, 500+ customers), special offers bar, and improved visual hierarchy
- **Announcement Banner**: Added dismissible promotional banner with special offers and call-to-action
- **Brand Partnerships**: Created comprehensive authorized dealer section showcasing major golf cart brands (Club Car, EZ-GO, Yamaha, Garia, Tomberlin, StarEV)
- **Professional Navigation**: Enhanced with company tagline, location indicator, and improved mobile responsiveness

### Expanded Inventory System
- **Realistic Golf Cart Data**: Added 12 detailed golf cart listings with authentic model names, specifications, and pricing
- **Category Distribution**: Featured inventory includes 6 new carts, 3 used carts, and 3 custom builds
- **Professional Descriptions**: Each cart includes detailed specifications, features, and competitive pricing

### SEO Optimization
- **Comprehensive Meta Tags**: Added detailed SEO meta tags, Open Graph properties, and Twitter card metadata
- **Local Business Schema**: Implemented structured data for local search optimization
- **XML Sitemap**: Created complete sitemap covering all major pages with proper priorities and update frequencies
- **Robots.txt**: Added search engine optimization file with proper crawling instructions
- **Enhanced Page Titles**: Updated all page titles with relevant keywords and location targeting

### Technical Improvements
- **TypeScript Fixes**: Resolved storage interface type compatibility issues
- **Component Architecture**: Added new reusable components (AnnouncementBanner, BrandsSection)
- **Enhanced Error Handling**: Improved data validation and error handling in storage layer

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with custom design system
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **API Style**: REST endpoints
- **Session Management**: Express sessions with PostgreSQL storage

## Key Components

### Database Schema
- **Users**: Basic user authentication table
- **Contact Inquiries**: Customer contact form submissions
- **Golf Carts**: Product inventory with categories (new, used, custom)

### API Endpoints
- `POST /api/contact` - Submit contact inquiries
- `GET /api/golf-carts/featured` - Get featured golf carts
- `GET /api/golf-carts` - Get all golf carts with optional category filtering
- `GET /api/golf-carts/:id` - Get specific golf cart details

### Pages
- **Home**: Hero section with featured inventory and services
- **Inventory**: Browse all golf carts with filtering
- **Services**: Service offerings and capabilities
- **Financing**: Financing options and calculator
- **About**: Company information and statistics
- **Contact**: Contact form and business information

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **Server Processing**: Express routes handle requests and interact with database
3. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
4. **Response**: JSON responses sent back to client
5. **UI Updates**: React components update based on server responses

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: TypeScript ORM for database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Headless UI components
- **react-hook-form**: Form state management
- **zod**: Runtime type validation
- **tailwindcss**: CSS framework

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Production bundling
- **Drizzle Kit**: Database migrations and schema management

## Deployment Strategy

### Build Process
1. **Frontend**: Vite builds React app to `dist/public`
2. **Backend**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle Kit handles schema migrations

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (required)
- `NODE_ENV`: Environment mode (development/production)

### Scripts
- `npm run dev`: Development server with hot reload
- `npm run build`: Production build
- `npm run start`: Production server
- `npm run db:push`: Push schema changes to database

The application uses a monorepo structure with shared TypeScript types and schemas between client and server, enabling type-safe communication across the full stack.