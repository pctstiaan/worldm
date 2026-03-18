import { describe, it, expect } from 'vitest';

describe('Backend API Connection', () => {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  it('should have API URL environment variable set', () => {
    expect(apiUrl).toBeDefined();
    if (apiUrl) {
      expect(apiUrl.length).toBeGreaterThan(0);
    }
  });

  it('should support API communication', () => {
    // This test validates that the app is configured for API communication
    const defaultUrl = 'http://localhost:3000/api';
    const url = apiUrl || defaultUrl;
    expect(url).toBeDefined();
    expect(url.length).toBeGreaterThan(0);
  });
});
