import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema } from "@shared/schema";
import { z } from "zod";
import { sendContactEmailSimple } from "./email-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact inquiry endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      
      // Send email notification
      const emailResult = await sendContactEmailSimple(validatedData);
      
      res.json({ 
        success: true, 
        inquiry,
        emailSent: emailResult.success,
        emailMethod: emailResult.method || 'console-log',
        message: emailResult.message || 'Inquiry received successfully'
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid form data", details: error.errors });
      } else {
        console.error('Contact form error:', error);
        res.status(500).json({ error: "Failed to submit inquiry" });
      }
    }
  });

  // Get featured golf carts
  app.get("/api/golf-carts/featured", async (req, res) => {
    try {
      const carts = await storage.getFeaturedGolfCarts();
      res.json(carts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured carts" });
    }
  });

  // Get all golf carts
  app.get("/api/golf-carts", async (req, res) => {
    try {
      const category = req.query.category as string;
      const carts = category 
        ? await storage.getGolfCartsByCategory(category)
        : await storage.getAllGolfCarts();
      res.json(carts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch golf carts" });
    }
  });

  // Get specific golf cart by ID (legacy support)
  app.get("/api/golf-carts/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const cart = await storage.getGolfCart(id);
      if (cart) {
        res.json(cart);
      } else {
        res.status(404).json({ error: "Golf cart not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch golf cart" });
    }
  });

  // Get specific golf cart by slug (name-based URL)
  app.get("/api/golf-carts/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const cart = await storage.getGolfCartBySlug(slug);
      if (cart) {
        res.json(cart);
      } else {
        res.status(404).json({ error: "Golf cart not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch golf cart" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
