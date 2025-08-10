import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all tips
  app.get("/api/tips", async (req, res) => {
    try {
      const tips = await storage.getTips();
      res.json(tips);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tips" });
    }
  });

  // Get tips by category
  app.get("/api/tips/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const tips = await storage.getTipsByCategory(category);
      res.json(tips);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tips by category" });
    }
  });

  // Get user progress (using session or default user)
  app.get("/api/progress", async (req, res) => {
    try {
      // For simplicity, using a default user ID
      const userId = "default-user";
      let progress = await storage.getUserProgress(userId);
      
      if (!progress) {
        progress = await storage.updateUserProgress(userId, {
          tipsRead: 0,
          streak: 0,
          implemented: 0
        });
      }
      
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  // Update user progress
  app.patch("/api/progress", async (req, res) => {
    try {
      const updateSchema = z.object({
        tipsRead: z.number().optional(),
        streak: z.number().optional(),
        implemented: z.number().optional()
      });
      
      const data = updateSchema.parse(req.body);
      const userId = "default-user";
      
      const progress = await storage.updateUserProgress(userId, data);
      res.json(progress);
    } catch (error) {
      res.status(400).json({ message: "Invalid progress data" });
    }
  });

  // Get favorites
  app.get("/api/favorites", async (req, res) => {
    try {
      const userId = "default-user";
      const favorites = await storage.getFavorites(userId);
      res.json(favorites);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  // Add favorite
  app.post("/api/favorites", async (req, res) => {
    try {
      const favoriteSchema = z.object({
        tipId: z.string()
      });
      
      const { tipId } = favoriteSchema.parse(req.body);
      const userId = "default-user";
      
      const favorite = await storage.addFavorite({ userId, tipId });
      res.json(favorite);
    } catch (error) {
      res.status(400).json({ message: "Invalid favorite data" });
    }
  });

  // Remove favorite
  app.delete("/api/favorites/:tipId", async (req, res) => {
    try {
      const { tipId } = req.params;
      const userId = "default-user";
      
      await storage.removeFavorite(userId, tipId);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove favorite" });
    }
  });

  // Get achievements
  app.get("/api/achievements", async (req, res) => {
    try {
      const userId = "default-user";
      const achievements = await storage.getAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch achievements" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
