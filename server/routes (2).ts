import type { Express } from "express";
import { createServer, type Server } from "http";
import { chatStorage } from "./replit_integrations/chat/storage";
import OpenAI from "openai";
import { messages } from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      // Ensure a conversation exists (using ID 1 for this simple single-page app)
      let conversation = await chatStorage.getConversation(1);
      if (!conversation) {
        conversation = await chatStorage.createConversation("General Chat");
      }

      // Save user message
      await chatStorage.createMessage(1, "user", message);

      // Call OpenAI
      const completion = await openai.chat.completions.create({
        model: "gpt-5.1", // Using the latest model as per blueprint
        messages: [{ role: "user", content: message }],
        max_completion_tokens: 500,
      });

      const aiContent = completion.choices[0].message.content || "I couldn't generate a response.";

      // Save assistant message
      await chatStorage.createMessage(1, "assistant", aiContent);

      res.json({
        message: aiContent,
        role: "assistant",
        createdAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  app.get("/api/chat", async (req, res) => {
    try {
      // Check if conversation exists first
      const conversation = await chatStorage.getConversation(1);
      if (!conversation) {
        return res.json([]);
      }
      
      const history = await chatStorage.getMessagesByConversation(1);
      res.json(history);
    } catch (error) {
      console.error("History error:", error);
      res.status(500).json({ message: "Failed to fetch history" });
    }
  });

  return httpServer;
}
