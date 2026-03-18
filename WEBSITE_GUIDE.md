# World Monitor Website - Quick Start Guide

Access and use the World Monitor web dashboard.

## 🌐 Accessing the Website

### Local Development
```
http://localhost:3001
```

### Production Server
```
http://yourdomain.com
https://yourdomain.com  (with SSL)
```

### API Endpoint
```
http://localhost:3000/api
```

---

## 📱 Dashboard Features

### 🗺️ Map Tab
- **Interactive world map** with real-time event markers
- **Color-coded layers**: Conflicts, military bases, nuclear sites, pipelines
- **Time filters**: 1h, 6h, 24h, 48h, 7d, All
- **DEFCON level indicator** with status badge
- **Recent high-alerts strip** showing latest events
- **Toggleable layers panel** to show/hide data categories

### 📰 News Tab
- **Live intelligence feed** from multiple sources
- **Source filters**: Al Jazeera, Reuters, BBC, CNN, Bloomberg
- **Category filters**: Politics, Military, Economics, Technology
- **Breaking news banner** for urgent updates
- **Full article modal** with detailed information
- **AI-translated content** to English

### 🛩️ Aircraft Tab
- **Real-time aircraft tracking** using airplanes.live API
- **Military and civilian aircraft** positions
- **Aircraft callsigns, types, altitudes**
- **Interactive markers** with detailed information
- **Altitude and speed data**
- **Flight path visualization**

### 📹 Webcams Tab
- **Live webcam feeds** from hotspot regions
- **Multiple camera angles** per location
- **Real-time status** of each camera
- **Region-based organization**
- **Full-screen viewing** option
- **Stream quality selection**

### 🎤 Voice Tab
- **Voice command input** - Click "Start Listening" to speak
- **Multi-language support** - 8 languages available
- **AI-powered responses** - Ollama gemma 2b model
- **Speech synthesis** - Hear responses read aloud
- **Example queries** - Pre-built questions to try
- **Transcript display** - See what was recognized
- **Response panel** - Read full AI response

**Example Voice Commands:**
- "What is the current DEFCON level?"
- "Show me recent events in Middle East"
- "Generate a strategic briefing"
- "What are the top threats?"
- "List military aircraft activity"
- "Translate latest news to English"

### ⚙️ System Tab
- **System health status** - CPU, memory, disk usage
- **Service status** - Backend, database, Ollama
- **Ollama connection** - AI model availability
- **Database status** - PostgreSQL connectivity
- **API health** - Backend responsiveness
- **System information** - Version, uptime, logs

---

## 🎯 Common Tasks

### Ask a Voice Question

1. Click the **🎤 Voice** tab
2. Select your preferred **Language**
3. Click **🎤 Start Listening**
4. Speak your question clearly
5. Click **⏹️ Stop Listening**
6. Wait for AI processing
7. Listen to the response or read it below

### View Real-Time Events

1. Click the **🗺️ Map** tab
2. Select a **time filter** (1h, 6h, 24h, etc.)
3. Toggle **layers** to show/hide categories
4. Click on event markers for details
5. View **recent high-alerts** at the bottom

### Read Latest News

1. Click the **📰 News** tab
2. Select **sources** you want to follow
3. Choose **categories** of interest
4. Read the **breaking news banner** at top
5. Click articles to see full details
6. View **AI translations** to English

### Track Aircraft

1. Click the **🛩️ Aircraft** tab
2. View real-time **aircraft positions** on map
3. Click markers for **flight details**
4. See **callsigns, types, altitudes**
5. Monitor **military and civilian** traffic

### Watch Live Webcams

1. Click the **📹 Webcams** tab
2. Select a **region** with active situation
3. View **live camera feeds**
4. Click for **full-screen** view
5. Adjust **stream quality** if needed

### Check System Status

1. Click the **⚙️ System** tab
2. View **service health** indicators
3. Check **Ollama AI** connection
4. Monitor **database** status
5. Review **API** responsiveness

---

## 🔧 Configuration

### Change API Endpoint

Edit the API URL in browser console:
```javascript
// In browser DevTools Console
localStorage.setItem('apiUrl', 'http://your-server:3000');
location.reload();
```

### Adjust Refresh Intervals

Settings are in the **System** tab:
- Map refresh: 30s (default)
- News refresh: 5m (default)
- Aircraft refresh: 10s (default)

### Enable/Disable Notifications

