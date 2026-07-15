import dotenv from "dotenv";
dotenv.config();


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeScam = async (message) => {
  const prompt = `
You are an expert cybersecurity and fraud detection analyst.

Analyze the following message.

Return ONLY valid JSON.

{
  "score": number,
  "level": "LOW | MEDIUM | HIGH",
  "scamType": "string",
  "threats": ["string"],
  "explanation": "string"
}

Rules:
- Score must be between 0 and 100.
- LOW: 0-39
- MEDIUM: 40-69
- HIGH: 70-100
- Return valid JSON only.
- No markdown.
- No code blocks.

Message:
${message}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};

export const analyzeUrl = async (url) => {
  const prompt = `
You are a cybersecurity URL analyst.

Analyze this URL and return ONLY JSON:

{
  "score": number,
  "level": "LOW | MEDIUM | HIGH",
  "scamType": "string",
  "threats": ["string"],
  "explanation": "string"
}

URL:
${url}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};