# NJ Golf Carts - Replit Development Guide

## Overview

This is a full-stack web application for NJ Golf Carts, a New Jersey-based golf cart dealership. The application provides a complete business website with inventory management, contact forms, and informational pages about services and financing. The website features a professional design with comprehensive SEO optimization, enhanced hero section, brand partnerships, and detailed golf cart inventory.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (January 2025)

### Latest Updates - January 15, 2025
- **County-Specific Rental Pages System**: Created comprehensive county rental pages infrastructure
  - Built 21 individual county rental pages with URLs like `/rentals/atlantic-county-golf-cart-rentals`
  - Each page features county-specific SEO optimization and community listings
  - All pages include flexible daily, weekly, and monthly rental pricing plans
  - Added authentic golf cart rental services for 4-seater, 6-seater, and utility vehicles
  - Integrated phone booking system with 1-844-844-6638 for reservations
- **County Page Rental Integration**: Added Golf Cart Rental CTA buttons to all 21 county pages
  - Prominent rental buttons link directly to corresponding county rental pages
  - Added Calendar icons and consistent styling across all county pages
  - Enhanced user experience with direct navigation from county pages to rental services
- **Enhanced Sitemap Coverage**: Updated sitemap.xml to include all county rental pages
  - Added 21 new county rental pages to sitemap with proper SEO metadata
  - Increased total sitemap size to 1,037 lines with 156 image tags
  - High priority (0.8) assigned to all county rental pages for search optimization
  - Proper image sitemap integration for all rental pages
- **Complete Application Architecture**: Implemented full routing system for county rental pages
  - Added 21 county rental page imports to App.tsx
  - Created 42 total routes (21 county pages + 21 county rental pages)
  - Proper URL structure with `/rentals/county-name-golf-cart-rentals` format
  - All pages fully functional with navigation and footer integration

### Previous Updates - January 15, 2025 (Earlier)
- **County-Specific SEO Pages**: Created comprehensive county pages for all 21 New Jersey counties
  - Individual landing pages for each county with SEO-optimized titles and URLs
  - County-specific content targeting "[County Name] Golf Carts" search intent
  - Duplicate homepage structure with county-specific messaging and branding
  - Pages include: Atlantic, Bergen, Burlington, Camden, Cape May, Cumberland, Essex, Gloucester, Hudson, Hunterdon, Mercer, Middlesex, Monmouth, Morris, Ocean, Passaic, Salem, Somerset, Sussex, Union, Warren counties
  - All pages feature full inventory integration, contact forms, and service information
  - County pages are NOT included in main navigation menu but are accessible via footer links
- **Enhanced Footer Navigation**: Added comprehensive county links section
  - Organized 21 county links in responsive grid layout
  - Added to footer across all pages including vehicle detail pages
  - County links positioned prominently for SEO and user navigation
  - Updated footer description to reflect statewide service coverage
- **Vehicle Passenger Count Fixes**: Corrected passenger specifications across all vehicle types
  - Fixed Denago EV City and EV Nomad models to show 6 passengers (was 2-4)
  - Ensured all Evolution, Denago, and other models display accurate passenger counts
  - Comprehensive testing confirmed all vehicle specifications are now correct

### Previous Updates - January 14, 2025
- **Email Notifications**: Implemented contact form email system sending to support@tigongolfcarts.com
  - Added nodemailer integration with console logging for development
  - Production-ready with multiple SMTP provider options (Gmail, professional services)
  - All inquiries logged to server console with complete contact details
  - Includes EMAIL_SETUP.md guide for production email configuration
- **Updated Contact Form**: Changed interest dropdown options to brand-specific categories
  - New options: DENAGO, EVOLUTION, SWIFT EV, RENTALS, SERVICE
  - Replaced generic categories with brand-focused selections for better customer segmentation
- **Comprehensive XML Sitemap**: Created complete sitemap.xml including all pages, vehicle pages, and business locations
  - Included all 35+ vehicle models with SEO-friendly URLs and image tags
  - Added proper priority levels and change frequencies for optimal SEO
  - Integrated image sitemap tags for all vehicle photos with titles and captions
  - Added all 5 dealership locations with proper metadata
- **Golf Cart Rentals Page**: Added comprehensive rentals page with flexible pricing plans
  - Three cart types: 4-seater, 6-seater, and utility golf carts
  - Four rental periods: Daily, 3-day, weekly, and monthly with progressive savings
  - Authentic pricing structure with delivery fees and renewal terms
  - Phone CTA buttons throughout page linking to 1-844-844-6638 for bookings
  - Added to navigation menu and footer for easy access
  - SEO optimized with proper meta tags and descriptions
