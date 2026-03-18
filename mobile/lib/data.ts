// ─── Types ───────────────────────────────────────────────────────────────────

export type AlertLevel = "high" | "elevated" | "monitoring" | "base" | "nuclear" | "aircraft";
export type EventCategory = "conflict" | "military" | "nuclear" | "pipeline" | "infrastructure" | "disaster";
export type NewsCategory = "all" | "military" | "geopolitical" | "conflict" | "disaster" | "economy" | "tech";
export type RiskLevel = "CRIT" | "HIGH" | "MED" | "LOW";
export type TrendDirection = "escalating" | "stable" | "de-escalating";

export interface MapEvent {
  id: string;
  lat: number;
  lng: number;
  title: string;
  description: string;
  level: AlertLevel;
  category: EventCategory;
  timestamp: string;
  region: string;
}

export interface NewsItem {
  id: string;
  source: string;
  sourceColor: string;
  headline: string;
  summary: string;
  category: NewsCategory;
  region: string;
  timestamp: string;
  isBreaking?: boolean;
}

export interface TheaterPosture {
  id: string;
  name: string;
  risk: RiskLevel;
  trend: TrendDirection;
  air: number;
  sea: number;
  ground: number;
  details: string;
}

export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  category: "stock" | "commodity" | "crypto" | "forex";
  sparkline: number[];
}

// ─── Mock Map Events ─────────────────────────────────────────────────────────

export const MAP_EVENTS: MapEvent[] = [
  {
    id: "1",
    lat: 33.3152,
    lng: 44.3661,
    title: "Baghdad — Military Activity",
    description: "Increased drone activity reported near Baghdad International Airport. Multiple UAVs intercepted.",
    level: "high",
    category: "military",
    timestamp: "2h ago",
    region: "Middle East",
  },
  {
    id: "2",
    lat: 50.4501,
    lng: 30.5234,
    title: "Kyiv — Air Defense Active",
    description: "Ukrainian air defense systems engaged multiple ballistic missile threats overnight.",
    level: "high",
    category: "conflict",
    timestamp: "4h ago",
    region: "Eastern Europe",
  },
  {
    id: "3",
    lat: 35.6762,
    lng: 139.6503,
    title: "Tokyo — DPRK Missile Alert",
    description: "J-Alert issued for northern Japan following DPRK ballistic missile launch.",
    level: "elevated",
    category: "military",
    timestamp: "6h ago",
    region: "Asia-Pacific",
  },
  {
    id: "4",
    lat: 23.8859,
    lng: 45.0792,
    title: "Riyadh — Houthi Drone Intercept",
    description: "Saudi air defenses intercepted 3 Houthi drones targeting infrastructure.",
    level: "elevated",
    category: "conflict",
    timestamp: "8h ago",
    region: "Middle East",
  },
  {
    id: "5",
    lat: 1.3521,
    lng: 103.8198,
    title: "South China Sea — Naval Patrol",
    description: "PLA Navy vessels conducting exercises near disputed Spratly Islands.",
    level: "monitoring",
    category: "military",
    timestamp: "12h ago",
    region: "Asia-Pacific",
  },
  {
    id: "6",
    lat: 35.9078,
    lng: 127.7669,
    title: "Korean Peninsula — DMZ Incident",
    description: "Minor incursion reported at the DMZ. Situation under monitoring.",
    level: "monitoring",
    category: "conflict",
    timestamp: "1d ago",
    region: "Asia-Pacific",
  },
  {
    id: "7",
    lat: 15.5527,
    lng: 32.5324,
    title: "Sudan — Conflict Escalation",
    description: "RSF and SAF forces clashing in Khartoum suburbs. Civilian evacuations ongoing.",
    level: "high",
    category: "conflict",
    timestamp: "3h ago",
    region: "Africa",
  },
  {
    id: "8",
    lat: 3.8480,
    lng: 11.5021,
    title: "Cameroon — Infrastructure Attack",
    description: "Oil pipeline sabotage in the Niger Delta region. Production halted.",
    level: "elevated",
    category: "pipeline",
    timestamp: "1d ago",
    region: "Africa",
  },
  {
    id: "9",
    lat: 55.7558,
    lng: 37.6173,
    title: "Moscow — Military Movement",
    description: "Large military convoy movements observed on satellite imagery near Voronezh.",
    level: "monitoring",
    category: "military",
    timestamp: "6h ago",
    region: "Eastern Europe",
  },
  {
    id: "10",
    lat: 31.7683,
    lng: 35.2137,
    title: "Jerusalem — Security Alert",
    description: "IDF on heightened alert following intelligence reports of planned attack.",
    level: "elevated",
    category: "conflict",
    timestamp: "5h ago",
    region: "Middle East",
  },
  {
    id: "11",
    lat: 37.9838,
    lng: 23.7275,
    title: "Athens — NATO Exercise",
    description: "NATO naval exercise DYNAMIC MANTA underway in Mediterranean.",
    level: "base",
    category: "military",
    timestamp: "2d ago",
    region: "Europe",
  },
  {
    id: "12",
    lat: 25.2048,
    lng: 55.2708,
    title: "Dubai — Nuclear Monitoring",
    description: "Barakah NPP Unit 4 at full operational capacity. Routine monitoring.",
    level: "nuclear",
    category: "nuclear",
    timestamp: "1d ago",
    region: "Middle East",
  },
];

