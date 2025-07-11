# Delaware Golf Carts Website

This is a complete recreation of the Delaware Golf Carts website using the original assets and vehicle data from delawaregolfcarts.com. The website features:

- **Complete Real Inventory**: All DENAGO and EVOLUTION models with authentic data from original HTML files
- **Original Images**: All vehicle photos from the original website assets
- **Individual Vehicle Pages**: Detailed specifications pages for each model
- **Advanced Filtering**: Search by brand, model, passengers, category, and type
- **Modern Responsive Design**: Mobile-first approach with authentic yellow/blue branding
- **Working Contact System**: Functional contact form with backend API integration

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Visit http://localhost:5000 to view the website

## Real Vehicle Inventory

### DENAGO Models
- **EV CITY** - Street-legal urban mobility vehicle ($14,999)
- **EV NOMAD** - Adventure-ready off-road vehicle ($16,999)  
- **EV NOMAD XL** - Extended adventure vehicle with 6 passengers ($18,999)
- **EV ROVER XL** - Premium luxury electric vehicle ($19,999)
- **EV ROVER XL6** - Top-tier luxury with maximum seating ($21,999)
- **EV ROVER XXL** - Ultimate luxury with 8-passenger capacity ($23,999)

### EVOLUTION Models
- **TURFMAN 200** - Compact utility cart ($8,999)
- **TURFMAN 800** - Mid-size utility cart ($10,999)
- **TURFMAN 1000** - Heavy-duty utility cart ($12,999)

## Features

- **Authentic Data**: Vehicle specifications extracted from original HTML files
- **Real Images**: Original vehicle photos from Delaware Golf Carts assets
- **Individual Pages**: Detailed vehicle pages with specifications and features
- **Advanced Search**: Filter by brand, category, type, passengers, and price
- **Responsive Design**: Mobile-optimized with authentic branding colors
- **Contact Integration**: Working contact form with email functionality

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL with Drizzle ORM (in-memory for development)
- **Build Tool**: Vite
- **Routing**: Wouter for client-side routing

## Project Structure

- `client/` - React frontend application
  - `src/assets/images/` - Original vehicle images from Delaware Golf Carts
  - `src/pages/vehicle-detail.tsx` - Individual vehicle specification pages
  - `src/components/` - Reusable UI components
- `server/` - Express backend API with real vehicle data
- `shared/` - Shared TypeScript schemas and types
- Configuration files for Tailwind, TypeScript, and Vite

## Authentic Data Sources

This website uses real data extracted from:
- 37 original HTML vehicle pages from Delaware Golf Carts
- 36 original vehicle images from the dealer's assets
- Authentic specifications, pricing, and feature lists
- Real business information and contact details

## Contact Information

Delaware Golf Carts
5158 N Dupont Hwy, Dover, DE 19901
Phone: 1-844-844-6638
Email: info@delawaregolfcarts.com

Visit our showroom or browse our complete inventory online!