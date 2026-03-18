import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { WorldMap } from "@/components/world-map";
import { MAP_EVENTS, DEFCON_INFO, type MapEvent, type AlertLevel } from "@/lib/data";

const TIME_FILTERS = ["1h", "6h", "24h", "48h", "7d", "All"];

const LAYER_ITEMS = [
  { id: "conflict", label: "CONFLICT ZONES", icon: "✕", enabled: true },
  { id: "military", label: "MILITARY BASES", icon: "⬡", enabled: true },
  { id: "nuclear", label: "NUCLEAR SITES", icon: "☢", enabled: false },
  { id: "pipeline", label: "PIPELINES", icon: "⚡", enabled: false },
  { id: "infrastructure", label: "INFRASTRUCTURE", icon: "⊞", enabled: false },
];

function getMarkerColor(level: AlertLevel): string {
  switch (level) {
    case "high": return "#f85149";
    case "elevated": return "#d29922";
    case "monitoring": return "#3fb950";
    case "nuclear": return "#a371f7";
    case "aircraft": return "#58a6ff";
    default: return "#8b949e";
  }
}

function DefconBadge({ level, color }: { level: number; color: string }) {
  return (
    <View style={[styles.defconBadge, { borderColor: color }]}>
      <Text style={[styles.defconText, { color }]}>DEFCON {level}</Text>
    </View>
  );
}

function LiveIndicator() {
  return (
    <View style={styles.liveIndicator}>
      <View style={styles.liveDot} />
      <Text style={styles.liveText}>LIVE</Text>
    </View>
  );
}

