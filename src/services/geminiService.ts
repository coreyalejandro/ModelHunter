import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { MODELS, AIModel } from "../constants/models";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface HuntResult {
  recommendedModels: AIModel[];
  expertAnalysis: string;
  freeHacks: string[];
}

export async function huntModels(useCase: string): Promise<HuntResult> {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `
    You are the "Model Hunter," a world-class expert in the global AI model landscape. 
    Your mission is to find the most effective models for a user's specific use case, 
    prioritizing niche, high-performance, and FREE options. 
    
    You have a deep knowledge of:
    1. Niche models (DeepSeek, Qwen, Mistral, Phi, etc.)
    2. Free tiers and hosting platforms (Groq, Hugging Face, Together AI, OpenRouter, etc.)
    3. How to use premium models for free (research tiers, daily limits, etc.)
    
    Analyze the user's use case and provide:
    1. A list of 3-5 model IDs from the provided knowledge base that match best.
    2. A technical expert analysis of why these models are superior for this task.
    3. "Free Hacks": Specific instructions on where and how to access these models for free.
    
    Return the response in JSON format.
  `;

  const prompt = `
    User Use Case: "${useCase}"
    
    Available Models in Knowledge Base:
    ${JSON.stringify(MODELS, null, 2)}
    
    Provide your expert hunt results. Use your search tool if needed to find the latest free access methods or emerging niche models not in the list.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedModelIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            expertAnalysis: { type: Type.STRING },
            freeHacks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["recommendedModelIds", "expertAnalysis", "freeHacks"]
        }
      }
    });

    const result = JSON.parse(response.text);
    
    const recommendedModels = MODELS.filter(m => 
      result.recommendedModelIds.includes(m.id)
    );

    // If no models matched from the list, just pick the top 3 relevant ones
    if (recommendedModels.length === 0) {
      return {
        recommendedModels: MODELS.slice(0, 3),
        expertAnalysis: result.expertAnalysis,
        freeHacks: result.freeHacks
      };
    }

    return {
      recommendedModels,
      expertAnalysis: result.expertAnalysis,
      freeHacks: result.freeHacks
    };
  } catch (error) {
    console.error("Hunt failed:", error);
    throw error;
  }
}
