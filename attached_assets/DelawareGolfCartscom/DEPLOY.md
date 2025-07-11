# How to Deploy Delaware Golf Carts to GitHub

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** button in the top right corner
3. Select **"New repository"**
4. Repository settings:
   - **Name**: `delaware-golf-carts`
   - **Description**: `Modern web application for Delaware Golf Carts featuring DENAGO & EVOLUTION inventory`
   - **Visibility**: Public (recommended) or Private
   - **Initialize**: Don't check any boxes (we have existing code)
5. Click **"Create repository"**

## Step 2: Push Code to GitHub

Open your terminal/command prompt in the project folder and run these commands:

```bash
# Initialize git repository (if not already done)
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Delaware Golf Carts website

- Complete full-stack React/Express application
- 33 vehicle inventory with DENAGO and EVOLUTION brands  
- 2X4/4X4 filtering system with XT4/XT6 as 4X4 models
- Custom beach driving imagery throughout
- Professional services: Maintenance ($99), Rentals ($245), Parts
- Google Maps integration for Dover showroom
- Brand-specific color coding (DENAGO orange, EVOLUTION green)
- Mobile responsive design with Tailwind CSS
- Contact forms and business information
- Delaware beach locations and service areas"

# Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/delaware-golf-carts.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Important**: Replace `YOUR_USERNAME` with your actual GitHub username!

## Step 3: Deploy to Replit (Alternative)

If you want to deploy directly on Replit:

1. Click the **"Deploy"** button at the top of this Replit
2. Choose **"Autoscale"** for production deployment
3. Configure domain settings if desired
4. Your app will be live at `your-repl-name.replit.app`

## Step 4: Environment Variables

If deploying elsewhere, make sure to set these environment variables:

```
NODE_ENV=production
DATABASE_URL=(if using PostgreSQL)
PORT=5000
```

## Repository Structure

```
delaware-golf-carts/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and data
│   │   └── assets/        # Images and static files
│   └── public/            # Public assets
├── server/                # Express backend
│   ├── index.ts          # Main server file
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data storage layer
│   └── vite.ts           # Vite integration
├── shared/               # Shared TypeScript types
├── attached_assets/      # Original asset files
├── README.md            # Project documentation
└── package.json         # Dependencies and scripts
```

## Key Features Deployed

✅ **33 Vehicle Inventory** - DENAGO and EVOLUTION golf carts  
✅ **Advanced Filtering** - 2X4/4X4 type and brand filtering  
✅ **Professional Services** - Maintenance, rentals, parts  
✅ **Beach Integration** - Custom Delaware beach imagery  
✅ **Contact System** - Forms and Google Maps integration  
✅ **Mobile Responsive** - Works on all devices  
✅ **SEO Optimized** - Search engine friendly  

## Support

- **Business**: Delaware Golf Carts, Dover, DE
- **Phone**: 1-844-844-6638  
- **Email**: info@delawaregolfcarts.com
- **Dealership**: https://tigongolfcarts.com/delaware/

---

*Your Delaware Golf Carts website is ready for production!*