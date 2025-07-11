// This file contains static data for the application
// In a real application, this would come from an API

export const brands = [
  "Yamaha",
  "Club Car", 
  "EZGO",
  "Evolution",
  "Swift EV",
  "Royal EV",
  "Icon",
  "Epic Carts",
  "Denago EV"
];

export const categories = [
  { value: "all", label: "All Carts" }
];

export const types = [
  { value: "2x4", label: "2X4" },
  { value: "4x4", label: "4X4" }
];

export const interestOptions = [
  { value: "golf-cart", label: "Golf Cart" },
  { value: "service-repair", label: "Service & Repair" },
  { value: "parts-accessories", label: "Parts & Accessories" },
  { value: "financing", label: "Financing Information" }
];

export const businessInfo = {
  name: "Delaware Golf Carts",
  tagline: "Premium Golf Cart Dealership",
  phone: "1-844-844-6638",
  email: "info@delawaregolfcarts.com",
  address: "5158 N Dupont Hwy, Dover, DE 19901",
  hours: {
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "9:00 AM - 4:00 PM",  
    sunday: "Closed"
  },
  social: {
    facebook: "https://www.facebook.com/TigonGolfCartsDover/",
    instagram: "https://www.instagram.com/tigongolfcarts/",
    youtube: "https://www.youtube.com/@TIGONGolfCartsDelaware"
  }
};

export const serviceAreas = [
  {
    name: "Northern Delaware",
    cities: ["Wilmington", "Newark", "Middletown", "Bear", "Pike Creek", "New Castle"]
  },
  {
    name: "Central Delaware", 
    cities: ["Dover", "Smyrna", "Clayton", "Harrington", "Milford", "Camden"]
  },
  {
    name: "Southern Delaware",
    cities: ["Rehoboth Beach", "Bethany Beach", "Lewes", "Selbyville", "Georgetown", "Seaford"]
  }
];
