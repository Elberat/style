import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertClothingItemSchema, insertOutfitSchema } from "@shared/schema";
import bcrypt from "bcryptjs";

// Extend express session
declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

// Auth middleware
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = insertUserSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid input", details: parsed.error.errors });
      }

      const { email, password, gender } = parsed.data;
      
      const existing = await storage.getUserByEmail(email);
      if (existing) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({ email, password: hashedPassword, gender });
      
      req.session.userId = user.id;
      res.json({ id: user.id, email: user.email, gender: user.gender, favoriteColors: user.favoriteColors, defaultWeather: user.defaultWeather });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ error: "Email and password are required" });
      }
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;
      res.json({ id: user.id, email: user.email, gender: user.gender, favoriteColors: user.favoriteColors, defaultWeather: user.defaultWeather });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ id: user.id, email: user.email, gender: user.gender, favoriteColors: user.favoriteColors, defaultWeather: user.defaultWeather });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.patch("/api/auth/preferences", requireAuth, async (req, res) => {
    try {
      const { favoriteColors, defaultWeather } = req.body;
      const user = await storage.updateUserPreferences(req.session.userId!, favoriteColors, defaultWeather);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({ id: user.id, email: user.email, gender: user.gender, favoriteColors: user.favoriteColors, defaultWeather: user.defaultWeather });
    } catch (error) {
      console.error("Update preferences error:", error);
      res.status(500).json({ error: "Failed to update preferences" });
    }
  });

  // Clothing items routes
  app.get("/api/wardrobe", requireAuth, async (req, res) => {
    try {
      const items = await storage.getClothingItems(req.session.userId!);
      res.json(items);
    } catch (error) {
      console.error("Get wardrobe error:", error);
      res.status(500).json({ error: "Failed to get wardrobe" });
    }
  });

  app.post("/api/wardrobe", requireAuth, async (req, res) => {
    try {
      const parsed = insertClothingItemSchema.safeParse({
        ...req.body,
        userId: req.session.userId
      });
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid input", details: parsed.error.errors });
      }

      const item = await storage.createClothingItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      console.error("Create clothing item error:", error);
      res.status(500).json({ error: "Failed to create item" });
    }
  });

  app.delete("/api/wardrobe/:id", requireAuth, async (req, res) => {
    try {
      const item = await storage.getClothingItem(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      if (item.userId !== req.session.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      await storage.deleteClothingItem(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete clothing item error:", error);
      res.status(500).json({ error: "Failed to delete item" });
    }
  });

  // Outfit routes
  app.get("/api/outfits", requireAuth, async (req, res) => {
    try {
      const outfits = await storage.getOutfits(req.session.userId!);
      res.json(outfits);
    } catch (error) {
      console.error("Get outfits error:", error);
      res.status(500).json({ error: "Failed to get outfits" });
    }
  });

  app.get("/api/outfits/:id", requireAuth, async (req, res) => {
    try {
      const outfit = await storage.getOutfit(req.params.id);
      if (!outfit) {
        return res.status(404).json({ error: "Outfit not found" });
      }
      if (outfit.userId !== req.session.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }
      res.json(outfit);
    } catch (error) {
      console.error("Get outfit error:", error);
      res.status(500).json({ error: "Failed to get outfit" });
    }
  });

  app.post("/api/outfits", requireAuth, async (req, res) => {
    try {
      const parsed = insertOutfitSchema.safeParse({
        ...req.body,
        userId: req.session.userId
      });
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid input", details: parsed.error.errors });
      }

      // Verify ownership of both clothing items
      const top = await storage.getClothingItem(parsed.data.topId);
      const bottom = await storage.getClothingItem(parsed.data.bottomId);
      
      if (!top || top.userId !== req.session.userId) {
        return res.status(403).json({ error: "Top item not found or doesn't belong to you" });
      }
      if (!bottom || bottom.userId !== req.session.userId) {
        return res.status(403).json({ error: "Bottom item not found or doesn't belong to you" });
      }

      const outfit = await storage.createOutfit(parsed.data);
      const fullOutfit = await storage.getOutfit(outfit.id);
      res.status(201).json(fullOutfit);
    } catch (error) {
      console.error("Create outfit error:", error);
      res.status(500).json({ error: "Failed to create outfit" });
    }
  });

  app.patch("/api/outfits/:id/like", requireAuth, async (req, res) => {
    try {
      const existingOutfit = await storage.getOutfit(req.params.id);
      if (!existingOutfit) {
        return res.status(404).json({ error: "Outfit not found" });
      }
      if (existingOutfit.userId !== req.session.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const { liked } = req.body;
      const outfit = await storage.updateOutfitLiked(req.params.id, liked);
      const fullOutfit = await storage.getOutfit(outfit!.id);
      res.json(fullOutfit);
    } catch (error) {
      console.error("Update outfit liked error:", error);
      res.status(500).json({ error: "Failed to update outfit" });
    }
  });

  app.delete("/api/outfits/:id", requireAuth, async (req, res) => {
    try {
      const outfit = await storage.getOutfit(req.params.id);
      if (!outfit) {
        return res.status(404).json({ error: "Outfit not found" });
      }
      if (outfit.userId !== req.session.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      await storage.deleteOutfit(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete outfit error:", error);
      res.status(500).json({ error: "Failed to delete outfit" });
    }
  });

  return httpServer;
}
