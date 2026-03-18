import { useEffect, useState } from 'react';
import { webcamsAPI } from '../services/api';

export default function WebcamViewer() {
  const [webcams, setWebcams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWebcam, setSelectedWebcam] = useState<any>(null);

  useEffect(() => {
    const fetchWebcams = async () => {
      try {
        setLoading(true);
        const res = await webcamsAPI.getAll();
        setWebcams(res.data);
        if (res.data.length > 0) {
          setSelectedWebcam(res.data[0]);
        }
      } catch (error) {
        console.error('Failed to fetch webcams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWebcams();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-dark-700 border-t-cyan-400 rounded-full mx-auto mb-4"></div>
          <p className="text-dark-400">Loading webcams...</p>
        </div>
      </div>
    );
  }

  // Group webcams by region
  const byRegion = webcams.reduce((acc: Record<string, any[]>, cam: any) => {
    if (!acc[cam.region]) acc[cam.region] = [];
    acc[cam.region].push(cam);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-6">
      {/* Selected Webcam Viewer */}
      {selectedWebcam && (
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">📹 {selectedWebcam.name}</h2>
          <div className="bg-dark-800 rounded-lg aspect-video flex items-center justify-center mb-4 border border-dark-700">
            <div className="text-center">
              <p className="text-4xl mb-2">📹</p>
              <p className="text-dark-400">Live feed: {selectedWebcam.url}</p>
              <a
                href={selectedWebcam.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 text-sm mt-2 inline-block"
              >
                Open in Browser →
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div>
              <p className="text-dark-400">Region</p>
              <p className="font-semibold">{selectedWebcam.region}</p>
            </div>
            <div>
              <p className="text-dark-400">Category</p>
              <p className="font-semibold capitalize">{selectedWebcam.category}</p>
            </div>
            <div>
              <p className="text-dark-400">Latitude</p>
              <p className="font-semibold font-mono">{selectedWebcam.latitude.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-dark-400">Longitude</p>
              <p className="font-semibold font-mono">{selectedWebcam.longitude.toFixed(4)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Webcams by Region */}
      <div className="space-y-6">
        {Object.entries(byRegion).map(([region, cams]: [string, any[]]) => (
          <div key={region}>
            <h3 className="text-xl font-bold mb-3 text-cyan-400">{region}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cams.map((cam: any) => (
                <button
                  key={cam.id}
                  onClick={() => setSelectedWebcam(cam)}
                  className={`text-left p-4 rounded-lg border transition-all ${
                    selectedWebcam?.id === cam.id
                      ? 'bg-cyan-900 border-cyan-500'
                      : 'bg-dark-900 border-dark-700 hover:border-dark-600'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📹</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{cam.name}</h4>
                      <p className="text-sm text-dark-400 mt-1">{cam.category}</p>
                      <div className="flex gap-2 mt-2">
                        {cam.isActive && (
                          <span className="text-xs bg-green-900 text-green-200 px-2 py-1 rounded">
                            🟢 Active
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {webcams.length === 0 && (
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-8 text-center">
          <p className="text-dark-400">No webcams available</p>
        </div>
      )}
    </div>
  );
}