function EventDetailSheet({
  event,
  onClose,
}: {
  event: MapEvent | null;
  onClose: () => void;
}) {
  if (!event) return null;
  const markerColor = getMarkerColor(event.level);

  return (
    <Modal
      visible={!!event}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.detailSheet}>
          <View style={styles.detailHandle} />
          <View style={styles.detailHeader}>
            <View style={[styles.levelBadge, { backgroundColor: markerColor + "22", borderColor: markerColor }]}>
              <Text style={[styles.levelText, { color: markerColor }]}>
                {event.level.toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <IconSymbol name="xmark" size={18} color="#8b949e" />
            </TouchableOpacity>
          </View>
          <Text style={styles.detailTitle}>{event.title}</Text>
          <Text style={styles.detailDescription}>{event.description}</Text>
          <View style={styles.detailMeta}>
            <View style={styles.metaItem}>
              <IconSymbol name="globe" size={14} color="#8b949e" />
              <Text style={styles.metaText}>{event.region}</Text>
            </View>
            <View style={styles.metaItem}>
              <IconSymbol name="clock.fill" size={14} color="#8b949e" />
              <Text style={styles.metaText}>{event.timestamp}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

// Recent Events panel at the bottom
function RecentEventsPanel({ events, onEventPress }: { events: MapEvent[]; onEventPress: (e: MapEvent) => void }) {
  const highAlerts = events.filter((e) => e.level === "high").slice(0, 3);
  return (
    <View style={styles.recentPanel}>
      <Text style={styles.recentTitle}>RECENT HIGH ALERTS</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recentContent}>
        {highAlerts.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.recentCard}
            onPress={() => onEventPress(event)}
            activeOpacity={0.75}
          >
            <View style={[styles.recentDot, { backgroundColor: getMarkerColor(event.level) }]} />
            <View style={styles.recentCardContent}>
              <Text style={styles.recentCardTitle} numberOfLines={2}>{event.title}</Text>
              <Text style={styles.recentCardTime}>{event.timestamp}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const [selectedTime, setSelectedTime] = useState("24h");
  const [selectedEvent, setSelectedEvent] = useState<MapEvent | null>(null);
  const [showLayers, setShowLayers] = useState(false);
  const [layers, setLayers] = useState(LAYER_ITEMS);

  const toggleLayer = useCallback((id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l))
    );
  }, []);

  const enabledCategories = layers.filter((l) => l.enabled).map((l) => l.id);
  const filteredEvents = MAP_EVENTS.filter((e) => enabledCategories.includes(e.category));

  return (
    <View style={styles.container}>
      {/* Map fills the screen */}
      <WorldMap enabledCategories={enabledCategories} />

      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
        <View style={styles.topLeft}>
          <Text style={styles.appTitle}>WORLD MONITOR</Text>
          <LiveIndicator />
        </View>
        <DefconBadge level={DEFCON_INFO.level} color={DEFCON_INFO.color} />
      </View>

      {/* Time Filter */}
      <View style={[styles.timeFilterBar, { top: insets.top + 56 }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.timeFilterContent}>
          {TIME_FILTERS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.timeFilterBtn, selectedTime === t && styles.timeFilterBtnActive]}
              onPress={() => setSelectedTime(t)}
            >
              <Text style={[styles.timeFilterText, selectedTime === t && styles.timeFilterTextActive]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Layers Panel Toggle */}
      <TouchableOpacity
        style={[styles.layersToggle, { top: insets.top + 104 }]}
        onPress={() => setShowLayers(!showLayers)}
      >
        <IconSymbol name="slider.horizontal.3" size={18} color="#00d4ff" />
        <Text style={styles.layersToggleText}>LAYERS</Text>
      </TouchableOpacity>

      {/* Layers Panel */}
      {showLayers && (
        <View style={[styles.layersPanel, { top: insets.top + 104 }]}>
          <Text style={styles.layersPanelTitle}>LAYERS</Text>
          {layers.map((layer) => (
            <TouchableOpacity
              key={layer.id}
              style={styles.layerItem}
              onPress={() => toggleLayer(layer.id)}
            >
              <View style={[styles.layerCheckbox, layer.enabled && styles.layerCheckboxActive]}>
                {layer.enabled && <Text style={styles.layerCheckmark}>✓</Text>}
              </View>
              <Text style={styles.layerIcon}>{layer.icon}</Text>
              <Text style={[styles.layerLabel, layer.enabled && styles.layerLabelActive]}>
                {layer.label}
              </Text>
            </TouchableOpacity>
          ))}
          {/* Legend */}
          <View style={styles.legend}>
            <Text style={styles.legendTitle}>LEGEND</Text>
            <View style={styles.legendItems}>
              {[
                { color: "#f85149", label: "High Alert" },
                { color: "#d29922", label: "Elevated" },
                { color: "#3fb950", label: "Monitoring" },
                { color: "#a371f7", label: "Nuclear" },
              ].map((item) => (
                <View key={item.label} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                  <Text style={styles.legendItemLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Event Count Badge */}
      <View style={styles.eventCount}>
        <Text style={styles.eventCountText}>{filteredEvents.length} EVENTS</Text>
      </View>

      {/* Recent Events Panel */}
      <RecentEventsPanel events={filteredEvents} onEventPress={setSelectedEvent} />

      {/* Event Detail Sheet */}
      <EventDetailSheet event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: "rgba(13,17,23,0.9)",
    zIndex: 10,
  },
  topLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  appTitle: {
    color: "#e6edf3",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 2,
  },
  liveIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(63,185,80,0.15)",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 0.5,
    borderColor: "#3fb950",
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3fb950",
  },
  liveText: {
    color: "#3fb950",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
  },
  defconBadge: {
    borderWidth: 1.5,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "rgba(13,17,23,0.9)",
  },
  defconText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  timeFilterBar: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 10,
  },
  timeFilterContent: {
    paddingHorizontal: 12,
    gap: 6,
  },
  timeFilterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    backgroundColor: "rgba(22,27,34,0.9)",
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  timeFilterBtnActive: {
    backgroundColor: "rgba(0,212,255,0.15)",
    borderColor: "#00d4ff",
  },
  timeFilterText: {
    color: "#8b949e",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  timeFilterTextActive: {
    color: "#00d4ff",
  },
  layersToggle: {
    position: "absolute",
    left: 12,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(22,27,34,0.95)",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 0.5,
    borderColor: "#21262d",
    marginTop: 36,
  },
  layersToggleText: {
    color: "#00d4ff",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  layersPanel: {
    position: "absolute",
    left: 12,
    zIndex: 20,
    backgroundColor: "rgba(22,27,34,0.97)",
    borderRadius: 8,
    padding: 12,
    borderWidth: 0.5,
    borderColor: "#21262d",
    minWidth: 200,
    marginTop: 36,
  },
  layersPanelTitle: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  layerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 5,
  },
  layerCheckbox: {
    width: 14,
    height: 14,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#21262d",
    alignItems: "center",
    justifyContent: "center",
  },
  layerCheckboxActive: {
    backgroundColor: "#00d4ff",
    borderColor: "#00d4ff",
  },
  layerCheckmark: {
    color: "#0d1117",
    fontSize: 9,
    fontWeight: "800",
  },
  layerIcon: {
    fontSize: 12,
    color: "#8b949e",
    width: 16,
    textAlign: "center",
  },
  layerLabel: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  layerLabelActive: {
    color: "#e6edf3",
  },
  legend: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#21262d",
  },
  legendTitle: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  legendItems: {
    gap: 4,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendItemLabel: {
    color: "#8b949e",
    fontSize: 10,
  },
  eventCount: {
    position: "absolute",
    bottom: 160,
    right: 16,
    backgroundColor: "rgba(22,27,34,0.95)",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 0.5,
    borderColor: "#21262d",
    zIndex: 10,
  },
  eventCountText: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1,
  },
  // Recent Events Panel
  recentPanel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(13,17,23,0.95)",
    borderTopWidth: 0.5,
    borderTopColor: "#21262d",
    paddingTop: 10,
    paddingBottom: 12,
    zIndex: 10,
  },
  recentTitle: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  recentContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  recentCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#161b22",
    borderRadius: 8,
    padding: 10,
    borderWidth: 0.5,
    borderColor: "#21262d",
    width: 200,
  },
  recentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 3,
    flexShrink: 0,
  },
  recentCardContent: {
    flex: 1,
    gap: 3,
  },
  recentCardTitle: {
    color: "#e6edf3",
    fontSize: 11,
    fontWeight: "600",
    lineHeight: 15,
  },
  recentCardTime: {
    color: "#8b949e",
    fontSize: 10,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  detailSheet: {
    backgroundColor: "#161b22",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    paddingBottom: 40,
    borderTopWidth: 0.5,
    borderTopColor: "#21262d",
  },
  detailHandle: {
    width: 36,
    height: 4,
    backgroundColor: "#21262d",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  detailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  levelBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  levelText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  closeBtn: {
    padding: 4,
  },
  detailTitle: {
    color: "#e6edf3",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 22,
  },
  detailDescription: {
    color: "#8b949e",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  detailMeta: {
    flexDirection: "row",
    gap: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    color: "#8b949e",
    fontSize: 12,
  },
});
