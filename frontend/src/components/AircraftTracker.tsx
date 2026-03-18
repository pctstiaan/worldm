import { useEffect, useState } from 'react';
import { aircraftAPI } from '../services/api';

export default function AircraftTracker() {
  const [military, setMilitary] = useState<any[]>([]);
  const [interesting, setInteresting] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'military' | 'interesting'>('military');

  useEffect(() => {
    const fetchAircraft = async () => {
      try {
        setLoading(true);
        const [milRes, intRes] = await Promise.all([
          aircraftAPI.getMilitary(),
          aircraftAPI.getInteresting(),
        ]);

        setMilitary(milRes.data);
        setInteresting(intRes.data);
      } catch (error) {
        console.error('Failed to fetch aircraft:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAircraft();
    const interval = setInterval(fetchAircraft, 30000);
    return () => clearInterval(interval);
  }, []);

  const data = tab === 'military' ? military : interesting;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-dark-700 border-t-cyan-400 rounded-full mx-auto mb-4"></div>
          <p className="text-dark-400">Loading aircraft data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setTab('military')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            tab === 'military'
              ? 'bg-cyan-500 text-dark-950'
              : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
          }`}
        >
          🛩️ Military Aircraft ({military.length})
        </button>
        <button
          onClick={() => setTab('interesting')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            tab === 'interesting'
              ? 'bg-cyan-500 text-dark-950'
              : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
          }`}
        >
          ✈️ Interesting Aircraft ({interesting.length})
        </button>
      </div>

      {/* Aircraft List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((aircraft, idx) => (
          <div
            key={idx}
            className="bg-dark-900 rounded-lg border border-dark-700 p-4 hover:border-cyan-500 transition-colors"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-cyan-400">
                  {aircraft.callsign?.trim() || 'Unknown'}
                </h3>
                <p className="text-sm text-dark-400">{aircraft.type || 'Unknown Type'}</p>
              </div>
              <span className="text-2xl">🛩️</span>
            </div>

            <div className="space-y-2 text-sm">
              {aircraft.reg && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Registration:</span>
                  <span className="text-white font-mono">{aircraft.reg}</span>
                </div>
              )}
              {aircraft.hex && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Hex ID:</span>
                  <span className="text-white font-mono">{aircraft.hex}</span>
                </div>
              )}
              {aircraft.lat && aircraft.lon && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Position:</span>
                  <span className="text-white font-mono">
                    {aircraft.lat.toFixed(4)}, {aircraft.lon.toFixed(4)}
                  </span>
                </div>
              )}
              {aircraft.alt_baro && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Altitude:</span>
                  <span className="text-white font-mono">{aircraft.alt_baro} ft</span>
                </div>
              )}
              {aircraft.gs && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Ground Speed:</span>
                  <span className="text-white font-mono">{aircraft.gs} knots</span>
                </div>
              )}
              {aircraft.track && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Track:</span>
                  <span className="text-white font-mono">{aircraft.track}°</span>
                </div>
              )}
              {aircraft.squawk && (
                <div className="flex justify-between">
                  <span className="text-dark-400">Squawk:</span>
                  <span className="text-white font-mono">{aircraft.squawk}</span>
                </div>
              )}
            </div>

            {aircraft.seen_pos && (
              <div className="mt-3 pt-3 border-t border-dark-700">
                <p className="text-xs text-dark-500">Last seen {aircraft.seen_pos}s ago</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-8 text-center">
          <p className="text-dark-400">No {tab} aircraft currently tracked</p>
        </div>
      )}
    </div>
  );
}
