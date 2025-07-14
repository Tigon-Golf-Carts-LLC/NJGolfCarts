import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Helper function to create URL-friendly slugs
export function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Mapping of vehicle titles to their dealership source URLs
export function getDealershipSourceUrl(title: string): string | null {
  const urlMap: Record<string, string> = {
    "Evolution Carrier 6 Plus": "https://tigongolfcarts.com/evolution/carrier/6-plus/",
    "Evolution Carrier 8 Plus": "https://tigongolfcarts.com/evolution/carrier/8-plus/",
    "Evolution Classic 2 Plus": "https://tigongolfcarts.com/evolution/classic/2-plus/",
    "Evolution Classic 2 Pro": "https://tigongolfcarts.com/evolution/classic/2-pro/",
    "Evolution Classic 4 Plus": "https://tigongolfcarts.com/evolution/classic/4-plus/",
    "Evolution Classic 4 Pro": "https://tigongolfcarts.com/evolution/classic/4-pro/",
    "Evolution D3 Standard": "https://tigongolfcarts.com/evolution/d3/standard/",
    "Evolution D3 Lifted": "https://tigongolfcarts.com/evolution/d3/lifted/",
    "Evolution D5 Maverick 2+2": "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2/",
    "Evolution D5 Maverick 2+2 Plus": "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2-plus/",
    "Evolution D5 Maverick 4": "https://tigongolfcarts.com/evolution/d5-maverick/4/",
    "Evolution D5 Maverick 4 Plus": "https://tigongolfcarts.com/evolution/d5-maverick/4-plus/",
    "Evolution D5 Maverick 4+2 Plus": "https://tigongolfcarts.com/evolution/d5-maverick/4-2-plus/",
    "Evolution D5 Maverick 6": "https://tigongolfcarts.com/evolution/d5-maverick/6/",
    "Evolution D5 Maverick 6 Plus": "https://tigongolfcarts.com/evolution/d5-maverick/6-plus/",
    "Evolution D5 Ranger 2+2": "https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2/",
    "Evolution D5 Ranger 2+2 Plus": "https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2-plus/",
    "Evolution D5 Ranger 4": "https://tigongolfcarts.com/evolution/d5-ranger/4/",
    "Evolution D5 Ranger 4 Plus": "https://tigongolfcarts.com/evolution/d5-ranger/4-plus/",
    "Evolution D5 Ranger 4+2 Plus": "https://tigongolfcarts.com/evolution/d5-ranger/4-2-plus/",
    "Evolution D5 Ranger 6": "https://tigongolfcarts.com/evolution/d5-ranger/6/",
    "Evolution D5 Ranger 6 Plus": "https://tigongolfcarts.com/evolution/d5-ranger/6-plus/",
    "Evolution D6 Max GT4": "https://tigongolfcarts.com/evolution/d6-max/gt4/",
    "Evolution D6 Max GT6": "https://tigongolfcarts.com/evolution/d6-max/gt6/",
    "Evolution D6 Max XT4": "https://tigongolfcarts.com/evolution/d6-max/xt4/",
    "Evolution D6 Max XT6": "https://tigongolfcarts.com/evolution/d6-max/xt6/",
    "Evolution Forester 4 Plus": "https://tigongolfcarts.com/evolution/forester/4-plus/",
    "Evolution Forester 6 Plus": "https://tigongolfcarts.com/evolution/forester/6-plus/",
    "Evolution Turfman 1000": "https://tigongolfcarts.com/evolution/turfman/1000/",
    "Evolution Turfman 200": "https://tigongolfcarts.com/evolution/turfman/200/",
    "Evolution Turfman 800": "https://tigongolfcarts.com/evolution/turfman/800/",
    "Denago EV City": "https://tigongolfcarts.com/denago-ev/city/",
    "Denago EV Nomad": "https://tigongolfcarts.com/denago-ev/nomad/",
    "Denago EV Nomad XL": "https://tigongolfcarts.com/denago-ev/nomad-xl/",
    "Denago EV Rover XL": "https://tigongolfcarts.com/denago-ev/rover-xl/",
    "Denago EV Rover XL6": "https://tigongolfcarts.com/denago-ev/rover-xl6/",
    "Denago EV Rover XXL": "https://tigongolfcarts.com/denago-ev/rover-xxl/",
  };

  return urlMap[title] || null;
}
