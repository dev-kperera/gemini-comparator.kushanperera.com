
import { GoogleGenAI } from "@google/genai";
import type { FileData } from '../types';

export const generateContent = async (
  prompt: string,
  fileData: FileData,
  modelName: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const filePart = {
    inlineData: {
      data: fileData.base64Data,
      mimeType: fileData.mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts: [textPart, filePart] },
    });
    return response.text;
  } catch (error) {
    console.error(`Error with model ${modelName}:`, error);
    if (error instanceof Error) {
      throw new Error(`API call failed for ${modelName}: ${error.message}`);
    }
    throw new Error(`An unknown API error occurred for ${modelName}.`);
  }
};
