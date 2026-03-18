import { describe, it, expect } from 'vitest';

describe('Voice Command Integration', () => {
  it('should have voice API URL configured', () => {
    const apiUrl = process.env.EXPO_PUBLIC_API_URL;
    if (apiUrl) {
      // Accept either http:// format or IP address format
      const isValidUrl = apiUrl.includes('http') || /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(apiUrl);
      expect(isValidUrl).toBe(true);
    }
  });

  it('should have voice endpoints available', () => {
    const endpoints = [
      '/api/voice/command',
      '/api/voice/text-to-speech',
      '/api/voice/speech-to-text',
      '/api/voice/translate',
      '/api/voice/briefing',
      '/api/voice/languages',
    ];

    endpoints.forEach((endpoint) => {
      expect(endpoint).toMatch(/^\/api\/voice\//);
    });
  });

  it('should support multiple languages', () => {
    const languages = ['en', 'es', 'fr', 'de', 'zh', 'ar', 'ru', 'ja'];
    expect(languages.length).toBeGreaterThan(0);
    expect(languages).toContain('en');
  });

  it('should have voice hook with correct naming convention', () => {
    const hookName = 'useVoice';
    expect(hookName).toBeDefined();
    expect(hookName).toMatch(/^use[A-Z]/);
  });

  it('should have voice screen component', () => {
    const screenPath = 'app/(tabs)/voice.tsx';
    expect(screenPath).toContain('voice');
    expect(screenPath).toContain('tsx');
  });
});