// ─── Mock News ────────────────────────────────────────────────────────────────

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "n1",
    source: "Al Jazeera",
    sourceColor: "#FF6B00",
    headline: "Missiles and drones intercepted in Gulf countries after Iran's president announced halt",
    summary: "Multiple air defense systems across the Gulf region were activated following a series of drone and missile launches. Saudi Arabia, UAE, and Kuwait reported successful interceptions.",
    category: "military",
    region: "Middle East",
    timestamp: "23 min ago",
    isBreaking: true,
  },
  {
    id: "n2",
    source: "Reuters",
    sourceColor: "#FF8000",
    headline: "Ukraine reports largest drone attack of 2026, Kyiv air defenses engage",
    summary: "Ukrainian officials confirmed a record number of Shahed-type drones were launched overnight. Air defense units shot down 47 of 52 drones before they reached populated areas.",
    category: "conflict",
    region: "Eastern Europe",
    timestamp: "1h ago",
  },
  {
    id: "n3",
    source: "Bloomberg",
    sourceColor: "#0066CC",
    headline: "Oil prices surge 4% amid Middle East escalation fears",
    summary: "Brent crude jumped to $94.20 per barrel as traders priced in supply disruption risks from the latest round of Middle East tensions. OPEC+ emergency meeting called.",
    category: "economy",
    region: "Global",
    timestamp: "2h ago",
  },
  {
    id: "n4",
    source: "BBC",
    sourceColor: "#BB1919",
    headline: "North Korea fires ballistic missile toward Sea of Japan",
    summary: "South Korea's Joint Chiefs of Staff confirmed the launch of what appears to be an intermediate-range ballistic missile. Japan issued J-Alert warnings for Hokkaido prefecture.",
    category: "military",
    region: "Asia-Pacific",
    timestamp: "3h ago",
  },
  {
    id: "n5",
    source: "CNN",
    sourceColor: "#CC0000",
    headline: "Sudan conflict: RSF forces advance on Port Sudan as ceasefire collapses",
    summary: "Rapid Support Forces have pushed into Port Sudan, the last major government stronghold, following the collapse of UN-brokered ceasefire talks in Cairo.",
    category: "conflict",
    region: "Africa",
    timestamp: "4h ago",
  },
  {
    id: "n6",
    source: "Reuters",
    sourceColor: "#FF8000",
    headline: "China conducts largest Taiwan Strait military exercise since 2023",
    summary: "PLA Eastern Theater Command announced live-fire drills encircling Taiwan. The exercises involve aircraft carriers, submarines, and amphibious assault vessels.",
    category: "military",
    region: "Asia-Pacific",
    timestamp: "5h ago",
  },
  {
    id: "n7",
    source: "Bloomberg",
    sourceColor: "#0066CC",
    headline: "S&P 500 falls 2.1% on geopolitical risk; safe-haven assets rally",
    summary: "US equities declined sharply as investors fled to gold, US Treasuries, and the Swiss franc. Gold touched $2,450/oz, its highest level in 18 months.",
    category: "economy",
    region: "Global",
    timestamp: "6h ago",
  },
  {
    id: "n8",
    source: "Al Jazeera",
    sourceColor: "#FF6B00",
    headline: "Magnitude 6.8 earthquake strikes Turkey-Syria border region",
    summary: "A powerful earthquake struck the border area between Turkey and Syria, causing building collapses in Hatay province. Emergency services deployed; casualty figures still emerging.",
    category: "disaster",
    region: "Middle East",
    timestamp: "7h ago",
  },
  {
    id: "n9",
    source: "BBC",
    sourceColor: "#BB1919",
    headline: "Russia deploys new hypersonic missile system to Kaliningrad",
    summary: "Satellite imagery analyzed by open-source intelligence groups confirms the deployment of Kinzhal hypersonic missiles to the Kaliningrad exclave, raising NATO concerns.",
    category: "military",
    region: "Eastern Europe",
    timestamp: "8h ago",
  },
  {
    id: "n10",
    source: "CNN",
    sourceColor: "#CC0000",
    headline: "AI-powered cyberattack targets European power grid infrastructure",
    summary: "A sophisticated cyberattack using AI-generated malware targeted electrical grid control systems in Germany, France, and Poland. Backup systems prevented widespread outages.",
    category: "tech",
    region: "Europe",
    timestamp: "10h ago",
  },
];

