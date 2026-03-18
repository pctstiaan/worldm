import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Polyline } from "react-native-svg";
import { MARKET_ITEMS, type MarketItem } from "@/lib/data";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type MarketTab = "all" | "stock" | "commodity" | "crypto" | "forex";

const MARKET_TABS: { id: MarketTab; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "stock", label: "STOCKS" },
  { id: "commodity", label: "COMMODITIES" },
  { id: "crypto", label: "CRYPTO" },
  { id: "forex", label: "FOREX" },
];

function Sparkline({ data, positive, width = 60, height = 28 }: { data: number[]; positive: boolean; width?: number; height?: number }) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const color = positive ? "#3fb950" : "#f85149";

  return (
    <Svg width={width} height={height}>
      <Polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function MarketCompositeCard() {
  const totalChange = MARKET_ITEMS.reduce((sum, item) => sum + item.changePercent, 0);
  const avgChange = totalChange / MARKET_ITEMS.length;
  const isPositive = avgChange >= 0;

  return (
    <View style={styles.compositeCard}>
      <View style={styles.compositeLeft}>
        <Text style={styles.compositeLabel}>MARKET COMPOSITE</Text>
        <Text style={[styles.compositeScore, { color: isPositive ? "#3fb950" : "#f85149" }]}>
          {isPositive ? "+" : ""}{avgChange.toFixed(2)}%
        </Text>
        <Text style={styles.compositeDesc}>
          {isPositive ? "Risk-on sentiment" : "Risk-off: Safe-haven demand elevated"}
        </Text>
      </View>
      <View style={styles.compositeRight}>
        <View style={styles.compositeSignals}>
          {[
            { label: "OIL", value: "+4.0%", positive: true },
            { label: "GOLD", value: "+1.8%", positive: true },
            { label: "VIX", value: "+18%", positive: false },
            { label: "USD", value: "+0.3%", positive: true },
          ].map((signal) => (
            <View key={signal.label} style={styles.compositeSignal}>
              <Text style={styles.compositeSignalLabel}>{signal.label}</Text>
              <Text style={[styles.compositeSignalValue, { color: signal.positive ? "#3fb950" : "#f85149" }]}>
                {signal.value}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function MarketCard({ item }: { item: MarketItem }) {
  const isPositive = item.change >= 0;
  const changeColor = isPositive ? "#3fb950" : "#f85149";
  const changePrefix = isPositive ? "+" : "";

  const formatPrice = (price: number, category: string) => {
    if (category === "forex") return price.toFixed(4);
    if (price >= 1000) return price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return price.toFixed(2);
  };

  return (
    <View style={styles.marketCard}>
      <View style={styles.marketCardLeft}>
        <View style={styles.symbolRow}>
          <Text style={styles.symbol}>{item.symbol}</Text>
          <View style={[styles.categoryTag, { backgroundColor: getCategoryColor(item.category) + "22" }]}>
            <Text style={[styles.categoryTagText, { color: getCategoryColor(item.category) }]}>
              {item.category.toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.assetName}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.price, item.category)}</Text>
      </View>
      <View style={styles.marketCardRight}>
        <Sparkline data={item.sparkline} positive={isPositive} />
        <View style={styles.changeRow}>
          <Text style={[styles.changeValue, { color: changeColor }]}>
            {changePrefix}{formatPrice(item.change, item.category)}
          </Text>
          <View style={[styles.changePct, { backgroundColor: changeColor + "22" }]}>
            <Text style={[styles.changePctText, { color: changeColor }]}>
              {changePrefix}{item.changePercent.toFixed(2)}%
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function getCategoryColor(category: string): string {
  switch (category) {
    case "stock": return "#58a6ff";
    case "commodity": return "#d29922";
    case "crypto": return "#a371f7";
    case "forex": return "#3fb950";
    default: return "#8b949e";
  }
}

export default function MarketsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState<MarketTab>("all");

  const filteredItems = MARKET_ITEMS.filter(
    (item) => selectedTab === "all" || item.category === selectedTab
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FINANCE RADAR</Text>
        <View style={styles.headerRight}>
          <Text style={styles.headerSubtitle}>92 EXCHANGES</Text>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        </View>
      </View>

      {/* Composite Card */}
      <View style={styles.compositeWrapper}>
        <MarketCompositeCard />
      </View>

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabBar}
        contentContainerStyle={styles.tabBarContent}
      >
        {MARKET_TABS.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, selectedTab === tab.id && styles.tabActive]}
            onPress={() => setSelectedTab(tab.id)}
          >
            <Text style={[styles.tabText, selectedTab === tab.id && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Market List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MarketCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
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
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerSubtitle: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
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
  compositeWrapper: {
    padding: 12,
    paddingBottom: 0,
  },
  compositeCard: {
    backgroundColor: "#161b22",
    borderRadius: 10,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#21262d",
    flexDirection: "row",
    alignItems: "center",
  },
  compositeLeft: {
    flex: 1,
    gap: 3,
  },
  compositeLabel: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  compositeScore: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 1,
  },
  compositeDesc: {
    color: "#8b949e",
    fontSize: 11,
    lineHeight: 15,
  },
  compositeRight: {
    alignItems: "flex-end",
  },
  compositeSignals: {
    gap: 4,
  },
  compositeSignal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "flex-end",
  },
  compositeSignalLabel: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
    width: 32,
    textAlign: "right",
  },
  compositeSignalValue: {
    fontSize: 11,
    fontWeight: "700",
    width: 44,
    textAlign: "right",
  },
  tabBar: {
    marginTop: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  tabBarContent: {
    paddingHorizontal: 12,
    gap: 6,
    paddingBottom: 8,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    backgroundColor: "#161b22",
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  tabActive: {
    backgroundColor: "rgba(0,212,255,0.12)",
    borderColor: "#00d4ff",
  },
  tabText: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  tabTextActive: {
    color: "#00d4ff",
  },
  listContent: {
    padding: 12,
    paddingBottom: 20,
  },
  separator: {
    height: 0.5,
    backgroundColor: "#21262d",
  },
  marketCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  marketCardLeft: {
    flex: 1,
    gap: 3,
  },
  symbolRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  symbol: {
    color: "#e6edf3",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  categoryTag: {
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  categoryTagText: {
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  assetName: {
    color: "#8b949e",
    fontSize: 11,
  },
  price: {
    color: "#e6edf3",
    fontSize: 13,
    fontWeight: "600",
  },
  marketCardRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  changeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  changeValue: {
    fontSize: 12,
    fontWeight: "600",
  },
  changePct: {
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  changePctText: {
    fontSize: 11,
    fontWeight: "700",
  },
});
