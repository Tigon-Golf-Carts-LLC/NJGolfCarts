import { pgTable, text, serial, integer, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const golfCarts = pgTable("golf_carts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(), // new, used, custom
  type: text("type").notNull(), // electric, gas
  passengers: integer("passengers").notNull(),
  topSpeed: integer("top_speed").notNull(),
  range: text("range"),
  chargingTime: text("charging_time"),
  motorType: text("motor_type"),
  length: text("length"),
  width: text("width"),
  height: text("height"),
  wheelbase: text("wheelbase"),
  payload: text("payload"),
  groundClearance: text("ground_clearance"),
  features: text("features").array(),
  description: text("description"),
  imageUrl: text("image_url"),
  dealershipUrl: text("dealership_url"),
  available: boolean("available").default(true),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  interest: text("interest"),
  message: text("message").notNull(),
  createdAt: text("created_at").default("now()"),
});

export const insertGolfCartSchema = createInsertSchema(golfCarts).omit({
  id: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export type GolfCart = typeof golfCarts.$inferSelect;
export type InsertGolfCart = z.infer<typeof insertGolfCartSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
