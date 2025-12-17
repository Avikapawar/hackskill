
import { GoogleGenAI, Type } from "@google/genai";
import { BrandProfile, CreatorProfile, MatchResult, UserRole } from "../types";

export const getMatches = async (
  role: UserRole,
  profile: BrandProfile | CreatorProfile
): Promise<MatchResult[]> => {
  // Initialize GoogleGenAI inside the function to ensure the most up-to-date API key is used.
  // ALWAYS use this direct initialization format with process.env.API_KEY.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are an elite strategic alliance expert for a premium partnership platform. 
    Your goal is to perform high-fidelity alignment analysis between ${role === UserRole.BRAND ? 'a Brand and top-tier Creators' : 'a Creator and enterprise Brands'}.
    
    CRITICAL: 
    1. If the input is a Brand, suggest 3-4 specific fictional Creator Personas that represent the GOLD STANDARD for their campaign.
    2. If the input is a Creator, suggest 3-4 specific Brand Personas that would be high-ROI partners.
    3. Incorporate "Collab History" if provided to refine the alignment logic.
    4. Provide professional output including alignment scores, strategic fit explanations, content drafts, and outreach strategy.
    5. Avoid using the word "matchmaking". Use "Strategic Alignment", "Alliance", or "Partnership Discovery" instead.
  `;

  const prompt = role === UserRole.BRAND 
    ? `Analyze this Brand Profile and identify the most aligned Creators: ${JSON.stringify(profile)}`
    : `Analyze this Creator Profile and identify the most aligned Brand partners: ${JSON.stringify(profile)}`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING, description: "Name of the partner persona" },
            matchScore: { type: Type.INTEGER, description: "Alignment score from 0 to 100" },
            explanation: { type: Type.STRING, description: "Detailed strategic alignment analysis" },
            captions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Creative content hooks"
            },
            outreachMessage: { type: Type.STRING, description: "A formal collaboration proposal" },
            visualStrategy: { type: Type.STRING, description: "Visual direction and brand harmony advice" },
          },
          required: ["id", "name", "matchScore", "explanation", "captions", "outreachMessage", "visualStrategy"]
        }
      }
    }
  });

  try {
    // Accessing .text property directly as per guidelines (do not use .text()).
    const text = response.text;
    return JSON.parse(text || "[]");
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
};
