# Delaware Golf Carts Application

## Overview

This is a modern web application for Delaware Golf Carts, a dealer specializing in electric golf carts from brands like DENAGO® and EVOLUTION®. The application is built using a full-stack TypeScript approach with React frontend and Express backend, featuring a comprehensive inventory management system and customer contact functionality.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging for API routes

### Database Architecture
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Type-safe database schema with Zod validation
- **Development**: In-memory storage for rapid prototyping
- **Production**: PostgreSQL with Neon serverless database

## Key Components

### Data Models
- **Golf Carts**: Comprehensive vehicle information including specifications, pricing, and availability
- **Contact Submissions**: Customer inquiries and lead management
- **Schema Validation**: Zod schemas for runtime type safety

### API Endpoints
- `GET /api/golf-carts` - Retrieve golf carts with filtering (category, type, search)
- `GET /api/golf-carts/:id` - Get specific golf cart details
- `POST /api/contact` - Handle customer contact form submissions

### Frontend Pages
- **Home**: Landing page with hero section and featured inventory
- **Inventory**: Filterable catalog of available golf carts
- **Services**: Service offerings and maintenance information
- **About**: Company information and dealer details
- **Contact**: Customer inquiry form and contact information

### UI Components
- Custom header with navigation and mobile menu
- Footer with company information
- Responsive design with mobile-first approach
- Toast notifications for user feedback
- Tooltip system for enhanced UX

## Data Flow

1. **Client Request**: User interacts with React components
2. **Query Management**: TanStack Query handles API requests and caching
3. **API Processing**: Express routes process requests with validation
4. **Data Storage**: Storage layer (in-memory or PostgreSQL) manages data
5. **Response Delivery**: JSON responses sent back to client
6. **State Updates**: React Query updates component state automatically

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Query
- **UI Libraries**: Radix UI components, Shadcn/ui, Tailwind CSS
- **Backend**: Express.js, Drizzle ORM, Zod validation
- **Database**: PostgreSQL with Neon serverless adapter
- **Development**: Vite, TypeScript, ESBuild

### Third-Party Services
- **Database**: Neon PostgreSQL serverless database
- **Styling**: Tailwind CSS framework
- **Icons**: Radix UI icons
- **Validation**: Zod for runtime type checking

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite development server with HMR
- **API Proxy**: Vite proxies API requests to Express server
- **Database**: In-memory storage for rapid development
- **Build**: Concurrent frontend and backend development

### Production Build
- **Frontend**: Vite builds optimized React application
- **Backend**: ESBuild bundles Express server
- **Database**: PostgreSQL connection via environment variables
- **Deployment**: Single-server deployment with static file serving

### Environment Configuration
- **Development**: Local development with hot reload
- **Production**: Optimized builds with database connection
- **Database URL**: Configurable via environment variables

## Changelog

- July 07, 2025. Initial setup
- July 07, 2025. Complete website rebuild with 33 vehicles, beach theme, and GitHub deployment preparation
- July 07, 2025. Prepared for https://delawaregolfcarts.com custom domain deployment with GitHub repository setup
- July 07, 2025. Updated about page image with professional TIGON golf cart beach sunset photo
- July 07, 2025. Created comprehensive GitHub export package and integration guides
- July 08, 2025. Fixed 2X4 and 4X4 badge colors from gray to blue throughout the application
- July 08, 2025. Updated vehicle detail page to show type badges with proper blue styling
- July 08, 2025. Changed range icon from gas/electric conditional to green battery icon for all vehicles
- July 08, 2025. Fixed about page image display issue by properly importing beach image using @assets alias
- July 08, 2025. Fixed inventory page filtering system - DENAGO, EVOLUTION, 2X4, and 4X4 filters now work correctly
- July 08, 2025. Enhanced inventory page with proper API query parameters and visual feedback for active filters
- July 10, 2025. Added favicon to all pages using Delaware Golf Carts logo with enhanced SEO meta tags
- July 10, 2025. Created comprehensive XML sitemap with all pages and vehicle images for search engine optimization
- July 10, 2025. Added robots.txt file to guide search engine crawling and indexing
- January 11, 2025. Enhanced SEO with comprehensive meta tags for all pages (inventory, contact, about) including social media integration
- January 11, 2025. Created Google Search Console compliant sitemap with all 37 pages and individual vehicle URLs
- January 11, 2025. Implemented email functionality using Nodemailer for contact form submissions to sales@tigongolfcarts.com
- January 11, 2025. Added social media meta tags for Facebook and Pinterest integration across all pages

## User Preferences

Preferred communication style: Simple, everyday language.