import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { z } from "zod";
import { sendContactEmail, logContactSubmission } from "./emailService";

export async function registerRoutes(app: Express): Promise<Server> {
  // Golf Cart routes
  app.get("/api/golf-carts", async (req, res) => {
    try {
      const { category, type, search } = req.query;
      
      let carts;
      if (search) {
        carts = await storage.searchGolfCarts(search as string);
      } else if (category) {
        // Handle brand filtering for denago and evolution
        if (category === "denago") {
          carts = await storage.getGolfCartsByBrand("DENAGO");
        } else if (category === "evolution") {
          carts = await storage.getGolfCartsByBrand("EVOLUTION");
        } else {
          carts = await storage.getGolfCartsByCategory(category as string);
        }
      } else if (type && type !== "all") {
        // Map 2x4 and 4x4 to 2X4 and 4X4 for filtering
        const mappedType = type === "2x4" ? "2X4" : type === "4x4" ? "4X4" : type;
        carts = await storage.getGolfCartsByType(mappedType as string);
      } else {
        carts = await storage.getGolfCarts();
      }
      
      res.json(carts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch golf carts" });
    }
  });

  app.get("/api/golf-carts/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const cart = await storage.getGolfCartById(id);
      
      if (!cart) {
        return res.status(404).json({ message: "Golf cart not found" });
      }
      
      res.json(cart);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch golf cart" });
    }
  });

  app.get("/api/golf-carts/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const cart = await storage.getGolfCartBySlug(slug);
      
      if (!cart) {
        return res.status(404).json({ message: "Golf cart not found" });
      }
      
      res.json(cart);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch golf cart" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      
      // Save to storage
      const submission = await storage.createContactSubmission(validatedData);
      
      // Log the submission for immediate visibility
      logContactSubmission(validatedData);
      
      // Try to send email
      try {
        const emailSent = await sendContactEmail(validatedData);
        if (emailSent) {
          console.log(`✅ Email notification sent to sales@tigongolfcarts.com for submission #${submission.id}`);
        } else {
          console.log(`⚠️  Email failed to send for submission #${submission.id}, but form data saved`);
        }
      } catch (emailError) {
        console.error(`❌ Email service error for submission #${submission.id}:`, emailError);
      }
      
      res.json({ 
        message: "Contact submission received successfully", 
        id: submission.id,
        status: "Your message has been received and our sales team will contact you soon!"
      });
    } catch (error) {
      console.error("Contact form submission error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid form data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to submit contact form" });
    }
  });

  // Admin endpoint to view contact submissions (for testing)
  app.get("/api/admin/contacts", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ message: "Failed to fetch contact submissions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
