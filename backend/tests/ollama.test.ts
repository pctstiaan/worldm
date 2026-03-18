import { describe, it, expect } from 'vitest';
import axios from 'axios';

describe('Ollama Server Configuration', { timeout: 10000 }, () => {
  const ollamaUrl = process.env.OLLAMA_URL || 'http://192.168.8.137:11434';

  it('should have Ollama URL configured correctly', () => {
    expect(ollamaUrl).toBeDefined();
    expect(ollamaUrl).toContain('11434');
    expect(ollamaUrl).toContain('192.168.8.137');
    console.log('✅ Ollama URL configured:', ollamaUrl);
  });

  it('should validate Ollama URL format', () => {
    expect(ollamaUrl.startsWith('http')).toBe(true);
    expect(ollamaUrl).toMatch(/:\d+$/);
  });
});
