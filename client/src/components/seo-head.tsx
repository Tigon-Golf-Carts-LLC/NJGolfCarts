import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageWidth?: string;
  ogImageHeight?: string;
  ogUrl?: string;
  vehicleImage?: string;
  heroImage?: string;
  pageType?: 'home' | 'inventory' | 'services' | 'about' | 'contact' | 'financing' | 'rentals' | 'county' | 'vehicle' | 'policy' | 'terms' | 'not-found';
  location?: string;
  autoGenerateFromH1?: boolean;
  vehicleData?: any;
}

const generateBenefitDescription = (title: string, pageType?: string, location?: string, vehicleData?: any): string => {
  const baseTitle = title.replace(/\s*-.*$/, '').trim();
  
  const benefits: Record<string, string> = {
    home: "Get premium electric golf carts from New Jersey's most trusted dealership",
    inventory: "Browse our extensive selection of new electric golf carts with expert guidance",
    services: "Professional golf cart services including sales, repairs, and custom modifications",
    about: "Discover why we're New Jersey's leading golf cart dealership with 15+ years experience",
    contact: "Get in touch with New Jersey's premier golf cart experts for personalized service", 
    financing: "Secure affordable golf cart financing with 0% APR options and flexible terms",
    rentals: "Rent premium golf carts for your events and special occasions",
    county: `Premium golf cart sales and service serving ${location || 'your area'} with expert technicians`,
    vehicle: "View detailed specifications and pricing for this premium electric golf cart",
    policy: "Learn about our commitment to protecting your privacy and personal information",
    terms: "Review our terms of service for a transparent business relationship",
    'not-found': "The page you're looking for isn't here, but our golf cart experts are ready to help"
  };
  
  let benefit = benefits[pageType || 'home'] || `Experience the best in ${baseTitle.toLowerCase()}`;
  
  if (location && pageType === 'county') {
    benefit = benefit.replace('your area', location);
  }
  
  if (pageType === 'vehicle' && vehicleData) {
    benefit = `${vehicleData.title} starting at $${vehicleData.price?.toLocaleString() || 'competitive pricing'} - premium electric golf cart with authentic specifications and expert service`;
  }
  
  return `${benefit}. Call 1-844-844-6638.`;
};

const getOptimalImage = (heroImage?: string, vehicleImage?: string, ogImage?: string): string => {
  // Priority: hero image > vehicle image > provided og image > fallback logo
  return heroImage || vehicleImage || ogImage || '/nj-golf-carts-logo.png';
};

const getImageDimensions = (imagePath: string): { width: string; height: string } => {
  // Default dimensions for Open Graph (recommended 1200x630)
  const defaults = { width: '1200', height: '630' };
  
  // For known logo files, use more appropriate dimensions
  if (imagePath.includes('logo') || imagePath.includes('favicon')) {
    return { width: '400', height: '400' };
  }
  
  // For vehicle images, typically landscape
  if (imagePath.includes('EVOLUTION') || imagePath.includes('DENAGO') || imagePath.includes('D6-XT6')) {
    return { width: '800', height: '600' };
  }
  
  return defaults;
};

