# World Monitor — Three-Tier Intelligence Dashboard System

A real-time geopolitical intelligence dashboard with AI-powered analysis, live tracking, and multi-source data aggregation.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Mobile App (Expo)                         │
│            (Already built - connects to backend)             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              Frontend Web Dashboard (React)                  │
│                    Port: 3001                                │
│  • Interactive map with events, aircraft, ships             │
│  • News feed with AI translations                           │
│  • Live webcam feeds from hotspot regions                   │
│  • System monitoring and status                             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│          Backend Server (Node.js + Express)                 │
│                    Port: 3000                                │
│  • REST API for all data sources                            │
│  • PostgreSQL database                                       │
│  • Ollama integration (gemma 2b)                            │
│  • Real-time data fetchers                                  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              External Data Sources                           │
│  • Airplanes.live API (military & civilian aircraft)        │
│  • RSS News Feeds (BBC, Reuters, Al Jazeera, etc.)         │
│  • AIS Ship Tracking (military vessels)                     │
│  • Public Webcams (strategic locations)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              Ollama Server (Remote)                          │
│           http://192.168.8.138:11434                        │
│  • Model: gemma 2b                                          │
│  • Functions:                                               │
│    - Generate strategic briefings                           │
│    - Analyze geopolitical events                            │
│    - Translate news to English                              │
│    - Answer intelligence queries                            │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

```
/home/ubuntu/
├── worldmonitor-backend/          # Node.js + Express backend
│   ├── src/
│   │   ├── index.ts              # Main server file
│   │   ├── db/
│   │   │   ├── index.ts          # Database connection
│   │   │   └── schema.ts         # Drizzle ORM schema
│   │   └── services/
│   │       ├── ollama.ts         # Ollama integration
│   │       ├── newsFetcher.ts    # News feed fetcher
│   │       ├── aircraftTracker.ts # Aircraft tracking
│   │       ├── shipTracker.ts    # Ship tracking
│   │       └── webcamService.ts  # Webcam management
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── worldmonitor-frontend/         # React + TypeScript frontend
│   ├── src/
│   │   ├── App.tsx               # Main app component
│   │   ├── index.css             # Global styles
│   │   ├── services/
│   │   │   └── api.ts            # API client
│   │   └── components/
│   │       ├── MapDashboard.tsx  # Map & events
│   │       ├── NewsPanel.tsx     # News feed
│   │       ├── AircraftTracker.tsx # Aircraft tracking
│   │       ├── WebcamViewer.tsx  # Webcam feeds
│   │       └── SystemStatus.tsx  # System info
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
└── worldmonitor-mobile/           # Expo React Native app
    └── (Already built and deployed)
```

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL (for backend database)
- Ollama server running at `http://192.168.8.137:11434` with gemma 2b model

### 1. Backend Server Setup

```bash
cd /home/ubuntu/worldmonitor-backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# DATABASE_URL=postgresql://user:password@localhost:5432/worldmonitor
# OLLAMA_URL=http://192.168.8.137:11434
# OLLAMA_MODEL=gemma:2b

# Build TypeScript
npm run build

# Start server (development)
npm run dev

# Or start production build
npm run start
```

**Backend runs on:** `http://localhost:3000`

### 2. Frontend Dashboard Setup

```bash
cd /home/ubuntu/worldmonitor-frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env if needed
# VITE_API_URL=http://localhost:3000/api

# Start development server
npm run dev

# Or build for production
npm run build
npm run preview
```

**Frontend runs on:** `http://localhost:3001`

### 3. Mobile App

The mobile app is already built and available at `/home/ubuntu/worldmonitor-mobile`.

To run it:
```bash
cd /home/ubuntu/worldmonitor-mobile
npm run dev
# Scan QR code with Expo Go on your device
```

## API Endpoints

### Events
- `GET /api/events` — Get all events
- `GET /api/events/:id` — Get event by ID
- `POST /api/events` — Create new event

### News
- `GET /api/news` — Get all news articles
- `GET /api/news/breaking` — Get breaking news only
- `POST /api/news/fetch` — Fetch latest news from all sources

### Aircraft
- `GET /api/aircraft/military` — Get military aircraft
- `GET /api/aircraft/interesting` — Get interesting/private aircraft

### Ships
- `GET /api/ships/military` — Get military vessels

### Webcams
- `GET /api/webcams` — Get all webcams
- `GET /api/webcams/near?lat=X&lon=Y&radius=Z` — Get webcams near location

### System
- `GET /api/system/info` — Get system information
- `GET /health` — Health check

