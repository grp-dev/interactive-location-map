import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertLocationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all locations
  app.get("/api/locations", async (_req, res) => {
    try {
      const locations = await storage.getLocations();
      res.json(locations);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve locations" });
    }
  });

  // Add locations from CSV
  app.post("/api/locations", async (req, res) => {
    try {
      const locationsSchema = z.array(insertLocationSchema);
      const validatedLocations = locationsSchema.parse(req.body);
      
      const addedLocations = await storage.addLocations(validatedLocations);
      
      // Calculate all unique tags
      const allTags = new Set<string>();
      addedLocations.forEach(loc => {
        loc.tags.forEach(tag => allTags.add(tag));
      });
      
      res.json({
        locations: addedLocations,
        allTags: Array.from(allTags).sort(),
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid location data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to add locations" });
      }
    }
  });

  // Clear all locations
  app.delete("/api/locations", async (_req, res) => {
    try {
      await storage.clearLocations();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to clear locations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
