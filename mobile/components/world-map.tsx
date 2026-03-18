import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { WebView } from "react-native-webview";
import { MAP_EVENTS, type MapEvent } from "@/lib/data";

interface WorldMapProps {
  onEventPress?: (event: MapEvent) => void;
  enabledCategories?: string[];
}

function getMarkerColor(level: string): string {
  switch (level) {
    case "high": return "#f85149";
    case "elevated": return "#d29922";
    case "monitoring": return "#3fb950";
    case "nuclear": return "#a371f7";
    case "aircraft": return "#58a6ff";
    default: return "#8b949e";
  }
}

function getMarkerRadius(level: string): number {
  switch (level) {
    case "high": return 8;
    case "elevated": return 7;
    case "monitoring": return 6;
    default: return 5;
  }
}

export function WorldMap({ onEventPress, enabledCategories }: WorldMapProps) {
  const filteredEvents = enabledCategories
    ? MAP_EVENTS.filter((e) => enabledCategories.includes(e.category))
    : MAP_EVENTS;

  const markersJson = JSON.stringify(
    filteredEvents.map((e) => ({
      id: e.id,
      lat: e.lat,
      lng: e.lng,
      color: getMarkerColor(e.level),
      radius: getMarkerRadius(e.level),
      title: e.title,
      description: e.description,
      level: e.level,
      region: e.region,
      timestamp: e.timestamp,
    }))
  );

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body, #map { width: 100%; height: 100%; background: #0d1117; }
    .leaflet-container { background: #0d1117; }
    .leaflet-control-zoom { display: none; }
    .leaflet-control-attribution { display: none; }
    .custom-popup .leaflet-popup-content-wrapper {
      background: rgba(22,27,34,0.97);
      border: 0.5px solid #21262d;
      border-radius: 8px;
      color: #e6edf3;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }
    .custom-popup .leaflet-popup-tip { background: #161b22; }
    .custom-popup .leaflet-popup-close-button { color: #8b949e; font-size: 16px; }
    .popup-title { font-size: 13px; font-weight: 700; margin-bottom: 4px; color: #e6edf3; }
    .popup-desc { font-size: 11px; color: #8b949e; line-height: 1.4; margin-bottom: 6px; }
    .popup-meta { display: flex; gap: 10px; font-size: 10px; color: #8b949e; }
    .popup-level { display: inline-block; padding: 2px 6px; border-radius: 3px; font-size: 9px; font-weight: 700; letter-spacing: 1px; margin-bottom: 6px; }
    .pulse-ring {
      position: absolute;
      border-radius: 50%;
      animation: pulse 2s ease-out infinite;
    }
    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(2.5); opacity: 0; }
    }
  </style>
</head>
<body>
<div id="map"></div>
<script>
  const markers = ${markersJson};

  const map = L.map('map', {
    center: [20, 15],
    zoom: 2,
    zoomControl: false,
    attributionControl: false,
    minZoom: 1,
    maxZoom: 10,
  });

  // Dark tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  // Add markers
  markers.forEach(function(m) {
    const levelColors = {
      high: '#f85149',
      elevated: '#d29922',
      monitoring: '#3fb950',
      nuclear: '#a371f7',
      aircraft: '#58a6ff',
    };
    const color = levelColors[m.level] || '#8b949e';
    
    const svgIcon = L.divIcon({
      html: '<div style="position:relative;width:' + (m.radius*2+8) + 'px;height:' + (m.radius*2+8) + 'px;">' +
            '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:' + (m.radius*2+8) + 'px;height:' + (m.radius*2+8) + 'px;border-radius:50%;background:' + color + '33;' + (m.level === "high" ? 'animation:pulse 2s ease-out infinite;' : '') + '"></div>' +
            '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:' + (m.radius*2) + 'px;height:' + (m.radius*2) + 'px;border-radius:50%;background:' + color + ';box-shadow:0 0 6px ' + color + '88;"></div>' +
            '</div>',
      className: '',
      iconSize: [m.radius*2+8, m.radius*2+8],
      iconAnchor: [(m.radius+4), (m.radius+4)],
    });

    const levelLabel = m.level.toUpperCase();
    const popup = L.popup({ className: 'custom-popup', maxWidth: 240 })
      .setContent(
        '<div class="popup-level" style="background:' + color + '22;color:' + color + ';border:1px solid ' + color + '">' + levelLabel + '</div>' +
        '<div class="popup-title">' + m.title + '</div>' +
        '<div class="popup-desc">' + m.description + '</div>' +
        '<div class="popup-meta"><span>🌍 ' + m.region + '</span><span>🕐 ' + m.timestamp + '</span></div>'
      );

    L.marker([m.lat, m.lng], { icon: svgIcon })
      .bindPopup(popup)
      .addTo(map);
  });
</script>
</body>
</html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ html }}
        style={styles.webview}
        scrollEnabled={false}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={["*"]}
        mixedContentMode="always"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
  webview: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
});
