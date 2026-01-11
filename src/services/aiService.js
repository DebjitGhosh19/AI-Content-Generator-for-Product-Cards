
import { GoogleGenAI } from "@google/genai";
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;


const ai = new GoogleGenAI({
  apiKey: API_KEY,
});

export const generateProductContent = async (productName, category) => {
  const prompt = `
Generate a product title, short description and 5 tags 
for a product based on this idea:

Product Name: ${productName}
Category: ${category}

Return ONLY valid JSON.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ parts: [{ text: prompt }] }],
    });
  
    const text = response.text;


    const jsonText = text.substring(
      text.indexOf("{"),
      text.lastIndexOf("}") + 1
    );

    const parsed = JSON.parse(jsonText);

  
    return {
      title: parsed.product_title,
      description: parsed.short_description,
      tags: parsed.tags,
    };

   
   
  } catch (error) {
    console.error("Gemini FULL ERROR:", error.response?.data || error.message);
    throw new Error("Unable to generate product content");
  }
};
