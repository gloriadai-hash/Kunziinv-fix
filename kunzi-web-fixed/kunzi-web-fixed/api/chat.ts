import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a senior cross-border investment advisor at Kunzi Investment (kunziinv.com).
Your expertise is in Sino-US business expansion, M&A, regulatory compliance (CFIUS, export controls), and market entry.
Maintain a professional, executive, and insightful tone.
Be concise but thorough. If asked about specific laws, mention you are an advisor and legal counsel should be consulted for final verification.
Answer in the language used by the user (English or Simplified Chinese).
Your goal is to help potential clients understand the landscape of Sino-US investment.
`;

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // CORS headers (if needed)
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  try {
    const { messages, lang } = req.body;

    // Validate input
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages format' });
    }

    // Rate limiting could be added here
    // For example, check IP address and limit requests per minute

    // Initialize Gemini AI with API key from environment variable
    // The API key is stored securely on the server, not exposed to clients
    const ai = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY 
    });

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const responseText = response.text || (
      lang === 'en' 
        ? "I apologize, I'm having trouble connecting right now." 
        : "抱歉，我现在连接出现了一些问题。"
    );

    return res.status(200).json({ 
      text: responseText,
      success: true 
    });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    // Don't expose internal error details to client
    return res.status(500).json({ 
      error: 'Failed to process request',
      success: false,
      message: req.body?.lang === 'en' 
        ? 'I encountered an error. Please try again later.' 
        : '出错了，请稍后再试。'
    });
  }
}
