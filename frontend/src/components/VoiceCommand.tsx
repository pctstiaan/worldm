import { useState } from 'react';
import { useVoice } from '../hooks/useVoice';

export default function VoiceCommand() {
  const {
    isListening,
    isProcessing,
    isPlaying,
    transcript,
    response,
    error,
    startListening,
    stopListening,
    sendVoiceQuery,
    stopSpeech,
    clearState,
  } = useVoice();

  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const exampleQueries = [
    'What is the current DEFCON level?',
    'Show me recent events in Middle East',
    'Generate a strategic briefing',
    'What are the top threats?',
    'List military aircraft activity',
    'Translate latest news to English',
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">🎤 Voice Command</h1>

      {/* Status Indicator */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-muted">Status</span>
          <div className="flex items-center gap-2">
            {isListening && <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />}
            {isProcessing && <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />}
            {isPlaying && <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />}
            {!isListening && !isProcessing && !isPlaying && (
              <div className="w-3 h-3 rounded-full bg-green-500" />
            )}
          </div>
        </div>
        <p className="text-foreground">
          {isListening && '🎙️ Listening...'}
          {isProcessing && '⚙️ Processing...'}
          {isPlaying && '🔊 Playing response...'}
          {!isListening && !isProcessing && !isPlaying && '✅ Ready'}
        </p>
      </div>

      {/* Microphone Controls */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={isListening ? stopListening : startListening}
          disabled={isProcessing}
          className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all ${
            isListening
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-cyan-600 hover:bg-cyan-700 text-white'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isListening ? '⏹️ Stop Listening' : '🎤 Start Listening'}
        </button>

        {isPlaying && (
          <button
            onClick={stopSpeech}
            className="px-8 py-4 rounded-lg font-semibold text-lg bg-red-600 hover:bg-red-700 text-white transition-all"
          >
            ⏹️ Stop Playing
          </button>
        )}
      </div>

      {/* Language Selection */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
        <label className="block text-sm font-semibold text-muted mb-2">Language</label>
        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className="w-full bg-dark-800 border border-dark-600 rounded px-3 py-2 text-foreground"
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="zh">Chinese</option>
          <option value="ar">Arabic</option>
          <option value="ru">Russian</option>
          <option value="ja">Japanese</option>
        </select>
      </div>

      {/* Transcript */}
      {transcript && (
        <div className="bg-dark-800 rounded-lg border border-cyan-500 p-4">
          <p className="text-xs font-semibold text-cyan-400 mb-2">YOU SAID</p>
          <p className="text-foreground">{transcript}</p>
        </div>
      )}

      {/* Response */}
      {response && (
        <div className="bg-dark-800 rounded-lg border border-green-500 p-4">
          <p className="text-xs font-semibold text-green-400 mb-2">AI RESPONSE</p>
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">{response}</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-900 rounded-lg border border-red-500 p-4">
          <p className="text-red-200">❌ {error}</p>
        </div>
      )}

      {/* Example Queries */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-muted">Try asking:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {exampleQueries.map((query, idx) => (
            <button
              key={idx}
              onClick={() => sendVoiceQuery(query, selectedLanguage)}
              disabled={isListening || isProcessing}
              className="text-left bg-surface hover:bg-primary rounded-lg p-3 border border-border hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <p className="text-foreground text-sm">{query}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Clear Button */}
      {(transcript || response) && (
        <button
          onClick={clearState}
          className="w-full bg-muted hover:bg-muted/80 text-background px-4 py-3 rounded-lg font-semibold transition-all"
        >
          Clear
        </button>
      )}

      {/* Info */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
        <p className="text-xs font-semibold text-muted mb-2">HOW IT WORKS</p>
        <ul className="text-xs text-muted space-y-1">
          <li>1. Click "Start Listening" to begin recording</li>
          <li>2. Speak your question or command clearly</li>
          <li>3. Click "Stop Listening" to process</li>
          <li>4. Listen to the AI response</li>
          <li>5. Responses are translated to your selected language</li>
        </ul>
      </div>

      {/* Supported Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {[
          { icon: '❓', text: 'Ask questions about events' },
          { icon: '📊', text: 'Get strategic briefings' },
          { icon: '🌐', text: 'Multi-language support' },
          { icon: '🤖', text: 'AI-powered responses' },
          { icon: '🎙️', text: 'Voice input recognition' },
          { icon: '🔊', text: 'Speech synthesis output' },
        ].map((feature, idx) => (
          <div key={idx} className="bg-dark-800 rounded-lg p-3 border border-dark-700">
            <p className="text-foreground">
              <span className="text-2xl">{feature.icon}</span> {feature.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
