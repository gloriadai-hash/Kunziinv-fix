
import { ChatMessage, Language } from "../types";

/**
 * Secure implementation: Calls our backend API instead of directly calling Gemini
 * This protects the API key from being exposed in the client-side code
 */
export async function getAdvisorResponse(messages: ChatMessage[], lang: Language): Promise<string> {
  try {
    // Call our secure backend API endpoint
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages, lang }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.success && data.text) {
      return data.text;
    } else if (data.message) {
      return data.message;
    } else {
      throw new Error('Invalid response from API');
    }
    
  } catch (error) {
    console.error("API Error:", error);
    return lang === 'en' 
      ? "I encountered an error. Please try again later." 
      : "出错了，请稍后再试。";
  }
}
