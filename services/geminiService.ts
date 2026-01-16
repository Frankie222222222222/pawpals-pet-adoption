
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  if (!process.env.API_KEY) {
    throw new Error("API key is required");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generatePetAdvice = async (petName: string, breed: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide 3 quick expert tips for caring for a ${breed} named ${petName} in an adoption context. Keep it encouraging and bulleted.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Advice generation failed", error);
    return "Ensure plenty of love, a consistent routine, and regular vet checkups!";
  }
};

export const startLiveChat = async (petName: string, callbacks: any) => {
    const ai = getAI();
    return ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks,
        config: {
            systemInstruction: `You are a helpful adoption counselor at San Francisco Animal Center. You are discussing ${petName}, a wonderful pet looking for a home. Answer questions warmly and encourage adoption.`,
        }
    });
};