- **Updated Contact Information**: Changed all phone numbers site-wide to 1-844-844-6638
  - Updated navigation header, footer, contact page, vehicle detail pages, hero section, and announcement banner
  - Changed business hours to Mon-Fri 9AM-5PM, Sat 9AM-5PM, Sun Closed across all pages
  - Updated contact information consistently throughout the application
- **Dealership Source Links**: Added "View Dealership Source" CTA button to all vehicle pages
  - Links to authentic tigongolfcarts.com product pages for each vehicle
  - Comprehensive mapping of all 36 Evolution and Denago models to their source URLs
  - Opens in new tab for seamless user experience
- **SEO-Friendly URLs**: Changed vehicle page URLs from numeric IDs to vehicle names
  - Example: `/vehicle/1` → `/vehicle/evolution-d5-maverick-4-plus`
  - Added slug generation utility function for URL-friendly names
  - Updated all vehicle links throughout the application
- **Inventory Cleanup**: Removed all used and custom vehicle categories per user request
- **Evolution Classic 4 Pro Image Fix**: Corrected image path issue for proper display
- **Category Filtering**: Updated inventory page to only show "New Golf Carts" category
- **Content Updates**: Removed references to used and custom vehicles from homepage and inventory descriptions
- **Focused Inventory**: Now exclusively showcases new electric golf carts from Evolution and Denago brands

### Complete Website Redesign Based on Delaware Golf Carts Template
- **Homepage Structure**: Completely redesigned homepage to match Delaware Golf Carts layout with hero section, features, brands, inventory, about, and contact sections
- **Professional Navigation**: Updated navigation header with company logo, tagline, and prominent phone number matching the original template
- **Hero Section**: Created gradient hero section with New Jersey-specific content and compelling call-to-action buttons
- **Brand Partnerships**: Implemented authorized dealer section showcasing major golf cart brands (Club Car, EZ-GO, Yamaha, Garia, Tomberlin, StarEV)
- **Feature Cards**: Added four key feature cards highlighting Premium Quality, Expert Service, 0% Financing, and Eco-Friendly benefits

### Enhanced Inventory System
- **Authentic Golf Cart Data**: Added 35+ detailed golf cart listings with authentic model names, specifications, and pricing from Evolution and Denago
- **Featured Inventory Display**: Created professional inventory cards with pricing, descriptions, and category badges
- **New Carts Only**: Removed all used and custom categories, focusing exclusively on new electric golf carts
- **Professional Descriptions**: Each cart includes detailed specifications, features, and competitive pricing

### SEO Optimization
- **Comprehensive Meta Tags**: Added detailed SEO meta tags, Open Graph properties, and Twitter card metadata
- **Local Business Schema**: Implemented structured data for local search optimization targeting New Jersey market
- **XML Sitemap**: Created complete sitemap covering all major pages with proper priorities and update frequencies
- **Robots.txt**: Added search engine optimization file with proper crawling instructions
- **Enhanced Page Titles**: Updated all page titles with relevant keywords and New Jersey location targeting

### Comprehensive Vehicle System Implementation
- **Complete Evolution & Denago Fleet**: Added all 35+ vehicle models from original Delaware Golf Carts with authentic images and specifications
- **Vehicle Detail Pages**: Created comprehensive individual vehicle pages with specifications, performance data, and detailed information
- **Authentic Vehicle Images**: Copied all Evolution and Denago images from ZIP file to public folder for authentic presentation
- **Vehicle Categories**: Organized vehicles into D5 Maverick, D5 Ranger, D6 Max, Classic, Utility, and Denago EV series
- **Dynamic Routing**: Implemented `/vehicle/:id` routes for individual vehicle detail pages
- **Performance Specifications**: Added authentic specifications including top speed, range, charging time, dimensions, and capacity
- **Vehicle Linking**: Updated inventory and homepage to link to individual vehicle detail pages

### Technical Improvements
- **Select Component Fix**: Resolved SelectItem value prop error in inventory filtering
- **TypeScript Fixes**: Resolved storage interface type compatibility issues
- **Component Architecture**: Streamlined component structure following Delaware Golf Carts template
- **Enhanced Error Handling**: Improved data validation and error handling in storage layer
- **Query Optimization**: Updated featured inventory queries for better performance
- **API Enhancement**: Added individual vehicle retrieval endpoint for vehicle detail pages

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
- `GET /api/golf-carts/:id` - Get specific golf cart details (legacy support)
- `GET /api/golf-carts/slug/:slug` - Get specific golf cart by URL-friendly name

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