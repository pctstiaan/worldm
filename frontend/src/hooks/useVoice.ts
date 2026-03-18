import { useState, useCallback, useRef } from 'react';
import api from '../services/api';

interface VoiceState {
  isListening: boolean;
  isProcessing: boolean;
  isPlaying: boolean;
  transcript: string;
  response: string;
  error: string | null;
}

/**
 * Hook for voice command and speech reply functionality in web
 */
export function useVoice() {
  const [state, setState] = useState<VoiceState>({
    isListening: false,
    isProcessing: false,
    isPlaying: false,
    transcript: '',
    response: '',
    error: null,
  });

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize Web Speech API
  const initializeSpeechRecognition = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setState((prev) => ({
        ...prev,
        error: 'Speech Recognition not supported in this browser',
      }));
      return null;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setState((prev) => ({ ...prev, isListening: true, error: null }));
    };

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');

      setState((prev) => ({ ...prev, transcript }));
    };

    recognition.onerror = (event: any) => {
      setState((prev) => ({
        ...prev,
        isListening: false,
        error: `Speech recognition error: ${event.error}`,
      }));
    };

    recognition.onend = () => {
      setState((prev) => ({ ...prev, isListening: false }));
    };

    recognitionRef.current = recognition;
    return recognition;
  }, []);

  // Start listening
  const startListening = useCallback(() => {
    const recognition = recognitionRef.current || initializeSpeechRecognition();
    if (recognition) {
      recognition.start();
    }
  }, [initializeSpeechRecognition]);

  // Stop listening
  const stopListening = useCallback(async () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setState((prev) => ({ ...prev, isListening: false, isProcessing: true }));

      // Process the transcript
      if (state.transcript) {
        await sendVoiceQuery(state.transcript);
      }
    }
  }, [state.transcript]);

  // Send voice query to backend
  const sendVoiceQuery = useCallback(async (query: string, language: string = 'en') => {
    try {
      setState((prev) => ({
        ...prev,
        isProcessing: true,
        transcript: query,
        error: null,
      }));

      const response = await api.post('/voice/command', {
        audioBase64: '',
        language,
      });

      setState((prev) => ({
        ...prev,
        isProcessing: false,
        response: response.data.response,
      }));

      // Speak the response
      if (response.data.response) {
        await speakResponse(response.data.response, language);
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: 'Failed to process voice query',
      }));
    }
  }, []);

  // Speak text using Web Speech API
  const speakResponse = useCallback((text: string, language: string = 'en') => {
    return new Promise<void>((resolve) => {
      if (!('speechSynthesis' in window)) {
        setState((prev) => ({
          ...prev,
          error: 'Speech Synthesis not supported',
        }));
        resolve();
        return;
      }

      setState((prev) => ({ ...prev, isPlaying: true }));

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.9;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        setState((prev) => ({ ...prev, isPlaying: false }));
        resolve();
      };

      utterance.onerror = () => {
        setState((prev) => ({
          ...prev,
          isPlaying: false,
          error: 'Speech synthesis failed',
        }));
        resolve();
      };

      synthesisRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    });
  }, []);

  // Get voice briefing
  const getVoiceBriefing = useCallback(async (events: any[], language: string = 'en') => {
    try {
      setState((prev) => ({
        ...prev,
        isProcessing: true,
        error: null,
      }));

      const response = await api.post('/voice/briefing', {
        events,
        language,
      });

      setState((prev) => ({
        ...prev,
        isProcessing: false,
        response: response.data.response,
      }));

      // Speak the briefing
      if (response.data.response) {
        await speakResponse(response.data.response, language);
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: 'Failed to get briefing',
      }));
    }
  }, [speakResponse]);

  // Stop speech
  const stopSpeech = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setState((prev) => ({ ...prev, isPlaying: false }));
    }
  }, []);

  // Clear state
  const clearState = useCallback(() => {
    setState({
      isListening: false,
      isProcessing: false,
      isPlaying: false,
      transcript: '',
      response: '',
      error: null,
    });
  }, []);

  return {
    ...state,
    startListening,
    stopListening,
    sendVoiceQuery,
    speakResponse,
    getVoiceBriefing,
    stopSpeech,
    clearState,
  };
}
