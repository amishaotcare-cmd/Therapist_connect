import type { Express } from "express";
import { createServer, type Server } from "http";
import articles from "../api/articles";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/articles", articles);
  // Register /api endpoints above this fallback so the SPA never handles them.
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "API route not found" });
  });
  return createServer(app);
}
