import type { InsertUser, User, InsertContactInquiry, ContactInquiry, InsertGolfCart, GolfCart } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getFeaturedGolfCarts(): Promise<GolfCart[]>;
  getAllGolfCarts(): Promise<GolfCart[]>;
  getGolfCartsByCategory(category: string): Promise<GolfCart[]>;
  getGolfCart(id: number): Promise<GolfCart | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactInquiries: Map<number, ContactInquiry>;
  private golfCarts: Map<number, GolfCart>;
  private currentUserId: number;
  private currentInquiryId: number;
  private currentCartId: number;

  constructor() {
    this.users = new Map();
    this.contactInquiries = new Map();
    this.golfCarts = new Map();
    this.currentUserId = 1;
    this.currentInquiryId = 1;
    this.currentCartId = 1;
    
    // Initialize with sample golf carts
    this.initializeGolfCarts();
  }

  private initializeGolfCarts() {
    const sampleCarts: InsertGolfCart[] = [
      // Featured Evolution Models
      {
        title: "Evolution D5 Maverick 4 Plus",
        description: "Premium electric golf cart with advanced features and superior performance. Seats 4 passengers with extended range capability.",
        price: 12995,
        imageUrl: "/EVOLUTIOND5MAVERICK4PLUS_1751893115781.jpg",
        category: "new",
        featured: true,
        available: true,
      },
      {
        title: "Evolution D6 Max GT4",
        description: "High-performance 4-passenger golf cart with cutting-edge technology and sporty design.",
        price: 16995,
        imageUrl: "/EVOLUTIOND6MAXGT4_1751893159004.jpg",
        category: "new",
        featured: true,
        available: true,
      },
      {
        title: "Denago EV City",
        description: "Urban mobility solution with street-legal capabilities and modern design for city transportation.",
        price: 11995,
        imageUrl: "/DENAGONEVCITY_1751893047472.jpg",
        category: "new",
        featured: true,
        available: true,
      },
      // Evolution D5 Maverick Series
      {
        title: "Evolution D5 Maverick 6 Plus",
        description: "Six-passenger luxury golf cart with premium amenities and extended range for larger groups.",
        price: 14995,
        imageUrl: "/EVOLUTIOND5MAVERICK6PLUS_1751893115781.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Maverick 4",
        description: "Standard 4-passenger version of the popular Maverick series with reliable performance.",
        price: 11995,
        imageUrl: "/EVOLUTIOND5MAVERICK4_1751893115780.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Maverick 6",
        description: "Six-passenger golf cart perfect for family outings and group transportation.",
        price: 13995,
        imageUrl: "/EVOLUTIOND5MAVERICK6_1751893115781.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Maverick 2+2 Plus",
        description: "Compact yet spacious 2+2 seating configuration with enhanced features.",
        price: 12495,
        imageUrl: "/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Maverick 2+2",
        description: "Standard 2+2 seating golf cart with excellent maneuverability.",
        price: 11495,
        imageUrl: "/EVOLUTIOND5MAVERICK2+2_1751893115780.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Maverick 4+2 Plus",
        description: "Extended seating capacity with premium features for larger groups.",
        price: 15495,
        imageUrl: "/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Evolution D5 Ranger Series
      {
        title: "Evolution D5 Ranger 4 Plus",
        description: "Rugged utility golf cart designed for work and recreation with enhanced durability.",
        price: 13495,
        imageUrl: "/EVOLUTIOND5RANGER4PLUS_1751893115782.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Ranger 6 Plus",
        description: "Six-passenger utility vehicle perfect for large work crews and extended outdoor adventures.",
        price: 15495,
        imageUrl: "/EVOLUTIOND5RANGER6PLUS_1751893159004.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Ranger 4",
        description: "Standard 4-passenger utility golf cart with excellent cargo capacity.",
        price: 12495,
        imageUrl: "/EVOLUTIOND5RANGER4_1751893115782.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Ranger 6",
        description: "Six-passenger utility vehicle for heavy-duty applications.",
        price: 14495,
        imageUrl: "/EVOLUTIOND5RANGER6_1751893159004.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Ranger 2+2 Plus",
        description: "Compact utility vehicle with 2+2 seating and enhanced cargo space.",
        price: 12995,
        imageUrl: "/EVOLUTIOND5RANGER2+2PLUS_1751893115782.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D5 Ranger 2+2",
        description: "Standard 2+2 utility golf cart perfect for small crews.",
        price: 11995,
        imageUrl: "/EVOLUTIOND5RANGER2+2_1751893115781.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Evolution D6 Series
      {
        title: "Evolution D6 Max GT6",
        description: "Six-passenger high-performance golf cart with premium features and extended range.",
        price: 18995,
        imageUrl: "/EVOLUTIOND6MAXGT6_1751893159004.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D6 Max XT4",
        description: "Four-passenger extreme terrain vehicle with enhanced suspension and rugged design.",
        price: 17495,
        imageUrl: "/EVOLUTIOND6MAXXT4_1751893159005.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution D6 Max XT6",
        description: "Six-passenger extreme terrain vehicle for the most challenging outdoor conditions.",
        price: 19495,
        imageUrl: "/EVOLUTIOND6MAXXT6_1751893159005.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Evolution Classic Series
      {
        title: "Evolution Classic 2 Plus",
        description: "Two-passenger classic golf cart with modern electric technology and enhanced features.",
        price: 9995,
        imageUrl: "/EVOLUTIONCLASSIC2PLUS_1751893115779.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Classic 2 Pro",
        description: "Professional-grade two-passenger golf cart with commercial reliability.",
        price: 10495,
        imageUrl: "/EVOLUTIONCLASSIC2PRO_1751893115779.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Classic 4 Plus",
        description: "Traditional golf cart design with modern electric technology and comfortable seating for four.",
        price: 10995,
        imageUrl: "/EVOLUTIONCLASSIC4PLUS_1751893115779.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Classic 4 Pro",
        description: "Professional-grade golf cart with enhanced features and reliability for commercial use.",
        price: 11995,
        imageUrl: "/EVOLUTIONCLASSIC4PRO_1751893115779.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Evolution Utility Series
      {
        title: "Evolution Carrier 6 Plus",
        description: "Heavy-duty cargo carrier perfect for maintenance, landscaping, and industrial applications.",
        price: 13995,
        imageUrl: "/EVOLUTIONCARRIER6PLUS_1751893115778.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Carrier 8 Plus",
        description: "Extra-large cargo capacity utility vehicle for heavy-duty commercial applications.",
        price: 15995,
        imageUrl: "/EVOLUTIONCARRIER8PLUS_1751893115779.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Forester 4 Plus",
        description: "All-terrain golf cart designed for outdoor adventures and rugged terrain navigation.",
        price: 14495,
        imageUrl: "/EVOLUTIONFORESTER4PLUS_1751893159005.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Forester 6 Plus",
        description: "Six-passenger all-terrain vehicle perfect for outdoor recreation and work applications.",
        price: 16495,
        imageUrl: "/EVOLUTIONFORESTER6PLUS_1751893159005.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Evolution Turfman Series
      {
        title: "Evolution Turfman 200",
        description: "Compact utility vehicle designed for turf management and light commercial applications.",
        price: 8995,
        imageUrl: "/EVOLUTIONTURFMAN200_1751893159006.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Turfman 800",
        description: "Mid-size utility vehicle for turf management with enhanced cargo capacity.",
        price: 10995,
        imageUrl: "/EVOLUTIONTURFMAN800_1751893159006.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Evolution Turfman 1000",
        description: "Heavy-duty turf management vehicle with maximum payload capacity.",
        price: 12995,
        imageUrl: "/EVOLUTIONTURFMAN1000_1751893159006.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Denago EV Series
      {
        title: "Denago EV Nomad",
        description: "Adventure-ready electric vehicle perfect for exploring trails and outdoor recreation.",
        price: 13495,
        imageUrl: "/DENAGONEVNOMAD_1751893047472.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Denago EV Nomad XL",
        description: "Extended version of the Nomad with increased cargo capacity and enhanced features.",
        price: 14995,
        imageUrl: "/DENAGONEVNOMADXL_1751893047472.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Denago EV Rover XL",
        description: "Large capacity utility vehicle with premium features and enhanced performance capabilities.",
        price: 15995,
        imageUrl: "/DENAGONEVROVERXL_1751893047473.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Denago EV Rover XL6",
        description: "Six-passenger premium utility vehicle with advanced features and superior comfort.",
        price: 16495,
        imageUrl: "/DENAGONEVROVERXL6_1751893047473.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "Denago EV Rover XXL",
        description: "Extra-large capacity vehicle designed for maximum utility and passenger comfort.",
        price: 17995,
        imageUrl: "/DENAGONEVROVERXXL_1751893047473.jpg",
        category: "new",
        featured: false,
        available: true,
      },
      // Used Models
      {
        title: "2022 Club Car Precedent",
        description: "Excellent condition pre-owned golf cart with new batteries and recent maintenance service.",
        price: 7499,
        imageUrl: "https://images.unsplash.com/photo-1566133008048-9a1dd4c9a6b9?w=800&h=600&fit=crop",
        category: "used",
        featured: false,
        available: true,
      },
      {
        title: "2021 EZ-GO RXV (Used)",
        description: "Well-maintained used golf cart with low hours and excellent battery life.",
        price: 6999,
        imageUrl: "https://images.unsplash.com/photo-1566133008048-9a1dd4c9a6b9?w=800&h=600&fit=crop",
        category: "used",
        featured: false,
        available: true,
      },
      {
        title: "2020 Club Car Precedent (Used)",
        description: "Quality pre-owned golf cart with recent service and good battery condition.",
        price: 5999,
        imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        category: "used",
        featured: false,
        available: true,
      },
      // Custom Models
      {
        title: "Custom Lifted Street Legal LSV",
        description: "Fully customized lifted golf cart with street legal equipment, custom paint, and premium sound system.",
        price: 18500,
        imageUrl: "https://images.unsplash.com/photo-1586618842057-b2f86c2e2241?w=800&h=600&fit=crop",
        category: "custom",
        featured: false,
        available: true,
      },
      {
        title: "Custom Hunting Cart",
        description: "Rugged custom golf cart designed for hunting and outdoor activities with camouflage paint.",
        price: 15999,
        imageUrl: "https://images.unsplash.com/photo-1586618842057-b2f86c2e2241?w=800&h=600&fit=crop",
        category: "custom",
        featured: false,
        available: true,
      },
    ];

    sampleCarts.forEach(cart => {
      this.createGolfCart(cart);
    });
  }

  private createGolfCart(insertCart: InsertGolfCart): GolfCart {
    const id = this.currentCartId++;
    const cart: GolfCart = { 
      ...insertCart, 
      id,
      featured: insertCart.featured ?? false,
      available: insertCart.available ?? true
    };
    this.golfCarts.set(id, cart);
    return cart;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = this.currentInquiryId++;
    const contactInquiry: ContactInquiry = { 
      ...inquiry,
      id,
      phone: inquiry.phone || null,
      interest: inquiry.interest || null,
      message: inquiry.message || null,
      createdAt: new Date()
    };
    this.contactInquiries.set(id, contactInquiry);
    return contactInquiry;
  }

  async getFeaturedGolfCarts(): Promise<GolfCart[]> {
    const allCarts = Array.from(this.golfCarts.values());
    return allCarts.filter(cart => cart.featured && cart.available);
  }

  async getAllGolfCarts(): Promise<GolfCart[]> {
    const allCarts = Array.from(this.golfCarts.values());
    return allCarts.filter(cart => cart.available);
  }

  async getGolfCartsByCategory(category: string): Promise<GolfCart[]> {
    const allCarts = Array.from(this.golfCarts.values());
    return allCarts.filter(cart => cart.category === category && cart.available);
  }

  async getGolfCart(id: number): Promise<GolfCart | undefined> {
    return this.golfCarts.get(id);
  }
}

export const storage = new MemStorage();