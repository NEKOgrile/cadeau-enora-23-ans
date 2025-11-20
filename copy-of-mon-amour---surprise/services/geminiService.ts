import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  // Expecting process.env.API_KEY to be available in the environment
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateRomanticMessage = async (): Promise<string> => {
  try {
    const ai = getAiClient();
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      Tu es un poète romantique français. Écris un court poème ou un message d'amour doux et joyeux (maximum 3 phrases) pour l'anniversaire de ma copine. 
      Mentionne subtilement le voyage à venir, le plaisir de manger, et à quel point elle est spéciale.
      Le ton doit être élégant, amoureux et excitant. Ne mets pas de guillemets.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8,
        topK: 40,
        maxOutputTokens: 150,
      }
    });

    return response.text || "Je t'aime plus que tout au monde. Prépare-toi pour une aventure inoubliable.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "Mon amour, ce voyage sera aussi magnifique que toi. J'ai hâte de célébrer ce moment avec toi.";
  }
};