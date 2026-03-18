import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  StyleSheet,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";

type SettingRowProps = {
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  description?: string;
};

function SettingRow({ label, value, onPress, rightElement, description }: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.settingRowLeft}>
        <Text style={styles.settingLabel}>{label}</Text>
        {description && <Text style={styles.settingDescription}>{description}</Text>}
      </View>
      <View style={styles.settingRowRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        {rightElement}
        {onPress && !rightElement && (
          <IconSymbol name="chevron.right" size={14} color="#8b949e" />
        )}
      </View>
    </TouchableOpacity>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState(true);
  const [breakingAlerts, setBreakingAlerts] = useState(true);
  const [conflictAlerts, setConflictAlerts] = useState(true);
  const [marketAlerts, setMarketAlerts] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [highAlertOnly, setHighAlertOnly] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState("5 min");

  const REFRESH_OPTIONS = ["1 min", "5 min", "15 min", "30 min", "1 hour"];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SETTINGS</Text>
        <Text style={styles.headerVersion}>v2.5.23</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* App Status */}
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>All systems operational</Text>
          </View>
          <Text style={styles.statusSubtext}>435+ feeds active · Last sync: just now</Text>
        </View>

        {/* Notifications */}
        <SectionHeader title="NOTIFICATIONS" />
        <View style={styles.section}>
          <SettingRow
            label="Push Notifications"
            description="Receive alerts on your device"
            rightElement={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#21262d", true: "rgba(0,212,255,0.4)" }}
                thumbColor={notifications ? "#00d4ff" : "#8b949e"}
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            label="Breaking News"
            description="Immediate alerts for breaking events"
            rightElement={
              <Switch
                value={breakingAlerts}
                onValueChange={setBreakingAlerts}
                trackColor={{ false: "#21262d", true: "rgba(0,212,255,0.4)" }}
                thumbColor={breakingAlerts ? "#00d4ff" : "#8b949e"}
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            label="Conflict Alerts"
            description="High-alert geopolitical events"
            rightElement={
              <Switch
                value={conflictAlerts}
                onValueChange={setConflictAlerts}
                trackColor={{ false: "#21262d", true: "rgba(248,81,73,0.4)" }}
                thumbColor={conflictAlerts ? "#f85149" : "#8b949e"}
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            label="Market Alerts"
            description="Significant price movements"
            rightElement={
              <Switch
                value={marketAlerts}
                onValueChange={setMarketAlerts}
                trackColor={{ false: "#21262d", true: "rgba(0,212,255,0.4)" }}
                thumbColor={marketAlerts ? "#00d4ff" : "#8b949e"}
              />
            }
          />
        </View>

        {/* Data & Refresh */}
        <SectionHeader title="DATA & REFRESH" />
        <View style={styles.section}>
          <SettingRow
            label="Auto Refresh"
            description="Automatically update data"
            rightElement={
              <Switch
                value={autoRefresh}
                onValueChange={setAutoRefresh}
                trackColor={{ false: "#21262d", true: "rgba(0,212,255,0.4)" }}
                thumbColor={autoRefresh ? "#00d4ff" : "#8b949e"}
              />
            }
          />
          <View style={styles.divider} />
          <View style={styles.settingRow}>
            <View style={styles.settingRowLeft}>
              <Text style={styles.settingLabel}>Refresh Interval</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.optionRow}>
                {REFRESH_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.optionBtn, refreshInterval === opt && styles.optionBtnActive]}
                    onPress={() => setRefreshInterval(opt)}
                  >
                    <Text style={[styles.optionBtnText, refreshInterval === opt && styles.optionBtnTextActive]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
          <View style={styles.divider} />
          <SettingRow
            label="High Alert Filter"
            description="Show only high-priority events on map"
            rightElement={
              <Switch
                value={highAlertOnly}
                onValueChange={setHighAlertOnly}
                trackColor={{ false: "#21262d", true: "rgba(248,81,73,0.4)" }}
                thumbColor={highAlertOnly ? "#f85149" : "#8b949e"}
              />
            }
          />
        </View>

        {/* Map Settings */}
        <SectionHeader title="MAP" />
        <View style={styles.section}>
          <SettingRow label="Default Map Type" value="Dark Standard" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingRow label="Default Time Range" value="24h" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingRow label="Default Region" value="Global" onPress={() => {}} />
        </View>

        {/* Data Sources */}
        <SectionHeader title="DATA SOURCES" />
        <View style={styles.section}>
          <SettingRow label="News Feeds" value="435 active" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingRow label="Market Data" value="92 exchanges" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingRow label="Geopolitical Intel" value="Live" onPress={() => {}} />
        </View>

        {/* About */}
        <SectionHeader title="ABOUT" />
        <View style={styles.section}>
          <SettingRow label="Version" value="2.5.23" />
          <View style={styles.divider} />
          <SettingRow
            label="Open Source"
            description="View on GitHub"
            onPress={() => Linking.openURL("https://github.com/koala73/worldmonitor")}
          />
          <View style={styles.divider} />
          <SettingRow
            label="Website"
            description="worldmonitor.app"
            onPress={() => Linking.openURL("https://worldmonitor.app")}
          />
          <View style={styles.divider} />
          <SettingRow label="License" value="AGPL-3.0" />
          <View style={styles.divider} />
          <SettingRow label="Author" value="Elie Habib" />
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>PLATFORM STATS</Text>
          <View style={styles.statsGrid}>
            {[
              { label: "Users", value: "2M+" },
              { label: "Countries", value: "190+" },
              { label: "News Feeds", value: "435+" },
              { label: "Map Layers", value: "45" },
              { label: "Exchanges", value: "92" },
              { label: "Languages", value: "21" },
            ].map((stat) => (
              <View key={stat.label} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>World Monitor · Real-time Global Intelligence</Text>
          <Text style={styles.footerText}>© 2024-2026 Elie Habib · AGPL-3.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  headerTitle: {
    color: "#e6edf3",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 2,
  },
  headerVersion: {
    color: "#8b949e",
    fontSize: 11,
    fontWeight: "600",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  statusCard: {
    margin: 14,
    backgroundColor: "rgba(63,185,80,0.08)",
    borderRadius: 8,
    padding: 12,
    borderWidth: 0.5,
    borderColor: "rgba(63,185,80,0.3)",
    gap: 4,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#3fb950",
  },
  statusText: {
    color: "#3fb950",
    fontSize: 12,
    fontWeight: "600",
  },
  statusSubtext: {
    color: "#8b949e",
    fontSize: 11,
    paddingLeft: 14,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
  },
  sectionHeaderText: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  section: {
    marginHorizontal: 14,
    backgroundColor: "#161b22",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#21262d",
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 50,
  },
  settingRowLeft: {
    flex: 1,
    gap: 2,
    marginRight: 12,
  },
  settingLabel: {
    color: "#e6edf3",
    fontSize: 14,
    fontWeight: "500",
  },
  settingDescription: {
    color: "#8b949e",
    fontSize: 11,
    lineHeight: 15,
  },
  settingRowRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  settingValue: {
    color: "#8b949e",
    fontSize: 13,
  },
  divider: {
    height: 0.5,
    backgroundColor: "#21262d",
    marginLeft: 14,
  },
  optionRow: {
    flexDirection: "row",
    gap: 6,
  },
  optionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "#0d1117",
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  optionBtnActive: {
    backgroundColor: "rgba(0,212,255,0.12)",
    borderColor: "#00d4ff",
  },
  optionBtnText: {
    color: "#8b949e",
    fontSize: 11,
    fontWeight: "600",
  },
  optionBtnTextActive: {
    color: "#00d4ff",
  },
  statsCard: {
    margin: 14,
    backgroundColor: "#161b22",
    borderRadius: 10,
    padding: 16,
    borderWidth: 0.5,
    borderColor: "#21262d",
    gap: 12,
  },
  statsTitle: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statItem: {
    width: "30%",
    gap: 2,
  },
  statValue: {
    color: "#00d4ff",
    fontSize: 18,
    fontWeight: "800",
  },
  statLabel: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "500",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 16,
    gap: 4,
  },
  footerText: {
    color: "#8b949e",
    fontSize: 10,
    textAlign: "center",
  },
});
