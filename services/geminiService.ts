
import { GoogleGenAI } from "@google/genai";
import { Product, Transaction } from "../types";

export const getInventoryInsights = async (products: Product[], transactions: Transaction[]) => {
  // Fix: Initializing GoogleGenAI instance right before the API call to ensure use of correct API key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Fix: Using gemini-3-pro-preview for complex reasoning and retail analysis tasks.
  const modelName = 'gemini-3-pro-preview';

  const inventoryData = JSON.stringify(products.map(p => ({
    name: p.name,
    stock: p.currentStock,
    threshold: p.reorderThreshold,
    cost: p.unitCost,
    supplier: p.supplier
  })));

  const prompt = `
    You are an expert retail inventory consultant. Analyze the following inventory data for a small shop:
    ${inventoryData}

    Provide a concise report (under 300 words) with:
    1. Critical items that need immediate reordering.
    2. Estimated cost to restock all low/out-of-stock items to their thresholds + 20% safety margin.
    3. One strategic tip to improve inventory efficiency based on this specific data.
    4. A "Health Score" for the inventory out of 100.

    Format the response clearly with headings using Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    // Fix: Using .text property directly as per latest @google/genai SDK specifications.
    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI consultant. Please check your network or API configuration.";
  }
};
