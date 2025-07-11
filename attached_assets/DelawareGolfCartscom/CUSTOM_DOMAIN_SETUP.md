# Custom Domain Setup for Delaware Golf Carts

## Step 1: Deploy Your Website

First, you need to deploy your Delaware Golf Carts website:

### Option A: Deploy on Replit (Recommended)
1. Click the **"Deploy"** button at the top of this Replit
2. Choose **"Autoscale"** deployment
3. Your site will get a .replit.app URL first
4. Then you can add your custom domain

### Option B: Deploy on Other Platforms
- **Vercel**: Connect your GitHub repository
- **Netlify**: Import from GitHub
- **Railway**: Deploy from GitHub
- **Render**: Connect GitHub repository

## Step 2: Get Your Custom Domain

### Purchase a Domain
Popular registrars for golf cart businesses:
- **GoDaddy**: godaddy.com
- **Namecheap**: namecheap.com  
- **Google Domains**: domains.google
- **Cloudflare**: cloudflare.com

### Recommended Domain Names
- `delawaregolfcarts.com` (if available)
- `tigongolfcarts.com` 
- `delawaregolfcartdealer.com`
- `beachgolfcarts.com`
- `dovergolfcarts.com`

## Step 3: Configure Custom Domain

### If Using Replit Deployments:
1. Go to your deployed app dashboard
2. Click **"Custom Domains"**
3. Add your domain (e.g., `delawaregolfcarts.com`)
4. Get the DNS records from Replit

### DNS Configuration
In your domain registrar's DNS settings, add these records:

**For Root Domain (delawaregolfcarts.com):**
```
Type: A
Name: @
Value: [IP address from Replit]
TTL: 300
```

**For WWW Subdomain:**
```
Type: CNAME
Name: www
Value: [your-app-name].replit.app
TTL: 300
```

**For Replit Deployments:**
```
Type: CNAME
Name: @
Value: your-deployment-url.replit.app
TTL: 300
```

## Step 4: SSL Certificate

Most platforms automatically provide SSL certificates:
- **Replit**: Automatic SSL with custom domains
- **Vercel**: Automatic SSL
- **Netlify**: Automatic SSL
- **Cloudflare**: Free SSL included

## Step 5: Test Your Custom Domain

After DNS propagation (24-48 hours):
1. Visit your custom domain
2. Check that it loads your Delaware Golf Carts website
3. Verify SSL certificate (https://)
4. Test all pages and functionality

## Alternative: Use Cloudflare (Recommended)

### Benefits:
- Free SSL certificates
- DDoS protection
- Global CDN
- Better performance
- Free plan available

### Setup:
1. Sign up at cloudflare.com
2. Add your domain
3. Update nameservers at your registrar
4. Set up page rules to redirect to your deployment

## Domain Recommendations for Delaware Golf Carts

### Primary Options:
- `delawaregolfcarts.com` - Perfect match for your business
- `tigongolfcarts.com` - Matches your dealership name
- `delawaregolfcartdealer.com` - SEO-friendly

### Secondary Options:
- `dovergolfcarts.com` - Local Dover focus
- `beachgolfcartsde.com` - Beach driving emphasis
- `evolutiongolfcarts.com` - Brand focus

## Cost Breakdown

### Domain Registration:
- **.com domains**: $10-15/year
- **.net domains**: $12-18/year
- **Premium domains**: $50-500/year

### Hosting/Deployment:
- **Replit Deployments**: $7-20/month
- **Vercel**: Free-$20/month
- **Netlify**: Free-$19/month

## SEO Benefits of Custom Domain

✅ **Professional appearance**
✅ **Better search engine rankings**
✅ **Brand recognition**
✅ **Customer trust**
✅ **Easy to remember**
✅ **Email addresses** (info@delawaregolfcarts.com)

## Timeline

- **Domain purchase**: Immediate
- **DNS propagation**: 24-48 hours
- **SSL certificate**: Automatic
- **Full setup**: 1-3 days

## Next Steps

1. Choose your domain name
2. Purchase from registrar
3. Deploy your website
4. Configure DNS settings
5. Test everything works

Your Delaware Golf Carts website will then be live at your custom domain without any .replit.app extension!

## Support

If you need help with any of these steps, most domain registrars and hosting platforms offer 24/7 support to guide you through the process.