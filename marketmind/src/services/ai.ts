import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const model = "gemini-3-flash-preview";

export async function generateCampaign(product: string, targetAudience: string, goals: string) {
  const prompt = `Generate a comprehensive marketing campaign for:
    Product: ${product}
    Target Audience: ${targetAudience}
    Goals: ${goals}
    
    Include:
    1. Campaign Name
    2. Key Messaging
    3. Channel Strategy
    4. Sample Ad Copy
    5. Success Metrics`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
}

export async function generateSalesPitch(prospectName: string, companyInfo: string, painPoints: string) {
  const prompt = `Create a persuasive sales pitch for:
    Prospect: ${prospectName}
    Company Background: ${companyInfo}
    Pain Points: ${painPoints}
    
    Include:
    1. Opening Hook
    2. Value Proposition
    3. Addressing Pain Points
    4. Social Proof
    5. Call to Action`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
}

export async function analyzeMarket(industry: string, competitors: string) {
  const prompt = `Perform a market analysis for the ${industry} industry.
    Competitors: ${competitors}
    
    Provide:
    1. Current Trends
    2. Competitive Landscape
    3. SWOT Analysis
    4. Strategic Recommendations`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
}

export async function scoreLead(leadData: any) {
  const prompt = `Score this lead and provide insights:
    Lead Data: ${JSON.stringify(leadData)}
    
    Provide a JSON response with:
    - score (0-100)
    - priority (High, Medium, Low)
    - reasoning (brief explanation)
    - recommendedNextStep (actionable advice)`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  return JSON.parse(response.text || "{}");
}
