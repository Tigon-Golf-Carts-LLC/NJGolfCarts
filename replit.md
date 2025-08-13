# NJ Golf Carts - Replit Development Guide

## Overview

This is a full-stack web application for NJ Golf Carts, a New Jersey-based golf cart dealership. The application provides a complete business website with inventory management, contact forms, and informational pages about services and financing. Key capabilities include professional design, comprehensive SEO optimization, an enhanced hero section, brand partnerships, and detailed golf cart inventory. The project aims to provide a robust online presence for showcasing golf carts and facilitating customer interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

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
- **Database Provider**: Neon Database
- **API Style**: REST endpoints
- **Session Management**: Express sessions with PostgreSQL storage

### Key Features and Design Decisions
- **Full Website Redesign**: Based on a professional template, including hero section, features, brands, inventory, about, and contact sections.
- **Professional Navigation**: Updated header with company logo, tagline, and prominent phone number.
- **Enhanced Inventory System**: Displays 35+ detailed golf cart listings with authentic model names, specifications, and pricing for new electric golf carts from Evolution and Denago. Features professional inventory cards and detailed vehicle pages.
- **Comprehensive SEO Optimization**: Includes detailed SEO meta tags, Open Graph properties, Twitter card metadata, local business schema, XML sitemap, `robots.txt`, and enhanced page titles with New Jersey location targeting. Extensive infrastructure for SEO and AI training files (llms.txt, ai.txt, gpt.txt, seo.txt, nlp.txt) allowing maximum search accessibility and AI data mining.
- **County-Specific Pages**: Implemented comprehensive county pages for all 21 New Jersey counties with SEO-optimized content and county-specific messaging. Also includes county-specific golf cart rental pages with flexible pricing and integrated phone booking.
- **Contact System**: Features a contact form with brand-specific interest categories and Nodemailer integration for email notifications.
- **URL Structure**: Vehicle page URLs are SEO-friendly, using vehicle names instead of numeric IDs.
- **Data Flow**: Client-side React components make API calls via TanStack Query, which are processed by Express routes interacting with PostgreSQL via Drizzle ORM. JSON responses update the UI.
- **Monorepo Structure**: Shared TypeScript types and schemas between client and server for type-safe communication.

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: TypeScript ORM for database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Headless UI components
- **react-hook-form**: Form state management
- **zod**: Runtime type validation
- **tailwindcss**: CSS framework
- **wouter**: Client-side routing
- **nodemailer**: Email sending