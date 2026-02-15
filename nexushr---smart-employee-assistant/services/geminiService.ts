
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: any;

  constructor() {
    // Note: process.env.API_KEY is handled by the environment
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async sendMessage(history: { role: string; parts: { text: string }[] }[], message: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history,
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.1, // Keep it grounded to the knowledge base
          topP: 0.95,
          topK: 40,
        },
      });

      return response.text || "I'm sorry, I encountered an error processing that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to communicate with HR Brain. Please check your connection.");
    }
  }
}

export const geminiService = new GeminiService();
