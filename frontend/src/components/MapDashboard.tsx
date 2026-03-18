import { useEffect, useState } from 'react';
import { eventsAPI, aircraftAPI, shipsAPI } from '../services/api';

export default function MapDashboard() {
  const [events, setEvents] = useState<any[]>([]);
  const [aircraft, setAircraft] = useState<any[]>([]);
  const [ships, setShips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [eventsRes, aircraftRes, shipsRes] = await Promise.all([
          eventsAPI.getAll(),
          aircraftAPI.getMilitary(),
          shipsAPI.getMilitary(),
        ]);

        setEvents(eventsRes.data);
        setAircraft(aircraftRes.data);
        setShips(shipsRes.data);
      } catch (error) {
        console.error('Failed to fetch map data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-dark-700 border-t-cyan-400 rounded-full mx-auto mb-4"></div>
          <p className="text-dark-400">Loading map data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Map Placeholder */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6 h-96 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-2">🗺️</p>
          <p className="text-dark-400">Interactive map will display here</p>
          <p className="text-sm text-dark-500 mt-2">Requires Leaflet integration</p>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
          <p className="text-dark-400 text-sm">Active Events</p>
          <p className="text-3xl font-bold text-cyan-400">{events.length}</p>
        </div>
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
          <p className="text-dark-400 text-sm">Military Aircraft</p>
          <p className="text-3xl font-bold text-cyan-400">{aircraft.length}</p>
        </div>
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
          <p className="text-dark-400 text-sm">Military Vessels</p>
          <p className="text-3xl font-bold text-cyan-400">{ships.length}</p>
        </div>
        <div className="bg-dark-900 rounded-lg border border-dark-700 p-4">
          <p className="text-dark-400 text-sm">DEFCON Level</p>
          <p className="text-3xl font-bold text-yellow-500">3</p>
        </div>
      </div>

      {/* Events List */}
      <div className="bg-dark-900 rounded-lg border border-dark-700 p-6">
        <h2 className="text-xl font-bold mb-4">Recent Events</h2>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {events.slice(0, 10).map((event) => (
            <div key={event.id} className="bg-dark-800 rounded p-3 border border-dark-700">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-cyan-400">{event.title}</h3>
                  <p className="text-sm text-dark-400 mt-1">{event.description}</p>
                  <div className="flex gap-2 mt-2 text-xs">
                    <span className="bg-dark-700 px-2 py-1 rounded">{event.category}</span>
                    <span className={`px-2 py-1 rounded ${
                      event.severity === 'critical' ? 'bg-red-900 text-red-200' :
                      event.severity === 'high' ? 'bg-orange-900 text-orange-200' :
                      'bg-yellow-900 text-yellow-200'
                    }`}>
                      {event.severity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