// ─── Theater Posture ──────────────────────────────────────────────────────────

export const THEATER_POSTURES: TheaterPosture[] = [
  {
    id: "t1",
    name: "Iran Theater",
    risk: "CRIT",
    trend: "escalating",
    air: 4,
    sea: 2,
    ground: 3,
    details: "Elevated IRGC activity. Proxy forces active in Iraq, Yemen, Lebanon.",
  },
  {
    id: "t2",
    name: "Ukraine Front",
    risk: "HIGH",
    trend: "stable",
    air: 5,
    sea: 1,
    ground: 5,
    details: "Active front lines across 1,200km. Daily artillery exchanges continue.",
  },
  {
    id: "t3",
    name: "Taiwan Strait",
    risk: "HIGH",
    trend: "escalating",
    air: 3,
    sea: 4,
    ground: 0,
    details: "PLA exercises ongoing. US carrier strike group repositioned.",
  },
  {
    id: "t4",
    name: "Korean Peninsula",
    risk: "MED",
    trend: "escalating",
    air: 2,
    sea: 1,
    ground: 2,
    details: "DPRK missile tests increasing frequency. ROK-US exercises ongoing.",
  },
  {
    id: "t5",
    name: "Sahel Region",
    risk: "MED",
    trend: "stable",
    air: 0,
    sea: 0,
    ground: 3,
    details: "Multiple insurgent groups active. French forces withdrawn.",
  },
  {
    id: "t6",
    name: "South China Sea",
    risk: "MED",
    trend: "stable",
    air: 2,
    sea: 3,
    ground: 0,
    details: "Territorial disputes ongoing. ASEAN diplomatic efforts underway.",
  },
];

// ─── Country Risk Index ───────────────────────────────────────────────────────

export interface CountryRisk {
  rank: number;
  country: string;
  flag: string;
  score: number;
  change: number;
  primaryRisk: string;
}

export const COUNTRY_RISK: CountryRisk[] = [
  { rank: 1, country: "Sudan", flag: "🇸🇩", score: 94, change: +3, primaryRisk: "Civil War" },
  { rank: 2, country: "Yemen", flag: "🇾🇪", score: 91, change: 0, primaryRisk: "Armed Conflict" },
  { rank: 3, country: "Syria", flag: "🇸🇾", score: 88, change: -2, primaryRisk: "Instability" },
  { rank: 4, country: "Ukraine", flag: "🇺🇦", score: 87, change: +1, primaryRisk: "War" },
  { rank: 5, country: "Myanmar", flag: "🇲🇲", score: 83, change: +2, primaryRisk: "Civil War" },
  { rank: 6, country: "Haiti", flag: "🇭🇹", score: 81, change: +4, primaryRisk: "Gang Violence" },
  { rank: 7, country: "Somalia", flag: "🇸🇴", score: 79, change: -1, primaryRisk: "Al-Shabaab" },
  { rank: 8, country: "Iraq", flag: "🇮🇶", score: 76, change: +2, primaryRisk: "Militia Activity" },
  { rank: 9, country: "Libya", flag: "🇱🇾", score: 74, change: 0, primaryRisk: "Fragmentation" },
  { rank: 10, country: "Mali", flag: "🇲🇱", score: 72, change: -1, primaryRisk: "Insurgency" },
];