## Key Features

### 1. Real-Time Event Tracking
- Conflict zones, military bases, nuclear sites, pipelines
- Severity levels: CRITICAL, HIGH, MEDIUM, LOW
- Geographic coordinates and region classification
- Metadata and source attribution

### 2. Live News Feed
- Multi-source aggregation (BBC, Reuters, Al Jazeera, CNN, Bloomberg, DW)
- AI-powered translation to English via Ollama
- Breaking news detection
- Category classification (military, conflict, geopolitical, disaster, economy, tech)
- Region extraction

### 3. Aircraft Tracking
- Military aircraft monitoring via airplanes.live API
- Interesting/private aircraft tracking
- Real-time position, altitude, speed, heading
- Callsign, registration, aircraft type
- Squawk code monitoring

### 4. Ship Tracking
- Military vessel monitoring
- Real-time AIS data
- Speed, course, destination
- Naval activity detection

### 5. Live Webcams
- Strategic location webcams from conflict zones
- Hotspot regions (Middle East, Eastern Europe, Asia-Pacific)
- Category filtering (military, conflict, port, airport, city)
- Active availability checking

### 6. AI Analysis (via Ollama)
- Strategic briefing generation
- Event threat assessment
- News translation to English
- Intelligence query answering

## Configuration

### Environment Variables

**Backend (.env)**
```
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/worldmonitor
OLLAMA_URL=http://192.168.8.137:11434
OLLAMA_MODEL=gemma:2b
AIRPLANES_LIVE_API=https://api.airplanes.live/v2
CORS_ORIGIN=http://localhost:3001,http://localhost:8081
LOG_LEVEL=debug
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3000/api
```

## Database Schema

The backend uses Drizzle ORM with PostgreSQL. Key tables:

- `events` — Geopolitical events and conflicts
- `news_articles` — News from all sources
- `aircraft` — Military and interesting aircraft
- `ships` — Military vessels
- `webcam_feeds` — Strategic webcam locations
- `briefings` — AI-generated briefings
- `notifications` — User alerts
- `data_source_status` — Source health monitoring

## Development

### Building

```bash
# Backend
cd worldmonitor-backend
npm run build

# Frontend
cd worldmonitor-frontend
npm run build
```

### Testing

```bash
# Backend
cd worldmonitor-backend
npm test

# Frontend
cd worldmonitor-frontend
npm test
```

### Linting

```bash
# Backend
cd worldmonitor-backend
npm run lint

# Frontend
cd worldmonitor-frontend
npm run lint
```

## Deployment

### Production Backend

```bash
cd /home/ubuntu/worldmonitor-backend

# Build
npm run build

# Set environment variables
export NODE_ENV=production
export DATABASE_URL=postgresql://...
export OLLAMA_URL=http://192.168.8.137:11434

# Start
npm run start
```

### Production Frontend

```bash
cd /home/ubuntu/worldmonitor-frontend

# Build
npm run build

# Serve dist folder with a web server
# Example with Python:
cd dist
python3 -m http.server 3001
```

## Monitoring

### Health Checks

```bash
# Backend health
curl http://localhost:3000/health

# System info
curl http://localhost:3000/api/system/info
```

### Logs

- Backend: Check console output or configure logging service
- Frontend: Browser DevTools console
- Database: PostgreSQL logs

## Troubleshooting

### Ollama Connection Issues
- Verify Ollama is running: `curl http://192.168.8.138:11434/api/tags`
- Check firewall rules
- Ensure gemma 2b model is installed

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists and user has permissions

### API CORS Issues
- Update CORS_ORIGIN in backend .env
- Restart backend server

### Frontend Can't Connect to Backend
- Verify backend is running on port 3000
- Check VITE_API_URL in frontend .env
- Check browser console for errors

## Performance Optimization

- Aircraft and ship data refreshes every 30 seconds
- News fetches every 60 seconds
- Webcam availability checks on demand
- Database queries use indexes
- Frontend implements lazy loading

## Security Considerations

- Use HTTPS in production
- Implement authentication/authorization
- Validate all API inputs
- Use environment variables for sensitive data
- Implement rate limiting
- Keep dependencies updated

## Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] User authentication and accounts
- [ ] Custom alerts and notifications
- [ ] Historical data analysis
- [ ] Advanced threat modeling
- [ ] Integration with more data sources
- [ ] Mobile app backend sync
- [ ] Advanced analytics dashboard

## License

Proprietary - All rights reserved

## Support

For issues and questions, please refer to the system logs and API documentation.
