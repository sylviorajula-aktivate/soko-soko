import { GoogleGenAI, Type, ThinkingLevel, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const geminiService = {
  // General Chat with Search/Maps Grounding
  async chat(message: string, history: any[] = []) {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are Market-Pulse Assistant, helping users in Bujumbura, Burundi save money on essentials. You have access to Google Search and Maps for real-time market prices and location info.",
        tools: [{ googleSearch: {} }, { googleMaps: {} }],
        toolConfig: { includeServerSideToolInvocations: true }
      }
    });

    // Note: sendMessage only accepts message string, history is handled by the chat instance
    // In a real app, we'd need to re-create the chat with history if not persistent
    const response = await chat.sendMessage({ message });
    return {
      text: response.text,
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  },

  // Complex Reasoning with High Thinking
  async analyze(prompt: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
      }
    });
    return response.text;
  },

  // Image Generation (Standard)
  async generateImage(prompt: string, aspectRatio: string = "1:1") {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-image-preview",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: { aspectRatio: aspectRatio as any }
      }
    });

    const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return imagePart?.inlineData?.data ? `data:image/png;base64,${imagePart.inlineData.data}` : null;
  },

  // Image Generation (High Quality)
  async generateHighQualityImage(prompt: string, size: "1K" | "2K" | "4K" = "1K") {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-image-preview",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: { imageSize: size }
      }
    });

    const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return imagePart?.inlineData?.data ? `data:image/png;base64,${imagePart.inlineData.data}` : null;
  },

  // Image Analysis
  async analyzeImage(base64Image: string, prompt: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
          { text: prompt }
        ]
      }
    });
    return response.text;
  }
};
