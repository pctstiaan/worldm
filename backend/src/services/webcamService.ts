import axios from "axios";

interface WebcamFeed {
  id: string;
  name: string;
  url: string;
  latitude: number;
  longitude: number;
  region: string;
  category: string; // military, conflict, port, airport, city
  isActive: boolean;
  lastChecked?: Date;
}

// Curated list of publicly available webcams in conflict/strategic regions
const STRATEGIC_WEBCAMS: WebcamFeed[] = [
  // Middle East
  {
    id: "webcam_beirut_1",
    name: "Beirut Skyline",
    url: "https://www.earthcam.com/world/lebanon/beirut/",
    latitude: 33.8886,
    longitude: 35.4955,
    region: "Middle East",
    category: "conflict",
    isActive: true,
  },
  {
    id: "webcam_gaza_1",
    name: "Gaza Border",
    url: "https://www.earthcam.com/world/palestine/gaza/",
    latitude: 31.9254,
    longitude: 34.2821,
    region: "Middle East",
    category: "conflict",
    isActive: true,
  },
  {
    id: "webcam_tehran_1",
    name: "Tehran City Center",
    url: "https://www.earthcam.com/world/iran/tehran/",
    latitude: 35.6892,
    longitude: 51.389,
    region: "Middle East",
    category: "military",
    isActive: true,
  },

  // Eastern Europe
  {
    id: "webcam_kyiv_1",
    name: "Kyiv Maidan",
    url: "https://www.earthcam.com/world/ukraine/kyiv/",
    latitude: 50.4501,
    longitude: 30.5234,
    region: "Eastern Europe",
    category: "conflict",
    isActive: true,
  },
  {
    id: "webcam_moscow_1",
    name: "Moscow Red Square",
    url: "https://www.earthcam.com/world/russia/moscow/",
    latitude: 55.7558,
    longitude: 37.6173,
    region: "Eastern Europe",
    category: "military",
    isActive: true,
  },

  // Asia-Pacific
  {
    id: "webcam_taipei_1",
    name: "Taipei 101",
    url: "https://www.earthcam.com/world/taiwan/taipei/",
    latitude: 25.0443,
    longitude: 121.5654,
    region: "Asia-Pacific",
    category: "conflict",
    isActive: true,
  },
  {
    id: "webcam_seoul_1",
    name: "Seoul City",
    url: "https://www.earthcam.com/world/southkorea/seoul/",
    latitude: 37.5665,
    longitude: 126.978,
    region: "Asia-Pacific",
    category: "military",
    isActive: true,
  },

  // Ports & Strategic Locations
  {
    id: "webcam_suez_1",
    name: "Suez Canal",
    url: "https://www.earthcam.com/world/egypt/suez/",
    latitude: 30.3753,
    longitude: 32.3269,
    region: "Middle East",
    category: "port",
    isActive: true,
  },
  {
    id: "webcam_strait_hormuz_1",
    name: "Strait of Hormuz",
    url: "https://www.earthcam.com/world/iran/hormuz/",
    latitude: 26.1552,
    longitude: 56.5164,
    region: "Middle East",
    category: "port",
    isActive: true,
  },
];

/**
 * Get all strategic webcams
 */
export function getAllWebcams(): WebcamFeed[] {
  return STRATEGIC_WEBCAMS;
}

/**
 * Get webcams for a specific region
 */
export function getWebcamsByRegion(region: string): WebcamFeed[] {
  return STRATEGIC_WEBCAMS.filter((cam) => cam.region === region);
}

/**
 * Get webcams near a location
 */
export function getWebcamsNearLocation(
  lat: number,
  lon: number,
  radiusKm: number = 50
): WebcamFeed[] {
  return STRATEGIC_WEBCAMS.filter((cam) => {
    const distance = Math.sqrt(Math.pow(cam.latitude - lat, 2) + Math.pow(cam.longitude - lon, 2));
    // Rough approximation: 1 degree ≈ 111 km
    return distance * 111 < radiusKm;
  });
}

/**
 * Get webcams by category
 */
export function getWebcamsByCategory(category: string): WebcamFeed[] {
  return STRATEGIC_WEBCAMS.filter((cam) => cam.category === category);
}

/**
 * Check webcam availability
 */
export async function checkWebcamAvailability(url: string): Promise<boolean> {
  try {
    const response = await axios.head(url, { timeout: 5000 });
    return response.status === 200;
  } catch (error) {
    console.error(`❌ Webcam check failed for ${url}:`, error);
    return false;
  }
}

/**
 * Get active webcams for an alert region
 */
export async function getActiveWebcamsForAlert(
  eventLat: number,
  eventLon: number,
  eventCategory: string
): Promise<WebcamFeed[]> {
  const nearbyWebcams = getWebcamsNearLocation(eventLat, eventLon, 100);

  // Filter by relevance to event category
  const relevantWebcams = nearbyWebcams.filter((cam) => {
    if (eventCategory === "conflict" && cam.category === "conflict") return true;
    if (eventCategory === "military" && (cam.category === "military" || cam.category === "port"))
      return true;
    if (eventCategory === "port" && cam.category === "port") return true;
    return false;
  });

  // Check availability
  const activeWebcams: WebcamFeed[] = [];
  for (const cam of relevantWebcams) {
    const isActive = await checkWebcamAvailability(cam.url);
    if (isActive) {
      activeWebcams.push(cam);
    }
  }

  return activeWebcams;
}

/**
 * Format webcam data for notification
 */
export function formatWebcamData(webcam: WebcamFeed): string {
  return `📹 ${webcam.name}\n📍 ${webcam.region}\n🔗 ${webcam.url}`;
}
