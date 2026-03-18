import axios from "axios";

const API_BASE_URL = "https://api.airplanes.live/v2";

interface AircraftData {
  hex: string;
  callsign?: string;
  reg?: string;
  type?: string;
  lat: number;
  lon: number;
  alt_baro?: number;
  gs?: number;
  track?: number;
  squawk?: string;
  seen_pos?: number;
  mil?: boolean;
  interesting?: boolean;
}

/**
 * Fetch military aircraft
 */
export async function fetchMilitaryAircraft(): Promise<AircraftData[]> {
  try {
    console.log("🛩️  Fetching military aircraft...");
    const response = await axios.get(`${API_BASE_URL}/mil`, { timeout: 10000 });
    const aircraft = response.data.ac || [];
    console.log(`✅ Found ${aircraft.length} military aircraft`);
    return aircraft;
  } catch (error) {
    console.error("❌ Failed to fetch military aircraft:", error);
    return [];
  }
}

/**
 * Fetch interesting/private aircraft
 */
export async function fetchInterestingAircraft(): Promise<AircraftData[]> {
  try {
    console.log("🛩️  Fetching interesting aircraft...");
    const response = await axios.get(`${API_BASE_URL}/pia`, { timeout: 10000 });
    const aircraft = response.data.ac || [];
    console.log(`✅ Found ${aircraft.length} interesting aircraft`);
    return aircraft;
  } catch (error) {
    console.error("❌ Failed to fetch interesting aircraft:", error);
    return [];
  }
}

/**
 * Fetch aircraft near a specific location
 */
export async function fetchAircraftNearLocation(
  lat: number,
  lon: number,
  radius: number = 250
): Promise<AircraftData[]> {
  try {
    console.log(`🛩️  Fetching aircraft near ${lat}, ${lon} (${radius}nm)...`);
    const response = await axios.get(`${API_BASE_URL}/point/${lat}/${lon}/${radius}`, {
      timeout: 10000,
    });
    const aircraft = response.data.ac || [];
    console.log(`✅ Found ${aircraft.length} aircraft`);
    return aircraft;
  } catch (error) {
    console.error("❌ Failed to fetch aircraft near location:", error);
    return [];
  }
}

/**
 * Fetch aircraft by callsign
 */
export async function fetchAircraftByCallsign(callsign: string): Promise<AircraftData[]> {
  try {
    const response = await axios.get(`${API_BASE_URL}/callsign/${callsign}`, { timeout: 10000 });
    return response.data.ac || [];
  } catch (error) {
    console.error("❌ Failed to fetch aircraft by callsign:", error);
    return [];
  }
}

/**
 * Fetch aircraft by hex ID
 */
export async function fetchAircraftByHex(hexId: string): Promise<AircraftData[]> {
  try {
    const response = await axios.get(`${API_BASE_URL}/hex/${hexId}`, { timeout: 10000 });
    return response.data.ac || [];
  } catch (error) {
    console.error("❌ Failed to fetch aircraft by hex:", error);
    return [];
  }
}

/**
 * Format aircraft data for display
 */
export function formatAircraftData(aircraft: AircraftData): string {
  const parts = [];

  if (aircraft.callsign) parts.push(`📞 Callsign: ${aircraft.callsign.trim()}`);
  if (aircraft.reg) parts.push(`📋 Registration: ${aircraft.reg}`);
  if (aircraft.type) parts.push(`✈️  Type: ${aircraft.type}`);
  if (aircraft.lat && aircraft.lon)
    parts.push(`📍 Position: ${aircraft.lat.toFixed(4)}, ${aircraft.lon.toFixed(4)}`);
  if (aircraft.alt_baro) parts.push(`📏 Altitude: ${aircraft.alt_baro} ft`);
  if (aircraft.gs) parts.push(`💨 Ground Speed: ${aircraft.gs} knots`);
  if (aircraft.track) parts.push(`🧭 Track: ${aircraft.track}°`);
  if (aircraft.squawk) parts.push(`📡 Squawk: ${aircraft.squawk}`);
  if (aircraft.seen_pos) parts.push(`⏱️  Last Seen: ${aircraft.seen_pos}s ago`);

  return parts.join("\n");
}

/**
 * Check if aircraft is in conflict zone
 */
export function isInConflictZone(
  lat: number,
  lon: number,
  conflictZones: Array<{ lat: number; lon: number; radius: number }>
): boolean {
  return conflictZones.some((zone) => {
    const distance = Math.sqrt(Math.pow(lat - zone.lat, 2) + Math.pow(lon - zone.lon, 2));
    return distance < zone.radius;
  });
}