// ─── Market Data ──────────────────────────────────────────────────────────────

export const MARKET_ITEMS: MarketItem[] = [
  {
    id: "m1",
    symbol: "SPX",
    name: "S&P 500",
    price: 5124.32,
    change: -108.42,
    changePercent: -2.07,
    category: "stock",
    sparkline: [5280, 5265, 5240, 5220, 5200, 5180, 5160, 5145, 5130, 5124],
  },
  {
    id: "m2",
    symbol: "NDX",
    name: "NASDAQ 100",
    price: 17842.15,
    change: -412.33,
    changePercent: -2.26,
    category: "stock",
    sparkline: [18300, 18250, 18180, 18100, 18050, 17980, 17920, 17880, 17855, 17842],
  },
  {
    id: "m3",
    symbol: "WTI",
    name: "Crude Oil",
    price: 94.18,
    change: +3.62,
    changePercent: +4.00,
    category: "commodity",
    sparkline: [90.5, 91.2, 91.8, 92.4, 92.9, 93.2, 93.6, 93.9, 94.1, 94.18],
  },
  {
    id: "m4",
    symbol: "XAU",
    name: "Gold",
    price: 2448.70,
    change: +42.30,
    changePercent: +1.76,
    category: "commodity",
    sparkline: [2406, 2410, 2415, 2420, 2428, 2432, 2438, 2442, 2446, 2448],
  },
  {
    id: "m5",
    symbol: "BTC",
    name: "Bitcoin",
    price: 68420.00,
    change: -1840.00,
    changePercent: -2.62,
    category: "crypto",
    sparkline: [70500, 70200, 69800, 69400, 69100, 68900, 68700, 68600, 68500, 68420],
  },
  {
    id: "m6",
    symbol: "ETH",
    name: "Ethereum",
    price: 3284.50,
    change: -98.20,
    changePercent: -2.90,
    category: "crypto",
    sparkline: [3400, 3385, 3370, 3355, 3340, 3325, 3310, 3300, 3290, 3284],
  },
  {
    id: "m7",
    symbol: "EUR/USD",
    name: "Euro / Dollar",
    price: 1.0842,
    change: -0.0031,
    changePercent: -0.28,
    category: "forex",
    sparkline: [1.0875, 1.0870, 1.0865, 1.0860, 1.0858, 1.0855, 1.0852, 1.0849, 1.0845, 1.0842],
  },
  {
    id: "m8",
    symbol: "XNG",
    name: "Natural Gas",
    price: 2.84,
    change: +0.12,
    changePercent: +4.41,
    category: "commodity",
    sparkline: [2.72, 2.73, 2.74, 2.76, 2.78, 2.79, 2.81, 2.82, 2.83, 2.84],
  },
];

// ─── DEFCON Levels ────────────────────────────────────────────────────────────

export const DEFCON_INFO = {
  level: 3,
  label: "DEFCON 3",
  description: "Air Force ready to mobilize in 15 minutes",
  color: "#d29922",
  bgColor: "#2d2200",
};

// ─── AI Brief ─────────────────────────────────────────────────────────────────

export const AI_WORLD_BRIEF = `Israeli forces escalated strikes and clashed with Hezbollah in eastern Lebanon, resulting in dozens of deaths. This intensified conflict marks a significant regional destabilization.

Simultaneously, Houthi forces launched a coordinated drone and missile barrage targeting Gulf state infrastructure. Saudi and Emirati air defenses intercepted the majority of projectiles, but energy infrastructure in Jizan sustained minor damage.

North Korea conducted its third ballistic missile test this month, with the projectile reaching an altitude of 550km before splashing down in the Sea of Japan. US Forces Korea placed on heightened alert.

In Eastern Europe, Russian forces continue grinding offensive operations along the Zaporizhzhia axis. Ukrainian counterattacks near Kherson have temporarily stabilized the southern front.

Global markets are reacting sharply to the multi-theater escalation, with oil surging past $94/barrel and gold approaching all-time highs. Risk-off sentiment is driving capital flows into traditional safe-haven assets.`;
