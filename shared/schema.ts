import { pgTable, text, serial, timestamp, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const programs = pgTable("programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'Cardio', 'Strength', 'Yoga', etc.
  duration: integer("duration").notNull(), // in minutes
  difficulty: text("difficulty").notNull(), // 'Beginner', 'Intermediate', 'Advanced'
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  image: text("image"), // URL to image
});

export const insertSubscriberSchema = createInsertSchema(newsletterSubscribers).pick({
  email: true,
});

export const insertProgramSchema = createInsertSchema(programs).omit({ id: true });

export type Subscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;

export type Program = typeof programs.$inferSelect;
export type InsertProgram = z.infer<typeof insertProgramSchema>;
