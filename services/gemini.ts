import { GoogleGenAI, Type, Modality } from "@google/genai";
import { PhotoStyle } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Parses raw menu text into structured dish data using Gemini 2.5 Flash.
 */
export const parseMenuText = async (text: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Extract a list of dishes from the following menu text. For each dish, provide the name and a short visual description suitable for an image generator.
    
    Menu Text:
    ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dishes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["name", "description"],
            },
          },
        },
      },
    },
  });

  return JSON.parse(response.text || '{"dishes": []}');
};

/**
 * Generates a food image using Imagen 4.0.
 */
export const generateDishImage = async (name: string, description: string, style: PhotoStyle) => {
  const ai = getAI();
  
  let stylePrompt = "";
  switch (style) {
    case PhotoStyle.RUSTIC:
      stylePrompt = "dark moody lighting, rustic wooden texture, dramatic shadows, cinematic food photography, 8k resolution, highly detailed texture";
      break;
    case PhotoStyle.MODERN:
      stylePrompt = "bright natural lighting, clean white minimal background, soft shadows, modern ceramic plating, high-key photography, commercial aesthetic, 8k";
      break;
    case PhotoStyle.SOCIAL:
      stylePrompt = "top-down flat lay angle, vibrant colors, trendy instagram aesthetic, iphone photography style, sharp focus, appetizing";
      break;
  }

  const prompt = `Professional food photography of ${name}. ${description}. ${stylePrompt}`;

  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: '4:3',
    },
  });

  if (response.generatedImages && response.generatedImages.length > 0) {
    return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
  }
  throw new Error("No image generated");
};

/**
 * Edits an existing image using Gemini 2.5 Flash Image (Nano Banana).
 */
export const editDishImage = async (base64Image: string, instruction: string) => {
  const ai = getAI();
  
  // Remove header if present to get raw base64
  const base64Data = base64Image.split(',')[1] || base64Image;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data
          }
        },
        {
          text: `Edit this image: ${instruction}. Maintain the original high quality food photography style.`
        }
      ]
    },
    config: {
      responseModalities: [Modality.IMAGE],
    }
  });

  const part = response.candidates?.[0]?.content?.parts?.[0];
  if (part && part.inlineData) {
    return `data:image/png;base64,${part.inlineData.data}`;
  }
  
  throw new Error("Failed to edit image");
};
