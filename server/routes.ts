import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Register /api endpoints above this fallback so the SPA never handles them.
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "API route not found" });
  });
  return createServer(app);
}
