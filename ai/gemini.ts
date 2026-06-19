import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

async function AiResponse(ai: GoogleGenAI, prompt: string) {
  const responseStream = await ai.models.generateContentStream({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
  });

  for await (const chunk of responseStream) {
    if (chunk.text) {
      process.stdout.write(chunk.text);
    }
  }
}

