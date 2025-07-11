# Git Setup for Delaware Golf Carts - Tigon-Golf-Carts-LLC

## Step 1: Configure Git (Run these commands in terminal)

```bash
# Set your git username
git config --global user.name "Tigon-Golf-Carts-LLC"

# Set your git email (replace with your actual email)
git config --global user.email "info@delawaregolfcarts.com"

# Verify configuration
git config --list
```

## Step 2: Initialize and Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Delaware Golf Carts website complete

- Full-stack React/Express application
- 33 vehicle inventory (DENAGO & EVOLUTION brands)
- 2X4/4X4 filtering system (XT4/XT6 as 4X4)
- Custom beach driving imagery
- Professional services: Maintenance ($99), Rentals ($245), Parts
- Google Maps integration for Dover showroom
- Brand-specific colors (DENAGO orange, EVOLUTION green)
- Mobile responsive design
- Contact forms and business information
- Delaware beach locations and service areas"

# Add GitHub repository as remote
git remote add origin https://github.com/Tigon-Golf-Carts-LLC/delaware-golf-carts.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Create GitHub Repository First

**Before running the git commands above, create the repository on GitHub:**

1. Go to https://github.com/Tigon-Golf-Carts-LLC
2. Click "New" or "+" button
3. Repository name: `delaware-golf-carts`
4. Description: `Modern web application for Delaware Golf Carts featuring DENAGO & EVOLUTION inventory`
5. Make it Public
6. Don't initialize with README (we have our own)
7. Click "Create repository"

## Step 4: If You Get Authentication Errors

If you get authentication errors, you'll need to:

1. **Personal Access Token** (recommended):
   - Go to GitHub Settings → Developer settings → Personal access tokens
   - Generate new token with "repo" permissions
   - Use token as password when prompted

2. **Or use SSH** (alternative):
   ```bash
   # Generate SSH key
   ssh-keygen -t ed25519 -C "info@delawaregolfcarts.com"
   
   # Add to ssh-agent
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   
   # Copy public key to clipboard
   cat ~/.ssh/id_ed25519.pub
   
   # Add to GitHub: Settings → SSH and GPG keys → New SSH key
   
   # Use SSH remote instead
   git remote set-url origin git@github.com:Tigon-Golf-Carts-LLC/delaware-golf-carts.git
   ```

## Step 5: Verify Success

After pushing, your repository will be live at:
https://github.com/Tigon-Golf-Carts-LLC/delaware-golf-carts

## What's Included in Your Repository

✅ **Complete Website**: Full-stack React/Express application  
✅ **33 Vehicles**: DENAGO and EVOLUTION golf cart inventory  
✅ **Filtering System**: 2X4/4X4 type filtering (XT4/XT6 as 4X4)  
✅ **Beach Theme**: Custom Delaware beach driving imagery  
✅ **Professional Services**: Maintenance, rentals, parts with pricing  
✅ **Contact Integration**: Google Maps embed for Dover showroom  
✅ **Brand Colors**: DENAGO orange, EVOLUTION green styling  
✅ **Mobile Responsive**: Works on all devices  
✅ **SEO Optimized**: Search engine friendly  

## Need Help?

If you encounter any issues:
1. Copy the exact error message
2. Let me know what step you're on
3. I can provide specific troubleshooting steps

---

**Your Delaware Golf Carts website is ready for GitHub!**