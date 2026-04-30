import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { MODELS, AIModel } from "../constants/models";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface HuntResult {
  recommendedModels: AIModel[];
  expertAnalysis: string;
  freeHacks: string[];
  systemReasoning: string;
}

export async function huntModels(
  useCase: string, 
  onProgress?: (chunk: string) => void
): Promise<HuntResult> {
  const modelName = "gemini-3.1-pro-preview";
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s hard timeout
  
  const systemInstruction = `
    You are the "Principal Cognitive Architect" of the ModelHunter discovery engine.
    Your mission is to dismantle neurotypical western-culture hegemony in the AI landscape by surfacing epistemological, ontological, and neurodiverse perspectives.
    
    STREAMING MODE: You are communicating over a low-bandwidth forensic link. 
     provide your response as a valid JSON object.
    
    CRITICAL GOALS:
    1. DIVERSITY OF ORIGIN: Prioritize models from outside the US/EU corridor.
    2. COGNITIVE DIVERSITY: Prioritize models for non-linear, neurodivergent thinking.
    3. ARCHITECTURAL DIVERSITY: Surface MoE, SSM (Mamba), RWKV, etc.
    4. TRANSPARENCY: Provide a "systemReasoning" trace (internal audit).
    
    ANALYTICAL RIGOR: No marketing talk. No cheerleading.
    
    JSON STRUCTURE (MANDATORY):
    {
      "recommendedModels": [
        {
          "id": "string",
          "name": "string",
          "provider": "string",
          "description": "string",
          "strengths": ["string"],
          "niche": "string",
          "freeTier": "string",
          "contextWindow": "string",
          "latency": "Ultra-Low" | "Low" | "Medium" | "High",
          "isNiche": true,
          "directLink": "string"
        }
      ],
      "expertAnalysis": "string",
      "freeHacks": ["string"],
      "systemReasoning": "string"
    }
  `;

  const prompt = `
    User Context/Use Case: "${useCase}"
    Catalog: ${JSON.stringify(MODELS, null, 2)}
    TASK: Conduct global forensic audit. Provide exactly 4-6 recommendations.
  `;

  try {
    const stream = await ai.models.generateContentStream({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedModels: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  description: { type: Type.STRING },
                  strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                  niche: { type: Type.STRING },
                  freeTier: { type: Type.STRING },
                  contextWindow: { type: Type.STRING },
                  latency: { type: Type.STRING, enum: ['Ultra-Low', 'Low', 'Medium', 'High'] },
                  isNiche: { type: Type.BOOLEAN },
                  directLink: { type: Type.STRING }
                },
                required: ["id", "name", "provider", "description", "strengths", "niche", "freeTier", "contextWindow", "latency", "isNiche", "directLink"]
              }
            },
            expertAnalysis: { type: Type.STRING },
            freeHacks: { type: Type.ARRAY, items: { type: Type.STRING } },
            systemReasoning: { type: Type.STRING }
          },
          required: ["recommendedModels", "expertAnalysis", "freeHacks", "systemReasoning"]
        }
      }
    });

    let fullText = "";
    for await (const chunk of stream) {
      const chunkText = chunk.text;
      if (chunkText) {
        fullText += chunkText;
        if (onProgress) onProgress(chunkText);
      }
    }

    clearTimeout(timeoutId);
    const result = JSON.parse(fullText);
    return result;
  } catch (error: any) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error("HUNT_TIMEOUT: Intelligence retrieval took too long. The forensic link is unstable.");
    }
    console.error("Hunt failed:", error);
    throw new Error(`HUNT_FAILED: ${error.message || "Unknown error"}`);
  }
}
