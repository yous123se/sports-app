import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.newsletter.subscribe.path, async (req, res) => {
    try {
      const input = api.newsletter.subscribe.input.parse(req.body);
      
      // Check if already subscribed (optional, but good practice)
      // For this MVP, we'll just try to insert and handle uniqueness constraint if needed
      // or just insert. Since email is unique in schema, DB will throw if duplicate.
      
      try {
        await storage.createSubscriber(input);
        res.status(201).json({ success: true, message: "Successfully subscribed to newsletter" });
      } catch (dbError: any) {
        // Handle unique constraint violation for email
        if (dbError.code === '23505') { 
          return res.status(201).json({ success: true, message: "Already subscribed" });
        }
        throw dbError;
      }

    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
