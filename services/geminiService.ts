
import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";
import { RecommendationRequest, RecommendationResponse } from "../types";

/**
 * Creates a chat session for the Flavor Concierge.
 * Uses the Chat API to allow for follow-up questions and refined recommendations.
 */
export const startConciergeChat = (systemInstruction: string): Chat => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestion: { type: Type.STRING, description: "The name of the drink or food item." },
          reasoning: { type: Type.STRING, description: "A poetic explanation of why this fits the user's mood." },
          pairing: { type: Type.STRING, description: "A complementary pastry or side item." }
        },
        required: ["suggestion", "reasoning", "pairing"]
      }
    },
  });
};

export interface OriginStoryResponse {
  story: string;
  sources: { title: string; uri: string }[];
}

/**
 * Fetches an origin story with Google Search grounding.
 * Strictly follows the requirement to display URLs from groundingChunks.
 */
export const getOriginStory = async (region: string): Promise<OriginStoryResponse | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Tell me a compelling, brief story about the current coffee harvest and culture in ${region}. Focus on what makes it unique this season. Include specific details about local challenges or triumphs.`,
      config: {
        systemInstruction: "You are a world-class coffee sourcer. Your tone is adventurous and authentic. Use real-world facts. You must use Google Search to get current info. Be descriptive but concise.",
        tools: [{ googleSearch: {} }]
      }
    });

    const story = response.text || "No story found.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Extracting unique sources from grounding chunks
    const sourceMap = new Map<string, { title: string; uri: string }>();
    chunks.forEach((chunk: any) => {
      if (chunk.web && chunk.web.uri) {
        sourceMap.set(chunk.web.uri, {
          title: chunk.web.title || "Reference Source",
          uri: chunk.web.uri
        });
      }
    });

    return { 
      story, 
      sources: Array.from(sourceMap.values()) 
    };
  } catch (error) {
    console.error("Gemini Origin Story Error:", error);
    throw error;
  }
};