export default function SEOHead({
  title,
  description,
  keywords = "golf cart, New Jersey, DENAGO, EVOLUTION, electric vehicle, golf cart sales, golf cart service, Newark New Jersey",
  ogTitle,
  ogDescription,
  ogImage,
  ogImageWidth,
  ogImageHeight,
  ogUrl = "https://njgolfcarts.com",
  vehicleImage,
  heroImage,
  pageType = 'home',
  location,
  autoGenerateFromH1 = false,
  vehicleData
}: SEOHeadProps) {
  
  useEffect(() => {
    // Auto-generate title from H1 if requested and no title provided
    let finalTitle = title;
    if (autoGenerateFromH1 && !title) {
      const h1Element = document.querySelector('h1');
      if (h1Element?.textContent) {
        finalTitle = h1Element.textContent.trim();
      } else {
        // Fallback to generic title based on page type
        const pageTitles: Record<string, string> = {
          home: "New Jersey's Premier Golf Cart Dealerships",
          inventory: "Golf Cart Inventory",
          services: "Golf Cart Services",
          about: "About NJ Golf Carts",
          contact: "Contact NJ Golf Carts",
          financing: "Golf Cart Financing",
          rentals: "Golf Cart Rentals",
          county: `${location || 'County'} Golf Carts`,
          vehicle: "Golf Cart Details",
          policy: "Privacy Policy",
          terms: "Terms of Service",
          'not-found': "Page Not Found"
        };
        finalTitle = pageTitles[pageType] || "NJ Golf Carts";
      }
    }
    
    // Set defaults for title and description
    const resolvedTitle = finalTitle || "NJ Golf Carts - Premium Golf Cart Dealership";
    const resolvedDescription = description || generateBenefitDescription(resolvedTitle, pageType, location, vehicleData);
    
    // Update document title
    document.title = resolvedTitle;
    
    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property?: boolean) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Update favicon
    const updateFavicon = () => {
      const faviconUrl = '/favicon.png';
      
      // Remove existing favicon links
      const existingFavicons = document.querySelectorAll('link[rel*="icon"]');
      existingFavicons.forEach(link => link.remove());
      
      // Add new favicon links using the NJ Golf Carts logo
      const faviconLinks = [
        { rel: 'icon', type: 'image/png', href: faviconUrl },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: faviconUrl },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: faviconUrl },
        { rel: 'apple-touch-icon', sizes: '180x180', href: faviconUrl },
        { rel: 'shortcut icon', href: faviconUrl }
      ];
      
      faviconLinks.forEach(linkConfig => {
        const link = document.createElement('link');
        Object.entries(linkConfig).forEach(([key, value]) => {
          link.setAttribute(key, value);
        });
        document.head.appendChild(link);
      });
    };

    // Determine optimal image for social sharing
    const socialImage = getOptimalImage(heroImage, vehicleImage, ogImage);
    const imageDimensions = getImageDimensions(socialImage);
    const resolvedImageWidth = ogImageWidth || imageDimensions.width;
    const resolvedImageHeight = ogImageHeight || imageDimensions.height;

    // Standard meta tags
    updateMetaTag('description', resolvedDescription);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', 'NJ Golf Carts');
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1');
    updateMetaTag('theme-color', '#FDD835');
    updateMetaTag('msapplication-TileColor', '#FDD835');
    
    // Open Graph tags with enhanced image handling
    updateMetaTag('og:title', ogTitle || resolvedTitle, true);
    updateMetaTag('og:description', ogDescription || resolvedDescription, true);
    updateMetaTag('og:image', socialImage, true);
    updateMetaTag('og:image:width', resolvedImageWidth, true);
    updateMetaTag('og:image:height', resolvedImageHeight, true);
    updateMetaTag('og:image:alt', `${resolvedTitle} - NJ Golf Carts`, true);
    updateMetaTag('og:url', ogUrl, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:site_name', 'NJ Golf Carts', true);
    updateMetaTag('og:locale', 'en_US', true);
    
    // Twitter Card tags (enhanced)
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', ogTitle || resolvedTitle);
    updateMetaTag('twitter:description', ogDescription || resolvedDescription);
    updateMetaTag('twitter:image', socialImage);
    updateMetaTag('twitter:image:alt', `${resolvedTitle} - NJ Golf Carts`);
    
    // Business information (structured data)
    updateMetaTag('business:contact_data:locality', 'Newark');
    updateMetaTag('business:contact_data:region', 'New Jersey');
    updateMetaTag('business:contact_data:country_name', 'United States');
    updateMetaTag('business:contact_data:phone_number', '1-844-844-6638');
    updateMetaTag('business:contact_data:email', 'info@njgolfcarts.com');
    
    // Update favicon
    updateFavicon();
    
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogImageWidth, ogImageHeight, ogUrl, vehicleImage, heroImage, pageType, location, autoGenerateFromH1]);

  return null;
}