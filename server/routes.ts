import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      res.status(201).json({
        message: "Contact message received successfully",
        contact,
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        res.status(400).json({
          message: "Validation error",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          message: "Failed to process contact message",
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
