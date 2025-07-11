import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
}

export default function SEOHead({
  title = "Delaware Golf Carts - Premium Golf Cart Dealership",
  description = "Delaware's premier golf cart dealership offering DENAGO and EVOLUTION electric golf carts, sales, service, and parts in Dover, Delaware.",
  keywords = "golf cart, Delaware, DENAGO, EVOLUTION, electric vehicle, golf cart sales, golf cart service, Dover Delaware",
  ogTitle,
  ogDescription,
  ogImage = "https://delawaregolfcarts.com/images/DelawareGolfCarts_1751893002085.png",
  ogUrl = "https://delawaregolfcarts.com"
}: SEOHeadProps) {
  
  useEffect(() => {
    // Update document title
    document.title = title;
    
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

    // Update favicon links
    const updateFavicon = () => {
      const faviconUrl = '/attached_assets/DelawareGolfCarts_1751893002085.png';
      
      // Remove existing favicon links
      const existingFavicons = document.querySelectorAll('link[rel*="icon"]');
      existingFavicons.forEach(link => link.remove());
      
      // Add new favicon links
      const faviconLinks = [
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

    // Standard meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', 'Delaware Golf Carts');
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1');
    updateMetaTag('theme-color', '#FDD835');
    updateMetaTag('msapplication-TileColor', '#FDD835');
    
    // Open Graph tags
    updateMetaTag('og:title', ogTitle || title, true);
    updateMetaTag('og:description', ogDescription || description, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:url', ogUrl, true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:site_name', 'Delaware Golf Carts', true);
    updateMetaTag('og:locale', 'en_US', true);
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', ogTitle || title);
    updateMetaTag('twitter:description', ogDescription || description);
    updateMetaTag('twitter:image', ogImage);
    
    // Social media links
    updateMetaTag('facebook:page', 'https://www.facebook.com/delawaregolfcarts/');
    updateMetaTag('pinterest:profile', 'https://www.pinterest.com/delawaregolfcarts/');
    
    // Business information
    updateMetaTag('business:contact_data:locality', 'Dover');
    updateMetaTag('business:contact_data:region', 'Delaware');
    updateMetaTag('business:contact_data:country_name', 'United States');
    updateMetaTag('business:contact_data:phone_number', '1-844-844-6658');
    updateMetaTag('business:contact_data:email', 'sales@tigongolfcarts.com');
    
    // Update favicon
    updateFavicon();
    
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogUrl]);

  return null; // This component doesn't render anything visible
}