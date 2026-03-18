import { useState, useCallback } from 'react';
import { useAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';
import api from '@/lib/api';

interface VoiceState {
  isListening: boolean;
  isProcessing: boolean;
  isPlaying: boolean;
  transcript: string;
  response: string;
  error: string | null;
}

/**
 * Hook for voice command and speech reply functionality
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

  const audioPlayer = useAudioPlayer('');

  // Initialize audio mode for voice
  const initializeAudio = useCallback(async () => {
    try {
      await setAudioModeAsync({
        playsInSilentMode: true,
      });
    } catch (error) {
      console.error('[Voice] Audio initialization error:', error);
    }
  }, []);

  // Start listening for voice input
  const startListening = useCallback(async () => {
    try {
      await initializeAudio();
      setState((prev) => ({ ...prev, isListening: true, error: null }));
      
      // In production, use expo-speech-recognition or similar
      // For now, this is a placeholder
      console.log('[Voice] Listening started');
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isListening: false,
        error: 'Failed to start listening',
      }));
    }
  }, [initializeAudio]);

  // Stop listening and process voice
  const stopListening = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isListening: false, isProcessing: true }));
      
      // Placeholder: In production, send audio to backend
      // const audioBase64 = await recordedAudio.toBase64();
      // const result = await api.post('/voice/command', { audioBase64 });
      
      console.log('[Voice] Listening stopped, processing...');
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: 'Failed to process voice',
      }));
    }
  }, []);

  // Send text query to voice API
  const sendVoiceQuery = useCallback(async (query: string, language: string = 'en') => {
    try {
      setState((prev) => ({
        ...prev,
        isProcessing: true,
        transcript: query,
        error: null,
      }));

      // Send to backend voice API
      const response = await api.post('/voice/command', {
        audioBase64: '', // Would be actual audio in production
        language,
      });

      setState((prev) => ({
        ...prev,
        isProcessing: false,
        response: response.data.response,
      }));

      // Play response as speech
      if (response.data.response) {
        await speakResponse(response.data.response, language);
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: 'Failed to send voice query',
      }));
    }
  }, []);

  // Speak text response
  const speakResponse = useCallback(async (text: string, language: string = 'en') => {
    try {
      setState((prev) => ({ ...prev, isPlaying: true }));
      
      await Speech.speak(text, {
        language,
        pitch: 1.0,
        rate: 0.9,
        onDone: () => {
          setState((prev) => ({ ...prev, isPlaying: false }));
        },
        onError: () => {
          setState((prev) => ({
            ...prev,
            isPlaying: false,
            error: 'Failed to play speech',
          }));
        },
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isPlaying: false,
        error: 'Speech synthesis failed',
      }));
    }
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

      // Play briefing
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
  const stopSpeech = useCallback(async () => {
    try {
      await Speech.stop();
      setState((prev) => ({ ...prev, isPlaying: false }));
    } catch (error) {
      console.error('[Voice] Error stopping speech:', error);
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
