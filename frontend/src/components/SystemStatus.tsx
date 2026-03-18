interface SystemStatusProps {
  systemInfo: any;
}

export default function SystemStatus({ systemInfo }: SystemStatusProps) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">System Status</h1>

      {/* Server Info */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Server Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-dark-400">Server Name</p>
            <p className="text-lg font-semibold">{systemInfo?.server}</p>
          </div>
          <div>
            <p className="text-dark-400">Version</p>
            <p className="text-lg font-semibold">{systemInfo?.version}</p>
          </div>
          <div>
            <p className="text-dark-400">Last Update</p>
            <p className="text-lg font-semibold font-mono">
              {new Date(systemInfo?.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>

      {/* Ollama Status */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Ollama Integration</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-dark-400">Status</span>
            <span className={`font-semibold ${systemInfo?.ollama?.connected ? 'text-green-400' : 'text-red-400'}`}>
              {systemInfo?.ollama?.connected ? '🟢 Connected' : '🔴 Offline'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-dark-400">URL</span>
            <span className="font-mono text-sm">{systemInfo?.ollama?.url}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-dark-400">Model</span>
            <span className="font-mono text-sm">{systemInfo?.ollama?.model}</span>
          </div>
        </div>
      </div>

      {/* Database Status */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Database</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-dark-400">Status</span>
            <span className="font-semibold text-green-400">🟢 Connected</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-dark-400">Host</span>
            <span className="font-mono text-sm">{systemInfo?.database?.url || 'localhost'}</span>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Available Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { name: 'Real-time Events', icon: '📍' },
            { name: 'News Feed', icon: '📰' },
            { name: 'Aircraft Tracking', icon: '🛩️' },
            { name: 'Ship Tracking', icon: '🚢' },
            { name: 'Live Webcams', icon: '📹' },
            { name: 'AI Analysis', icon: '🤖' },
            { name: 'News Translation', icon: '🌐' },
            { name: 'Threat Assessment', icon: '⚠️' },
          ].map((feature) => (
            <div key={feature.name} className="bg-dark-800 rounded p-3 flex items-center gap-2">
              <span className="text-2xl">{feature.icon}</span>
              <span className="text-green-400">✓ {feature.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* API Endpoints */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">API Endpoints</h2>
        <div className="space-y-2 text-sm font-mono">
          <p><span className="text-cyan-400">GET</span> /api/events - Get all events</p>
          <p><span className="text-cyan-400">GET</span> /api/news - Get all news</p>
          <p><span className="text-cyan-400">GET</span> /api/news/breaking - Get breaking news</p>
          <p><span className="text-cyan-400">GET</span> /api/aircraft/military - Get military aircraft</p>
          <p><span className="text-cyan-400">GET</span> /api/ships/military - Get military vessels</p>
          <p><span className="text-cyan-400">GET</span> /api/webcams - Get all webcams</p>
          <p><span className="text-cyan-400">GET</span> /api/system/info - Get system info</p>
        </div>
      </div>

      {/* Documentation */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Documentation</h2>
        <div className="space-y-2">
          <p className="text-dark-300">
            World Monitor is a real-time geopolitical intelligence dashboard powered by Ollama AI.
          </p>
          <p className="text-dark-300 mt-3">
            <strong>Key Features:</strong>
          </p>
          <ul className="list-disc list-inside text-dark-300 space-y-1 mt-2">
            <li>Real-time tracking of military aircraft and vessels</li>
            <li>Live news feeds from major outlets with AI translation</li>
            <li>Geopolitical event monitoring and analysis</li>
            <li>Strategic webcam feeds from hotspot regions</li>
            <li>AI-powered threat assessment and briefings</li>
            <li>Multi-source data aggregation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
