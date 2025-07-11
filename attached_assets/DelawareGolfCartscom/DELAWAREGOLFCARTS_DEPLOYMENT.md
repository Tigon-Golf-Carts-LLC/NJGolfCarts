# Deploy Delaware Golf Carts to https://delawaregolfcarts.com

## Quick Setup Guide

### Step 1: Push to GitHub Repository

**Create GitHub Repository:**
1. Go to https://github.com/Tigon-Golf-Carts-LLC
2. Click "New" repository
3. Name: `delaware-golf-carts`
4. Description: `Official Delaware Golf Carts website - DENAGO & EVOLUTION dealer`
5. Public repository
6. Click "Create repository"

**Import Your Code:**
Use GitHub's import feature:
1. Go to https://github.com/new/import
2. Repository clone URL: `https://replit.com/@tigongolfcarts1/workspace`
3. Repository name: `delaware-golf-carts`
4. Owner: `Tigon-Golf-Carts-LLC`
5. Click "Begin import"

### Step 2: Deploy to Vercel (Recommended for Custom Domain)

**Why Vercel:**
- Free custom domain setup
- Automatic SSL certificates
- Global CDN
- Perfect for React/Node.js apps
- Easy GitHub integration

**Deploy Steps:**
1. Go to https://vercel.com
2. Sign up with GitHub account
3. Click "New Project"
4. Import `Tigon-Golf-Carts-LLC/delaware-golf-carts`
5. Framework: Leave as detected (Vite)
6. Root Directory: `./`
7. Build Command: `npm run build`
8. Output Directory: `dist`
9. Click "Deploy"

### Step 3: Purchase delawaregolfcarts.com Domain

**Recommended Registrars:**
- **Namecheap**: $10.88/year (.com)
- **GoDaddy**: $12.99/year (.com)  
- **Google Domains**: $12/year (.com)
- **Cloudflare**: $9.15/year (.com)

**Purchase Process:**
1. Go to your chosen registrar
2. Search for "delawaregolfcarts.com"
3. Add to cart and purchase
4. Complete registration with business info:
   - **Business**: Delaware Golf Carts
   - **Address**: 5158 N Dupont Hwy, Dover, DE 19901
   - **Phone**: 1-844-844-6638
   - **Email**: info@delawaregolfcarts.com

### Step 4: Connect Custom Domain

**In Vercel Dashboard:**
1. Go to your deployed project
2. Click "Settings" → "Domains"
3. Add domain: `delawaregolfcarts.com`
4. Add domain: `www.delawaregolfcarts.com`
5. Vercel will provide DNS records

**In Your Domain Registrar:**
Add these DNS records:

```
Type: A
Name: @
Value: 76.76.19.61
TTL: 300

Type: CNAME  
Name: www
Value: cname.vercel-dns.com
TTL: 300
```

### Step 5: Configure SSL & Final Setup

**Automatic SSL:**
- Vercel automatically provisions SSL certificates
- Your site will be live at https://delawaregolfcarts.com
- All traffic automatically redirects to HTTPS

**Email Setup (Optional):**
Set up professional email addresses:
- info@delawaregolfcarts.com
- sales@delawaregolfcarts.com
- service@delawaregolfcarts.com

## Alternative: Deploy on Replit

**Replit Deployments:**
1. Click "Deploy" button in this Replit
2. Choose "Autoscale"
3. Once deployed, add custom domain in settings
4. Configure DNS as provided by Replit

## Project Structure for Deployment

Your Delaware Golf Carts website includes:

```
delaware-golf-carts/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── pages/         # All pages (Home, Inventory, etc.)
│   │   ├── lib/           # Utilities and data
│   │   └── assets/        # Images and static files
│   └── public/            # Public assets
├── server/                # Express backend
│   ├── index.ts          # Main server
│   ├── routes.ts         # API routes
│   └── storage.ts        # Data storage
├── shared/               # Shared types
├── README.md            # Project documentation
└── package.json         # Dependencies
```

## Website Features Ready for Production

✅ **33 Vehicle Inventory** - Complete DENAGO & EVOLUTION catalog
✅ **Advanced Filtering** - 2X4/4X4 type and brand filtering
✅ **Beach Integration** - Custom Delaware beach imagery
✅ **Professional Services** - Maintenance ($99), Rentals ($245), Parts
✅ **Google Maps** - Dover showroom location
✅ **Contact System** - Customer inquiry forms
✅ **Mobile Responsive** - Works on all devices
✅ **SEO Optimized** - Search engine friendly
✅ **Brand Colors** - DENAGO orange, EVOLUTION green

## Timeline

- **GitHub push**: 5 minutes
- **Vercel deployment**: 2 minutes  
- **Domain purchase**: 5 minutes
- **DNS propagation**: 24-48 hours
- **SSL certificate**: Automatic
- **Total setup**: 1-3 days

## Support Contacts

**Technical Support:**
- Vercel: support@vercel.com
- Domain registrar support
- GitHub support

**Business Information:**
- Delaware Golf Carts
- 5158 N Dupont Hwy, Dover, DE 19901
- 1-844-844-6638
- info@delawaregolfcarts.com

## Final Result

Your professional Delaware Golf Carts website will be live at:
**https://delawaregolfcarts.com**

With all features working:
- Vehicle inventory and filtering
- Beach driving imagery
- Professional services
- Contact forms and maps
- Mobile responsive design
- Professional SSL certificate

---

*Your Delaware Golf Carts website is ready for https://delawaregolfcarts.com deployment!*