import { GoogleGenAI, Type } from "@google/genai";
import { FormData } from '../types';

// In a real app, use process.env.API_KEY
// We assume the environment variable is available as per instructions
const apiKey = process.env.API_KEY || '';

export const generateReportSummary = async (formData: FormData): Promise<{ summary: string, sentiment: string }> => {
  if (!apiKey) {
    console.warn("No API Key found. Returning mock data.");
    return { summary: "AI Analysis Unavailable (No Key)", sentiment: "Neutral" };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Analyze the following ISP Visit Report and Customer Survey.
      
      Context:
      - Branch: ${formData.branchId}
      - Internal Status: ${formData.internalStatus}
      - Internal Notes: ${formData.internalNotes}
      - Customer Rating: ${formData.rating}/5
      - Customer Feedback: ${formData.customerFeedback}
      
      Task:
      1. Determine the overall sentiment (Positive, Neutral, Negative).
      2. Write a concise executive summary (max 3 sentences) for the branch manager highlighting key actions needed or praise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");
    
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error generating AI summary:", error);
    return {
      summary: "Could not generate analysis at this time.",
      sentiment: "Unknown"
    };
  }
};