In **Settings**:
- Toggle notification alerts
- Set alert severity level
- Choose notification sound

---

## 🌍 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Excellent support |
| Safari | ✅ Full | iOS 13+ |
| Edge | ✅ Full | Chromium-based |
| Mobile Safari | ⚠️ Limited | Use mobile app instead |

---

## 🚀 Performance Tips

### For Faster Loading
1. **Clear browser cache**: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
2. **Disable unused layers**: Toggle off unused data categories
3. **Use shorter time filters**: 1h or 6h instead of 7d
4. **Close unused tabs**: Reduces memory usage

### For Better Voice Recognition
1. **Use a quiet environment**
2. **Speak clearly and slowly**
3. **Use English** for best accuracy
4. **Keep microphone close** but not touching

### For Smooth Map Interaction
1. **Zoom in gradually** rather than large jumps
2. **Pan smoothly** across the map
3. **Disable animations** if experiencing lag
4. **Use Chrome** for best performance

---

## ⚠️ Troubleshooting

### Website Won't Load

**Solution:**
```bash
# Check if backend is running
curl http://localhost:3000/health

# Check if frontend is running
curl http://localhost/

# Check browser console for errors
# Press F12 to open DevTools
```

### Voice Commands Not Working

**Solution:**
1. Check microphone permissions in browser settings
2. Verify Ollama server is running
3. Check System tab for Ollama connection status
4. Try refreshing the page

### Map Not Showing Events

**Solution:**
1. Check that layers are enabled
2. Verify time filter is set correctly
3. Ensure aircraft API is accessible
4. Check backend logs: `journalctl -u worldmonitor-backend.service -f`

### Slow Performance

**Solution:**
1. Close other browser tabs
2. Clear browser cache
3. Disable animations in settings
4. Use a shorter time filter
5. Check system resources: `top` or `htop`

### API Connection Error

**Solution:**
```bash
# Test backend connectivity
curl http://localhost:3000/api/system/info

# Check backend status
sudo systemctl status worldmonitor-backend.service

# View backend logs
journalctl -u worldmonitor-backend.service -n 50
```

---

## 📊 Data Sources

The World Monitor dashboard pulls data from:

| Source | Data | Update Frequency |
|--------|------|------------------|
| airplanes.live | Aircraft positions | 10 seconds |
| RSS Feeds | News articles | 5 minutes |
| AIS APIs | Ship locations | 30 seconds |
| Webcam APIs | Live streams | Real-time |
| Ollama AI | Analysis & briefings | On-demand |

---

## 🔐 Security

### Browser Security
- All data is encrypted in transit (HTTPS)
- No personal data is stored locally
- Cookies are session-only
- Third-party scripts are minimized

### API Security
- API requests use authentication tokens
- Rate limiting is enabled
- CORS is configured for allowed domains
- SQL injection protection is active

### Data Privacy
- No user tracking
- No analytics collection
- No data sharing with third parties
- Local storage is encrypted

---

## 💡 Tips & Tricks

### Keyboard Shortcuts
- **F12**: Open DevTools
- **Ctrl+K**: Focus search (if available)
- **Esc**: Close modals
- **Space**: Pause/resume animations

### Voice Command Tips
- Use complete sentences for better recognition
- Speak naturally, not robotic
- Pause between sentences
- Repeat if not understood first time

### Map Navigation
- **Scroll**: Zoom in/out
- **Drag**: Pan the map
- **Double-click**: Zoom to location
- **Right-click**: Context menu

### Mobile Access
- Use the **World Monitor mobile app** for better experience
- Website works on mobile but app is optimized
- Download from App Store or Google Play
- Scan QR code in System tab

---

## 📞 Support

### Getting Help
1. Check the **System** tab for status
2. Review **browser console** (F12) for errors
3. Check **backend logs**: `journalctl -u worldmonitor-backend.service -f`
4. Restart services: `sudo systemctl restart worldmonitor-backend.service`

### Reporting Issues
Include:
- Browser and version
- Steps to reproduce
- Error messages (from console)
- System information (from System tab)

---

## 🎓 Learning Resources

- **Ollama Documentation**: https://ollama.ai
- **Web APIs**: https://developer.mozilla.org/en-US/docs/Web/API
- **React Documentation**: https://react.dev
- **Nginx Documentation**: https://nginx.org/en/docs/

---

**Last Updated**: March 2026
**Version**: 1.0.0
