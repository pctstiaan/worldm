import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  DEFCON_INFO,
  AI_WORLD_BRIEF,
  THEATER_POSTURES,
  COUNTRY_RISK,
  type TheaterPosture,
  type CountryRisk,
  type RiskLevel,
  type TrendDirection,
} from "@/lib/data";

function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case "CRIT": return "#f85149";
    case "HIGH": return "#d29922";
    case "MED": return "#3fb950";
    case "LOW": return "#58a6ff";
  }
}

function getTrendIcon(trend: TrendDirection): string {
  switch (trend) {
    case "escalating": return "↑";
    case "de-escalating": return "↓";
    case "stable": return "→";
  }
}

function getTrendColor(trend: TrendDirection): string {
  switch (trend) {
    case "escalating": return "#f85149";
    case "de-escalating": return "#3fb950";
    case "stable": return "#8b949e";
  }
}

function DefconCard() {
  const defcon = DEFCON_INFO;
  return (
    <View style={[styles.defconCard, { borderColor: defcon.color }]}>
      <View style={styles.defconCardLeft}>
        <Text style={styles.defconCardLabel}>DEFENSE CONDITION</Text>
        <Text style={[styles.defconCardLevel, { color: defcon.color }]}>{defcon.label}</Text>
        <Text style={styles.defconCardDesc}>{defcon.description}</Text>
      </View>
      <View style={styles.defconLevels}>
        {[1, 2, 3, 4, 5].map((level) => (
          <View
            key={level}
            style={[
              styles.defconLevelBar,
              {
                backgroundColor:
                  level <= defcon.level
                    ? level === 1
                      ? "#f85149"
                      : level === 2
                      ? "#ff6b35"
                      : level === 3
                      ? "#d29922"
                      : level === 4
                      ? "#3fb950"
                      : "#58a6ff"
                    : "#21262d",
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

function TheaterCard({ theater }: { theater: TheaterPosture }) {
  const [expanded, setExpanded] = useState(false);
  const riskColor = getRiskColor(theater.risk);
  const trendColor = getTrendColor(theater.trend);
  const trendIcon = getTrendIcon(theater.trend);

  return (
    <TouchableOpacity
      style={styles.theaterCard}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.8}
    >
      <View style={styles.theaterCardHeader}>
        <Text style={styles.theaterName}>{theater.name}</Text>
        <View style={styles.theaterBadges}>
          <View style={[styles.riskBadge, { backgroundColor: riskColor + "22", borderColor: riskColor }]}>
            <Text style={[styles.riskBadgeText, { color: riskColor }]}>{theater.risk}</Text>
          </View>
          <Text style={[styles.trendText, { color: trendColor }]}>
            {trendIcon} {theater.trend}
          </Text>
        </View>
      </View>
      {expanded && (
        <View style={styles.theaterDetails}>
          <Text style={styles.theaterDetailsText}>{theater.details}</Text>
          <View style={styles.theaterStats}>
            {theater.air > 0 && (
              <View style={styles.theaterStat}>
                <Text style={styles.theaterStatIcon}>✈</Text>
                <Text style={styles.theaterStatLabel}>AIR</Text>
                <Text style={styles.theaterStatValue}>{theater.air}</Text>
              </View>
            )}
            {theater.sea > 0 && (
              <View style={styles.theaterStat}>
                <Text style={styles.theaterStatIcon}>⚓</Text>
                <Text style={styles.theaterStatLabel}>SEA</Text>
                <Text style={styles.theaterStatValue}>{theater.sea}</Text>
              </View>
            )}
            {theater.ground > 0 && (
              <View style={styles.theaterStat}>
                <Text style={styles.theaterStatIcon}>⬡</Text>
                <Text style={styles.theaterStatLabel}>GND</Text>
                <Text style={styles.theaterStatValue}>{theater.ground}</Text>
              </View>
            )}
          </View>
        </View>
      )}
      <IconSymbol
        name={expanded ? "chevron.up" : "chevron.down"}
        size={14}
        color="#8b949e"
        style={styles.expandIcon}
      />
    </TouchableOpacity>
  );
}

function CountryRiskRow({ item }: { item: CountryRisk }) {
  const changeColor = item.change > 0 ? "#f85149" : item.change < 0 ? "#3fb950" : "#8b949e";
  const changePrefix = item.change > 0 ? "+" : "";
  const riskColor = item.score >= 85 ? "#f85149" : item.score >= 70 ? "#d29922" : "#3fb950";

  return (
    <View style={styles.countryRow}>
      <Text style={styles.countryRank}>#{item.rank}</Text>
      <Text style={styles.countryFlag}>{item.flag}</Text>
      <View style={styles.countryInfo}>
        <Text style={styles.countryName}>{item.country}</Text>
        <Text style={styles.countryRisk}>{item.primaryRisk}</Text>
      </View>
      <View style={styles.countryScore}>
        <Text style={[styles.countryScoreValue, { color: riskColor }]}>{item.score}</Text>
        <Text style={[styles.countryScoreChange, { color: changeColor }]}>
          {changePrefix}{item.change}
        </Text>
      </View>
      <View style={styles.scoreBar}>
        <View style={[styles.scoreBarFill, { width: `${item.score}%` as any, backgroundColor: riskColor }]} />
      </View>
    </View>
  );
}

export default function IntelligenceScreen() {
  const insets = useSafeAreaInsets();
  const [briefExpanded, setBriefExpanded] = useState(true);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI INTELLIGENCE</Text>
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* DEFCON Card */}
        <DefconCard />

        {/* AI World Brief */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setBriefExpanded(!briefExpanded)}
          >
            <View style={styles.sectionTitleRow}>
              <View style={styles.aiDot} />
              <Text style={styles.sectionTitle}>WORLD BRIEF</Text>
            </View>
            <View style={styles.sectionHeaderRight}>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>UPDATED</Text>
              </View>
              <IconSymbol
                name={briefExpanded ? "chevron.up" : "chevron.down"}
                size={14}
                color="#8b949e"
              />
            </View>
          </TouchableOpacity>
          {briefExpanded && (
            <Text style={styles.briefText}>{AI_WORLD_BRIEF}</Text>
          )}
        </View>

        {/* Strategic Posture */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <IconSymbol name="shield.fill" size={14} color="#00d4ff" />
              <Text style={styles.sectionTitle}>AI STRATEGIC POSTURE</Text>
            </View>
          </View>
          <View style={styles.theaterList}>
            {THEATER_POSTURES.map((theater) => (
              <TheaterCard key={theater.id} theater={theater} />
            ))}
          </View>
        </View>

        {/* Country Risk Index */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <IconSymbol name="globe" size={14} color="#00d4ff" />
              <Text style={styles.sectionTitle}>COUNTRY RISK INDEX</Text>
            </View>
            <Text style={styles.sectionSubtitle}>TOP 10</Text>
          </View>
          <View style={styles.countryList}>
            {COUNTRY_RISK.map((item) => (
              <CountryRiskRow key={item.rank} item={item} />
            ))}
          </View>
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
  scrollContent: {
    padding: 14,
    gap: 14,
    paddingBottom: 30,
  },
  // DEFCON Card
  defconCard: {
    backgroundColor: "#161b22",
    borderRadius: 10,
    padding: 16,
    borderWidth: 1.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  defconCardLeft: {
    flex: 1,
    gap: 4,
  },
  defconCardLabel: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  defconCardLevel: {
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 2,
  },
  defconCardDesc: {
    color: "#8b949e",
    fontSize: 11,
    lineHeight: 15,
    maxWidth: 200,
  },
  defconLevels: {
    flexDirection: "column",
    gap: 4,
    alignItems: "flex-end",
  },
  defconLevelBar: {
    width: 40,
    height: 8,
    borderRadius: 2,
  },
  // Sections
  section: {
    backgroundColor: "#161b22",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#21262d",
    overflow: "hidden",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionTitle: {
    color: "#e6edf3",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  sectionSubtitle: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1,
  },
  sectionHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  aiDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#00d4ff",
  },
  newBadge: {
    backgroundColor: "rgba(0,212,255,0.15)",
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderWidth: 0.5,
    borderColor: "#00d4ff",
  },
  newBadgeText: {
    color: "#00d4ff",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  briefText: {
    color: "#8b949e",
    fontSize: 13,
    lineHeight: 20,
    padding: 14,
  },
  // Theater Cards
  theaterList: {
    padding: 10,
    gap: 8,
  },
  theaterCard: {
    backgroundColor: "#0d1117",
    borderRadius: 8,
    padding: 12,
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  theaterCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  theaterName: {
    color: "#e6edf3",
    fontSize: 13,
    fontWeight: "700",
  },
  theaterBadges: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  riskBadge: {
    borderWidth: 1,
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  riskBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  trendText: {
    fontSize: 10,
    fontWeight: "600",
  },
  expandIcon: {
    position: "absolute",
    right: 0,
    bottom: 0,
  },
  theaterDetails: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#21262d",
    gap: 8,
  },
  theaterDetailsText: {
    color: "#8b949e",
    fontSize: 12,
    lineHeight: 17,
  },
  theaterStats: {
    flexDirection: "row",
    gap: 16,
  },
  theaterStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  theaterStatIcon: {
    fontSize: 12,
    color: "#8b949e",
  },
  theaterStatLabel: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  theaterStatValue: {
    color: "#e6edf3",
    fontSize: 13,
    fontWeight: "700",
  },
  // Country Risk
  countryList: {
    padding: 10,
    gap: 6,
  },
  countryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  countryRank: {
    color: "#8b949e",
    fontSize: 11,
    fontWeight: "600",
    width: 24,
  },
  countryFlag: {
    fontSize: 18,
  },
  countryInfo: {
    flex: 1,
    gap: 1,
  },
  countryName: {
    color: "#e6edf3",
    fontSize: 13,
    fontWeight: "600",
  },
  countryRisk: {
    color: "#8b949e",
    fontSize: 10,
  },
  countryScore: {
    alignItems: "flex-end",
    gap: 1,
  },
  countryScoreValue: {
    fontSize: 14,
    fontWeight: "800",
  },
  countryScoreChange: {
    fontSize: 10,
    fontWeight: "600",
  },
  scoreBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#21262d",
    borderRadius: 1,
  },
  scoreBarFill: {
    height: 2,
    borderRadius: 1,
  },
});
