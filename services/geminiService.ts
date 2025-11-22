import { GoogleGenAI } from "@google/genai";

// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTrend = async (queryText: string, category: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Context: Users are searching for "${queryText}" in the category "${category}".
      Task: Provide a brief, 2-sentence explanation of why this topic might be trending right now globally or in pop culture. 
      Keep it hypothetical but realistic based on common knowledge.
      Format: Plain text.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Failed to analyze trend due to network or API limitations.";
  }
};