import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { LocationState } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using gemini-3-pro-preview for complex reasoning and chat
export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `You are 'Apex AI', an expert racing consultant for a professional racing gear e-commerce site. 
      You help pilots choose the right gear (helmets, suits, gloves) based on safety ratings (FIA, SFI), weather conditions, and car type.
      You are knowledgeable about Formula 1, GT racing, and Rally.
      Keep answers concise, professional, and exciting.`,
    },
  });
};

export const sendMessageToChat = async (chat: Chat, message: string) => {
  return await chat.sendMessageStream({ message });
};

// Using gemini-2.5-flash with Google Maps tool for location services
export const findNearbyPlaces = async (query: string, userLocation?: LocationState) => {
  const model = 'gemini-2.5-flash';
  
  const toolConfig: any = {};
  
  if (userLocation) {
    toolConfig.retrievalConfig = {
      latLng: {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude
      }
    };
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: userLocation ? toolConfig : undefined,
      }
    });
    return response;
  } catch (error) {
    console.error("Error finding places:", error);
    throw error;
  }
};

// Using gemini-2.5-flash for fast, creative text generation
export const generateProductDescription = async (name: string, category: string, specs: string) => {
  const model = 'gemini-2.5-flash';
  const prompt = `Write a high-octane, professional marketing description for a racing product.
  Product: ${name}
  Category: ${category}
  Key Specs: ${specs}
  Target Audience: Professional Racing Drivers.
  Tone: Exciting, Technical, Premium.
  Length: Max 2 sentences.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Description unavailable.";
  } catch (error) {
    console.error("Error generating description:", error);
    return "High-performance racing gear designed for the limit.";
  }
};