import { users, contactInquiries, golfCarts, type User, type InsertUser, type ContactInquiry, type InsertContactInquiry, type GolfCart, type InsertGolfCart } from "@shared/schema";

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
      // Featured New Carts
      {
        title: "2024 Club Car Onward 4 Passenger",
        description: "Premium electric golf cart with advanced battery technology, LED lighting, and premium seating for 4.",
        price: 12999,
        imageUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop",
        category: "new",
        featured: true,
        available: true,
      },
      {
        title: "2024 EZ-GO RXV Elite",
        description: "High-performance electric golf cart with advanced suspension and premium comfort features.",
        price: 11499,
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
        category: "new",
        featured: true,
        available: true,
      },
      {
        title: "2024 Yamaha Drive2 QuieTech",
        description: "Ultra-quiet electric golf cart with Yamaha's signature reliability and smooth operation.",
        price: 10999,
        imageUrl: "https://images.unsplash.com/photo-1566133008048-9a1dd4c9a6b9?w=800&h=600&fit=crop",
        category: "new",
        featured: true,
        available: true,
      },
      // Featured Custom Carts
      {
        title: "Custom Lifted Street Legal LSV",
        description: "Fully customized lifted golf cart with street legal equipment, custom paint, and premium sound system.",
        price: 18500,
        imageUrl: "https://images.unsplash.com/photo-1586618842057-b2f86c2e2241?w=800&h=600&fit=crop",
        category: "custom",
        featured: true,
        available: true,
      },
      {
        title: "Luxury 6-Passenger Custom Cart",
        description: "Premium 6-passenger golf cart with custom seating, entertainment system, and LED lighting package.",
        price: 22999,
        imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        category: "custom",
        featured: true,
        available: true,
      },
      // Featured Used Carts
      {
        title: "2022 Club Car Precedent",
        description: "Excellent condition pre-owned golf cart with new batteries and recent maintenance service.",
        price: 7499,
        imageUrl: "https://images.unsplash.com/photo-1566133008048-9a1dd4c9a6b9?w=800&h=600&fit=crop",
        category: "used",
        featured: true,
        available: true,
      },
      // Additional Inventory
      {
        title: "2024 EZ-GO Freedom TXT",
        description: "Reliable electric golf cart perfect for golf courses and residential communities.",
        price: 9999,
        imageUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop",
        category: "new",
        featured: false,
        available: true,
      },
      {
        title: "2023 Yamaha Drive2 PTV",
        description: "Versatile personal transport vehicle with cargo capability and comfortable seating.",
        price: 10499,
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
        category: "new",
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
        title: "Custom Hunting Cart",
        description: "Rugged custom golf cart designed for hunting and outdoor activities with camouflage paint.",
        price: 15999,
        imageUrl: "https://images.unsplash.com/photo-1586618842057-b2f86c2e2241?w=800&h=600&fit=crop",
        category: "custom",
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
      {
        title: "2024 Tomberlin E-Merge E2 SS",
        description: "Street-legal LSV with automotive-style features and highway-capable performance.",
        price: 16999,
        imageUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop",
        category: "new",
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
      createdAt: new Date(),
      phone: inquiry.phone ?? null,
      interest: inquiry.interest ?? null,
      message: inquiry.message ?? null
    };
    this.contactInquiries.set(id, contactInquiry);
    return contactInquiry;
  }

  async getFeaturedGolfCarts(): Promise<GolfCart[]> {
    return Array.from(this.golfCarts.values()).filter(cart => cart.featured && cart.available);
  }

  async getAllGolfCarts(): Promise<GolfCart[]> {
    return Array.from(this.golfCarts.values()).filter(cart => cart.available);
  }

  async getGolfCartsByCategory(category: string): Promise<GolfCart[]> {
    return Array.from(this.golfCarts.values()).filter(
      cart => cart.category === category && cart.available
    );
  }

  async getGolfCart(id: number): Promise<GolfCart | undefined> {
    return this.golfCarts.get(id);
  }
}

export const storage = new MemStorage();
