import { useState, useEffect } from 'react';
import { systemAPI } from './services/api';
import MapDashboard from './components/MapDashboard';
import NewsPanel from './components/NewsPanel';
import AircraftTracker from './components/AircraftTracker';
import WebcamViewer from './components/WebcamViewer';
import SystemStatus from './components/SystemStatus';
import VoiceCommand from './components/VoiceCommand';

type TabType = 'map' | 'news' | 'aircraft' | 'webcams' | 'voice' | 'system';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('map');
  const [systemInfo, setSystemInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSystem = async () => {
      try {
        const response = await systemAPI.getInfo();
        setSystemInfo(response.data);
      } catch (error) {
        console.error('Failed to fetch system info:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSystem();
    const interval = setInterval(checkSystem, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      {/* Header */}
      <header className="bg-dark-900 border-b border-dark-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold">🌍</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">World Monitor</h1>
              <p className="text-xs text-dark-400">Real-time Intelligence Dashboard</p>
            </div>
          </div>

          {systemInfo && (
            <div className="flex items-center gap-4">
              <div className="text-right text-sm">
                <p className="text-dark-400">Ollama</p>
                <p className={systemInfo.ollama.connected ? 'text-green-400' : 'text-red-400'}>
                  {systemInfo.ollama.connected ? '🟢 Connected' : '🔴 Offline'}
                </p>
              </div>
              <div className="text-right text-sm">
                <p className="text-dark-400">Database</p>
                <p className="text-green-400">🟢 Connected</p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-dark-700 border-t-cyan-400 rounded-full mx-auto mb-4"></div>
              <p className="text-dark-400">Initializing World Monitor...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Tab Content */}
            <div className="mb-6">
              {activeTab === 'map' && <MapDashboard />}
              {activeTab === 'news' && <NewsPanel />}
              {activeTab === 'aircraft' && <AircraftTracker />}
              {activeTab === 'webcams' && <WebcamViewer />}
              {activeTab === 'voice' && <VoiceCommand />}
              {activeTab === 'system' && <SystemStatus systemInfo={systemInfo} />}
            </div>
          </>
        )}
      </main>

      {/* Bottom Tab Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-900 border-t border-dark-700">
        <div className="max-w-7xl mx-auto px-4 flex justify-around">
          {[
            { id: 'map', label: '🗺️ Map', icon: '🗺️' },
            { id: 'news', label: '📰 News', icon: '📰' },
            { id: 'aircraft', label: '🛩️ Aircraft', icon: '🛩️' },
            { id: 'webcams', label: '📹 Webcams', icon: '📹' },
            { id: 'voice', label: '🎤 Voice', icon: '🎤' },
            { id: 'system', label: '⚙️ System', icon: '⚙️' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex-1 py-4 px-2 text-center border-t-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-t-cyan-400 text-cyan-400'
                  : 'border-t-transparent text-dark-400 hover:text-dark-200'
              }`}
            >
              <div className="text-xl mb-1">{tab.icon}</div>
              <div className="text-xs font-medium">{tab.label.split(' ')[1]}</div>
            </button>
          ))}
        </div>
      </nav>

      {/* Add padding to prevent content from being hidden behind nav */}
      <div className="h-20"></div>
    </div>
  );
}

export default App;
