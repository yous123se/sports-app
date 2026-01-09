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
      try {
        await storage.createSubscriber(input);
        res.status(201).json({ success: true, message: "Successfully subscribed to newsletter" });
      } catch (dbError: any) {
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

  app.get(api.programs.list.path, async (req, res) => {
    try {
      const programs = await storage.getPrograms();
      res.json(programs);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch programs" });
    }
  });

  // Seed data function
  async function seedPrograms() {
    const existing = await storage.getPrograms();
    if (existing.length === 0) {
      const initialPrograms = [
        {
          title: "Puissance Cardio Extrême",
          description: "Un entraînement intensif pour brûler les graisses et améliorer votre endurance cardiovasculaire.",
          category: "Cardio",
          duration: 45,
          difficulty: "Intermediate",
          price: "29.99",
          image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop"
        },
        {
          title: "Force & Volume",
          description: "Développez votre masse musculaire avec des techniques de musculation éprouvées.",
          category: "Strength",
          duration: 60,
          difficulty: "Advanced",
          price: "39.99",
          image: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=1000&auto=format&fit=crop"
        },
        {
          title: "Yoga Sérénité",
          description: "Améliorez votre souplesse et trouvez la paix intérieure avec nos sessions guidées.",
          category: "Yoga",
          duration: 50,
          difficulty: "Beginner",
          price: "19.99",
          image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
        },
        {
          title: "HIIT Brûle-Graisses",
          description: "Des intervalles de haute intensité pour des résultats rapides en un minimum de temps.",
          category: "Cardio",
          duration: 30,
          difficulty: "Intermediate",
          price: "24.99",
          image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop"
        }
      ];
      for (const p of initialPrograms) {
        await storage.createProgram(p);
      }
    }
  }

  seedPrograms().catch(console.error);

  return httpServer;
}
