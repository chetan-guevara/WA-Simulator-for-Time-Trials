import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Minimal API routes
  app.get(api.status.get.path, async (req, res) => {
    const status = await storage.getStatus();
    res.json(status);
  });

  // Time trial routes
  app.post("/api/trials/start", async (req, res) => {
    try {
      const { visitorId } = req.body;
      if (!visitorId) {
        return res.status(400).json({ error: "visitorId is required" });
      }
      const trial = await storage.startTrial(visitorId);
      res.json(trial);
    } catch (error) {
      console.error("Failed to start trial:", error);
      res.status(500).json({ error: "Failed to start trial" });
    }
  });

  app.post("/api/trials/stop", async (req, res) => {
    try {
      const { trialId, durationSeconds } = req.body;
      if (!trialId || durationSeconds === undefined) {
        return res.status(400).json({ error: "trialId and durationSeconds are required" });
      }
      const trial = await storage.stopTrial(trialId, durationSeconds);
      res.json(trial);
    } catch (error) {
      console.error("Failed to stop trial:", error);
      res.status(500).json({ error: "Failed to stop trial" });
    }
  });

  app.get("/api/trials", async (req, res) => {
    try {
      // Only return trials with 30+ seconds duration
      const trials = await storage.getTrials(30);
      res.json(trials);
    } catch (error) {
      console.error("Failed to get trials:", error);
      res.status(500).json({ error: "Failed to get trials" });
    }
  });

  return httpServer;
}
