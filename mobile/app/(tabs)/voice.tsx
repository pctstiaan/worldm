import { ScrollView, Text, View, Pressable, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useVoice } from '@/hooks/use-voice';
import { useEffect } from 'react';

export default function VoiceScreen() {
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

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">🎤 Voice Command</Text>
            <Text className="text-sm text-muted text-center">
              Ask questions about events, get briefings, and control the app with voice
            </Text>
          </View>

          {/* Status Indicator */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-semibold text-muted">Status</Text>
              <View className="flex-row items-center gap-2">
                {isListening && <View className="w-3 h-3 rounded-full bg-red-500" />}
                {isProcessing && <View className="w-3 h-3 rounded-full bg-yellow-500" />}
                {isPlaying && <View className="w-3 h-3 rounded-full bg-blue-500" />}
                {!isListening && !isProcessing && !isPlaying && (
                  <View className="w-3 h-3 rounded-full bg-green-500" />
                )}
              </View>
            </View>
            <Text className="text-foreground">
              {isListening && '🎙️ Listening...'}
              {isProcessing && '⚙️ Processing...'}
              {isPlaying && '🔊 Playing response...'}
              {!isListening && !isProcessing && !isPlaying && '✅ Ready'}
            </Text>
          </View>

          {/* Microphone Button */}
          <View className="items-center gap-3">
            <Pressable
              onPress={isListening ? stopListening : startListening}
              style={({ pressed }) => [
                {
                  backgroundColor: isListening ? '#ef4444' : '#0a7ea4',
                  opacity: pressed ? 0.8 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              className="w-24 h-24 rounded-full items-center justify-center"
            >
              <Text className="text-4xl">{isListening ? '⏹️' : '🎤'}</Text>
            </Pressable>
            <Text className="text-sm text-muted">
              {isListening ? 'Tap to stop' : 'Tap to start listening'}
            </Text>
          </View>

          {/* Transcript */}
          {transcript && (
            <View className="bg-dark-800 rounded-lg p-4 border border-cyan-500">
              <Text className="text-xs font-semibold text-cyan-400 mb-2">YOU SAID</Text>
              <Text className="text-foreground">{transcript}</Text>
            </View>
          )}

          {/* Response */}
          {response && (
            <View className="bg-dark-800 rounded-lg p-4 border border-green-500">
              <Text className="text-xs font-semibold text-green-400 mb-2">AI RESPONSE</Text>
              <Text className="text-foreground leading-relaxed">{response}</Text>
              {isPlaying && (
                <Pressable
                  onPress={stopSpeech}
                  className="mt-3 bg-red-600 px-4 py-2 rounded active:opacity-80"
                >
                  <Text className="text-white text-center font-semibold">Stop Playing</Text>
                </Pressable>
              )}
            </View>
          )}

          {/* Error */}
          {error && (
            <View className="bg-red-900 rounded-lg p-4 border border-red-500">
              <Text className="text-red-200">❌ {error}</Text>
            </View>
          )}

          {/* Example Queries */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted">Try asking:</Text>
            {[
              'What is the current DEFCON level?',
              'Show me recent events in Middle East',
              'Generate a strategic briefing',
              'What are the top threats?',
            ].map((query, idx) => (
              <Pressable
                key={idx}
                onPress={() => sendVoiceQuery(query)}
                disabled={isListening || isProcessing}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
                className="bg-surface rounded-lg p-3 border border-border active:bg-primary active:border-primary"
              >
                <Text className="text-foreground text-sm">{query}</Text>
              </Pressable>
            ))}
          </View>

          {/* Clear Button */}
          {(transcript || response) && (
            <Pressable
              onPress={clearState}
              className="bg-muted px-4 py-3 rounded-lg active:opacity-70"
            >
              <Text className="text-background text-center font-semibold">Clear</Text>
            </Pressable>
          )}

          {/* Info */}
          <View className="bg-dark-900 rounded-lg p-4 border border-dark-700">
            <Text className="text-xs font-semibold text-muted mb-2">HOW IT WORKS</Text>
            <Text className="text-xs text-muted leading-relaxed">
              1. Tap the microphone to start listening{'\n'}
              2. Speak your question or command{'\n'}
              3. Release to process{'\n'}
              4. Listen to the AI response{'\n'}
              5. Responses are translated to your language
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
