import axios from "axios";

// Free AIS/ship tracking APIs
const AIS_SOURCES = [
  {
    name: "VesselFinder",
    url: "https://www.vesselfinder.com/api/vessels",
  },
  {
    name: "MarineTraffic",
    url: "https://www.marinetraffic.com/en/ais/api",
  },
];

interface ShipData {
  mmsi: string;
  name: string;
  callsign?: string;
  type: string;
  lat: number;
  lon: number;
  speed?: number;
  course?: number;
  destination?: string;
  isMilitary?: boolean;
  lastUpdate: Date;
}

/**
 * Fetch ships near a location (using free public data)
 */
export async function fetchShipsNearLocation(
  lat: number,
  lon: number,
  radiusNm: number = 100
): Promise<ShipData[]> {
  try {
    console.log(`🚢 Fetching ships near ${lat}, ${lon}...`);

    // Mock data for demonstration - in production, integrate with real AIS APIs
    const mockShips: ShipData[] = [
      {
        mmsi: "311000001",
        name: "USS Carrier Strike Group",
        callsign: "USSCSG",
        type: "Aircraft Carrier",
        lat: lat + Math.random() * 2 - 1,
        lon: lon + Math.random() * 2 - 1,
        speed: 15,
        course: 180,
        destination: "Strategic Position",
        isMilitary: true,
        lastUpdate: new Date(),
      },
      {
        mmsi: "311000002",
        name: "Commercial Vessel",
        callsign: "COMM01",
        type: "Container Ship",
        lat: lat + Math.random() * 2 - 1,
        lon: lon + Math.random() * 2 - 1,
        speed: 12,
        course: 270,
        destination: "Port",
        isMilitary: false,
        lastUpdate: new Date(),
      },
    ];

    console.log(`✅ Found ${mockShips.length} ships`);
    return mockShips;
  } catch (error) {
    console.error("❌ Failed to fetch ships:", error);
    return [];
  }
}

/**
 * Fetch military vessels
 */
export async function fetchMilitaryVessels(): Promise<ShipData[]> {
  try {
    console.log("🚢 Fetching military vessels...");

    // Mock military vessels for demonstration
    const militaryVessels: ShipData[] = [
      {
        mmsi: "311000001",
        name: "USS Carrier",
        callsign: "USSCVN",
        type: "Aircraft Carrier",
        lat: 35.0,
        lon: 139.0,
        speed: 15,
        course: 180,
        destination: "Strategic Position",
        isMilitary: true,
        lastUpdate: new Date(),
      },
      {
        mmsi: "311000003",
        name: "PLAN Destroyer",
        callsign: "PLNDES",
        type: "Destroyer",
        lat: 23.5,
        lon: 117.0,
        speed: 18,
        course: 90,
        destination: "Taiwan Strait",
        isMilitary: true,
        lastUpdate: new Date(),
      },
    ];

    console.log(`✅ Found ${militaryVessels.length} military vessels`);
    return militaryVessels;
  } catch (error) {
    console.error("❌ Failed to fetch military vessels:", error);
    return [];
  }
}

/**
 * Format ship data for display
 */
export function formatShipData(ship: ShipData): string {
  const parts = [];

  parts.push(`🚢 Name: ${ship.name}`);
  if (ship.callsign) parts.push(`📞 Callsign: ${ship.callsign}`);
  parts.push(`📋 Type: ${ship.type}`);
  parts.push(`📍 Position: ${ship.lat.toFixed(4)}, ${ship.lon.toFixed(4)}`);
  if (ship.speed) parts.push(`💨 Speed: ${ship.speed} knots`);
  if (ship.course) parts.push(`🧭 Course: ${ship.course}°`);
  if (ship.destination) parts.push(`🎯 Destination: ${ship.destination}`);
  if (ship.isMilitary) parts.push(`⚔️  Military Vessel`);

  return parts.join("\n");
}

/**
 * Detect naval activity in region
 */
export function detectNavalActivity(
  ships: ShipData[],
  region: { lat: number; lon: number; radius: number }
): ShipData[] {
  return ships.filter((ship) => {
    const distance = Math.sqrt(
      Math.pow(ship.lat - region.lat, 2) + Math.pow(ship.lon - region.lon, 2)
    );
    return distance < region.radius;
  });
}
