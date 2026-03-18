# World Monitor Mobile — Interface Design

## Brand & Color Palette

Dark-first intelligence dashboard aesthetic. Inspired by military/OSINT tools.

| Token | Light | Dark |
|-------|-------|------|
| `background` | `#0d1117` | `#0d1117` |
| `surface` | `#161b22` | `#161b22` |
| `primary` | `#00d4ff` | `#00d4ff` |
| `foreground` | `#e6edf3` | `#e6edf3` |
| `muted` | `#8b949e` | `#8b949e` |
| `border` | `#21262d` | `#21262d` |
| `success` | `#3fb950` | `#3fb950` |
| `warning` | `#d29922` | `#d29922` |
| `error` | `#f85149` | `#f85149` |

## Screen List

1. **Map** (Home) — Interactive world map with conflict/event layers
2. **News Feed** — Live news from global sources with category filters
3. **Intelligence** — AI insights, DEFCON level, strategic posture
4. **Markets** — Finance radar: stocks, commodities, crypto
5. **Settings** — App preferences, data refresh, notifications

## Primary Content & Functionality

### Map Screen
- Full-screen interactive map (react-native-maps or WebView with Leaflet)
- Layer toggles: Conflict Zones, Military Bases, Nuclear Sites, Pipelines
- Color-coded markers: High Alert (red), Elevated (orange), Monitoring (yellow)
- Time filter bar: 1h | 6h | 24h | 48h | 7d
- DEFCON badge in top-right corner
- Live dot indicator (green pulsing)
- Tap marker → bottom sheet with event details

### News Feed Screen
- Category filter chips: All | Military | Geopolitical | Disaster | Economy | Tech
- News cards with: source logo, headline, summary, timestamp, region tag
- Pull-to-refresh
- Source tabs: Al Jazeera, Reuters, BBC, CNN, Bloomberg
- Breaking news banner at top when active

### Intelligence Screen
- DEFCON level card (1–5 with color coding)
- AI World Brief — scrollable text summary
- Strategic Posture cards by theater (Iran, Ukraine, Asia-Pacific, etc.)
- Risk level chips: CRIT | HIGH | MED | LOW
- Trend indicators (stable / escalating / de-escalating)
- Country Intelligence Index — top 10 risk countries

### Markets Screen
- Market composite score card
- Tabs: Stocks | Commodities | Crypto | Forex
- Sparkline charts for key instruments
- Color-coded change indicators (green/red)
- Key indices: S&P 500, Oil (WTI), Gold, BTC

### Settings Screen
- Dark mode toggle (always dark by default)
- Data refresh interval
- Notification preferences
- About / version info

## Key User Flows

1. **Monitor global situation**: Open app → Map screen → See conflict markers → Tap marker → Read event detail sheet
2. **Read latest news**: Tap News tab → Filter by category → Scroll feed → Tap article → Read summary
3. **Check AI intelligence**: Tap Intelligence tab → Read World Brief → Check DEFCON → Review theater posture
4. **Check markets**: Tap Markets tab → View composite score → Browse commodities

## Layout Principles

- Dark background (#0d1117) always — no light mode for this app
- Monospace font for data/numbers (courier-like feel)
- Thin borders and subtle glows for active elements
- Tab bar: 5 tabs with icon + label
- Status bar: dark content on dark background
