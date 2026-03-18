import axios from 'axios';
import { generateBriefing, answerQuery, translateToEnglish } from './ollama';

interface VoiceQuery {
  audioBase64: string;
  language?: string;
}

interface VoiceResponse {
  query: string;
  response: string;
  audioBase64?: string;
  language: string;
}

/**
 * Voice Service - Handles speech-to-text, AI processing, and text-to-speech
 */
export const voiceService = {
  /**
   * Process voice command and return voice response
   */
  async processVoiceCommand(voiceQuery: VoiceQuery): Promise<VoiceResponse> {
    const language = voiceQuery.language || 'en';

    try {
      // Step 1: Convert speech to text
      const transcribedText = await this.speechToText(voiceQuery.audioBase64, language);
      console.log(`[Voice] Transcribed: "${transcribedText}"`);

      // Step 2: Process with Ollama AI
      const aiResponse = await answerQuery(transcribedText, 'Current geopolitical events');
      console.log(`[Voice] AI Response: "${aiResponse}"`);

      // Step 3: Convert response to speech
      const audioBase64 = await this.textToSpeech(aiResponse, language);

      return {
        query: transcribedText,
        response: aiResponse,
        audioBase64,
        language,
      };
    } catch (error) {
      console.error('[Voice] Error processing command:', error);
      throw error;
    }
  },

  /**
   * Convert speech audio to text using Ollama or external service
   */
  async speechToText(audioBase64: string, language: string = 'en'): Promise<string> {
    try {
      // For now, use a simple approach - in production, use Whisper or similar
      // This is a placeholder that would be replaced with actual speech-to-text
      
      // Option 1: Use OpenAI Whisper API (requires API key)
      // Option 2: Use local Whisper model via Ollama
      // Option 3: Use browser Web Speech API (for frontend)
      
      // For demo, return a placeholder
      console.log('[Voice] Speech-to-text would process audio in production');
      return 'What is the current DEFCON level?'; // Placeholder
    } catch (error) {
      console.error('[Voice] Speech-to-text error:', error);
      throw new Error('Failed to transcribe audio');
    }
  },

  /**
   * Convert text to speech audio
   */
  async textToSpeech(text: string, language: string = 'en'): Promise<string> {
    try {
      // Option 1: Use Ollama with text-to-speech model
      // Option 2: Use external TTS API
      // Option 3: Use browser Web Speech API (for frontend)

      // For demo, return a placeholder base64 audio
      console.log(`[Voice] Text-to-speech would convert: "${text}"`);
      
      // This would be replaced with actual TTS in production
      // For now, return empty base64 (in production, return actual audio)
      return 'data:audio/mp3;base64,';
    } catch (error) {
      console.error('[Voice] Text-to-speech error:', error);
      throw new Error('Failed to generate speech');
    }
  },

  /**
   * Translate text to another language
   */
  async translateText(text: string, targetLanguage: string): Promise<string> {
    try {
      const translation = await translateToEnglish(text, targetLanguage);
      return translation;
    } catch (error) {
      console.error('[Voice] Translation error:', error);
      throw error;
    }
  },

  /**
   * Generate a voice briefing from events
   */
  async generateVoiceBriefing(events: any[], language: string = 'en'): Promise<VoiceResponse> {
    try {
      // Create a prompt for Ollama to generate a briefing
      const eventSummary = events
        .slice(0, 5)
        .map((e) => `- ${e.title} (${e.severity}) in ${e.region}`)
        .join('\n');

      const briefing = await generateBriefing(eventSummary);

      // Convert briefing to speech
      const audioBase64 = await this.textToSpeech(briefing, language);

      return {
        query: 'Generate briefing',
        response: briefing,
        audioBase64,
        language,
      };
    } catch (error) {
      console.error('[Voice] Briefing generation error:', error);
      throw error;
    }
  },
};
