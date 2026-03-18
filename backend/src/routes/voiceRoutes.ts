import { Router, Request, Response } from 'express';
import { voiceService } from '../services/voiceService';

const router = Router();

/**
 * POST /api/voice/command
 * Process a voice command and return voice response
 */
router.post('/command', async (req: Request, res: Response) => {
  try {
    const { audioBase64, language } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ error: 'audioBase64 is required' });
    }

    const result = await voiceService.processVoiceCommand({
      audioBase64,
      language: language || 'en',
    });

    res.json(result);
  } catch (error) {
    console.error('[Voice API] Error:', error);
    res.status(500).json({ error: 'Failed to process voice command' });
  }
});

/**
 * POST /api/voice/text-to-speech
 * Convert text to speech
 */
router.post('/text-to-speech', async (req: Request, res: Response) => {
  try {
    const { text, language } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'text is required' });
    }

    const audioBase64 = await voiceService.textToSpeech(text, language || 'en');

    res.json({
      text,
      audioBase64,
      language: language || 'en',
    });
  } catch (error) {
    console.error('[Voice API] TTS Error:', error);
    res.status(500).json({ error: 'Failed to generate speech' });
  }
});

/**
 * POST /api/voice/speech-to-text
 * Convert speech audio to text
 */
router.post('/speech-to-text', async (req: Request, res: Response) => {
  try {
    const { audioBase64, language } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ error: 'audioBase64 is required' });
    }

    const text = await voiceService.speechToText(audioBase64, language || 'en');

    res.json({
      text,
      language: language || 'en',
    });
  } catch (error) {
    console.error('[Voice API] STT Error:', error);
    res.status(500).json({ error: 'Failed to transcribe audio' });
  }
});

/**
 * POST /api/voice/translate
 * Translate text to another language
 */
router.post('/translate', async (req: Request, res: Response) => {
  try {
    const { text, targetLanguage } = req.body;

    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'text and targetLanguage are required' });
    }

    const translation = await voiceService.translateText(text, targetLanguage);

    res.json({
      original: text,
      translation,
      language: targetLanguage,
    });
  } catch (error) {
    console.error('[Voice API] Translation Error:', error);
    res.status(500).json({ error: 'Failed to translate text' });
  }
});

/**
 * POST /api/voice/briefing
 * Generate a voice briefing from events
 */
router.post('/briefing', async (req: Request, res: Response) => {
  try {
    const { events, language } = req.body;

    if (!events || !Array.isArray(events)) {
      return res.status(400).json({ error: 'events array is required' });
    }

    const result = await voiceService.generateVoiceBriefing(events, language || 'en');

    res.json(result);
  } catch (error) {
    console.error('[Voice API] Briefing Error:', error);
    res.status(500).json({ error: 'Failed to generate briefing' });
  }
});

/**
 * GET /api/voice/languages
 * Get supported languages
 */
router.get('/languages', (req: Request, res: Response) => {
  res.json({
    languages: [
      { code: 'en', name: 'English' },
      { code: 'es', name: 'Spanish' },
      { code: 'fr', name: 'French' },
      { code: 'de', name: 'German' },
      { code: 'zh', name: 'Chinese' },
      { code: 'ar', name: 'Arabic' },
      { code: 'ru', name: 'Russian' },
      { code: 'ja', name: 'Japanese' },
    ],
  });
});

export default router;
