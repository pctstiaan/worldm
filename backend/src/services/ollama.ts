import axios from "axios";

const OLLAMA_URL = process.env.OLLAMA_URL || "http://192.168.8.138:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "gemma:2b";

interface OllamaResponse {
  response: string;
  model: string;
  created_at: string;
  done: boolean;
}

/**
 * Generate AI briefing from geopolitical events
 */
export async function generateBriefing(events: string): Promise<string> {
  try {
    const prompt = `You are a geopolitical intelligence analyst. Based on the following events, provide a concise strategic briefing (2-3 paragraphs):

Events:
${events}

Provide analysis on:
1. Key developments and their implications
2. Regional stability assessment
3. Potential escalation risks

Keep the response professional and analytical.`;

    const response = await axios.post<OllamaResponse>(`${OLLAMA_URL}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      temperature: 0.7,
    });

    return response.data.response;
  } catch (error) {
    console.error("❌ Ollama briefing generation failed:", error);
    throw new Error("Failed to generate briefing");
  }
}

/**
 * Analyze an event for threat assessment
 */
export async function analyzeEvent(eventDescription: string): Promise<string> {
  try {
    const prompt = `As a security analyst, analyze this geopolitical event and provide:
1. Threat level (CRITICAL/HIGH/MEDIUM/LOW)
2. Key factors
3. Recommended monitoring

Event: ${eventDescription}

Be concise and factual.`;

    const response = await axios.post<OllamaResponse>(`${OLLAMA_URL}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      temperature: 0.5,
    });

    return response.data.response;
  } catch (error) {
    console.error("❌ Ollama event analysis failed:", error);
    throw new Error("Failed to analyze event");
  }
}

/**
 * Translate text to English
 */
export async function translateToEnglish(text: string, sourceLanguage?: string): Promise<string> {
  try {
    const languageHint = sourceLanguage ? `(Source language: ${sourceLanguage})` : "";
    const prompt = `Translate the following text to English ${languageHint}. Return ONLY the translation, no explanations:

${text}`;

    const response = await axios.post<OllamaResponse>(`${OLLAMA_URL}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      temperature: 0.3,
    });

    return response.data.response.trim();
  } catch (error) {
    console.error("❌ Ollama translation failed:", error);
    throw new Error("Failed to translate text");
  }
}

/**
 * Answer a query about current events
 */
export async function answerQuery(query: string, context: string): Promise<string> {
  try {
    const prompt = `You are an intelligence briefing assistant. Answer the following query based on current events context:

Query: ${query}

Current Context:
${context}

Provide a concise, factual answer.`;

    const response = await axios.post<OllamaResponse>(`${OLLAMA_URL}/api/generate`, {
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      temperature: 0.6,
    });

    return response.data.response;
  } catch (error) {
    console.error("❌ Ollama query failed:", error);
    throw new Error("Failed to answer query");
  }
}

/**
 * Check Ollama server health
 */
export async function checkOllamaHealth(): Promise<boolean> {
  try {
    const response = await axios.get(`${OLLAMA_URL}/api/tags`, { timeout: 5000 });
    return response.status === 200;
  } catch (error) {
    console.error("❌ Ollama health check failed:", error);
    return false;
  }
}
