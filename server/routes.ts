import type { Express } from "express";
import { createServer, type Server } from "http";
import { caseInputSchema } from "@shared/schema";
import { generateNarrative } from "./narrative-engine";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/generate", (req, res) => {
    try {
      const parseResult = caseInputSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid input", 
          details: parseResult.error.flatten() 
        });
      }

      const result = generateNarrative(parseResult.data);
      return res.json(result);
    } catch (err: any) {
      console.error("Narrative generation error:", err);
      return res.status(500).json({ error: "Failed to generate narrative" });
    }
  });

  return httpServer;
}
