import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Modal,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { NEWS_ITEMS, type NewsItem, type NewsCategory } from "@/lib/data";

const CATEGORIES: { id: NewsCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "military", label: "MILITARY" },
  { id: "conflict", label: "CONFLICT" },
  { id: "geopolitical", label: "GEO-POL" },
  { id: "disaster", label: "DISASTER" },
  { id: "economy", label: "ECONOMY" },
  { id: "tech", label: "TECH" },
];

const SOURCES = ["ALL", "AL JAZEERA", "REUTERS", "BBC", "CNN", "BLOOMBERG"];

function BreakingBanner({ item }: { item: NewsItem }) {
  return (
    <View style={styles.breakingBanner}>
      <View style={styles.breakingTag}>
        <Text style={styles.breakingTagText}>BREAKING</Text>
      </View>
      <Text style={styles.breakingHeadline} numberOfLines={2}>
        {item.headline}
      </Text>
    </View>
  );
}

function NewsCard({ item, onPress }: { item: NewsItem; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.newsCard} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.newsCardHeader}>
        <View style={[styles.sourceTag, { backgroundColor: item.sourceColor + "22" }]}>
          <View style={[styles.sourceDot, { backgroundColor: item.sourceColor }]} />
          <Text style={[styles.sourceText, { color: item.sourceColor }]}>{item.source.toUpperCase()}</Text>
        </View>
        <View style={styles.newsCardMeta}>
          <Text style={styles.regionTag}>{item.region}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
      </View>
      <Text style={styles.headline} numberOfLines={3}>{item.headline}</Text>
      <Text style={styles.summary} numberOfLines={2}>{item.summary}</Text>
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryBadgeText}>{item.category.toUpperCase()}</Text>
      </View>
    </TouchableOpacity>
  );
}

function ArticleModal({ item, onClose }: { item: NewsItem | null; onClose: () => void }) {
  if (!item) return null;
  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <View style={styles.articleModal}>
        <View style={styles.articleHeader}>
          <TouchableOpacity onPress={onClose} style={styles.backBtn}>
            <IconSymbol name="arrow.left" size={20} color="#00d4ff" />
          </TouchableOpacity>
          <Text style={styles.articleHeaderTitle}>Article</Text>
          <TouchableOpacity style={styles.shareBtn}>
            <IconSymbol name="square.and.arrow.up" size={20} color="#8b949e" />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.articleContent} contentContainerStyle={styles.articleContentInner}>
          <View style={[styles.sourceTag, { backgroundColor: item.sourceColor + "22", alignSelf: "flex-start", marginBottom: 12 }]}>
            <View style={[styles.sourceDot, { backgroundColor: item.sourceColor }]} />
            <Text style={[styles.sourceText, { color: item.sourceColor }]}>{item.source.toUpperCase()}</Text>
          </View>
          <Text style={styles.articleTitle}>{item.headline}</Text>
          <View style={styles.articleMeta}>
            <Text style={styles.regionTag}>{item.region}</Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
          <View style={styles.articleDivider} />
          <Text style={styles.articleBody}>{item.summary}</Text>
          <Text style={styles.articleBody}>
            {"\n"}This story is developing. Our correspondents on the ground are reporting that the situation continues to evolve rapidly. Multiple government sources have confirmed the initial reports, though full details are still emerging.
          </Text>
          <Text style={styles.articleBody}>
            {"\n"}International observers and diplomatic channels are closely monitoring the situation. Several world leaders have issued statements calling for restraint and dialogue.
          </Text>
          <Text style={styles.articleBody}>
            {"\n"}The United Nations Security Council is expected to convene an emergency session to address the escalating situation. Humanitarian organizations are on standby to provide assistance if needed.
          </Text>
          <View style={styles.articleFooter}>
            <Text style={styles.articleFooterText}>Source: {item.source} · {item.timestamp}</Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

export default function NewsScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>("all");
  const [selectedSource, setSelectedSource] = useState("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const filteredNews = NEWS_ITEMS.filter((item) => {
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
    const sourceMatch = selectedSource === "ALL" || item.source.toUpperCase() === selectedSource;
    return categoryMatch && sourceMatch;
  });

  const breakingItem = NEWS_ITEMS.find((n) => n.isBreaking);

  const renderItem = useCallback(
    ({ item }: { item: NewsItem }) => (
      <NewsCard item={item} onPress={() => setSelectedArticle(item)} />
    ),
    []
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>LIVE INTELLIGENCE</Text>
        <View style={styles.headerRight}>
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
          <TouchableOpacity onPress={onRefresh} style={styles.refreshBtn}>
            <IconSymbol name="arrow.clockwise" size={18} color="#8b949e" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Breaking Banner */}
      {breakingItem && <BreakingBanner item={breakingItem} />}

      {/* Source Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.sourceFilter}
        contentContainerStyle={styles.sourceFilterContent}
      >
        {SOURCES.map((src) => (
          <TouchableOpacity
            key={src}
            style={[styles.sourceBtn, selectedSource === src && styles.sourceBtnActive]}
            onPress={() => setSelectedSource(src)}
          >
            <Text style={[styles.sourceBtnText, selectedSource === src && styles.sourceBtnTextActive]}>
              {src}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilter}
        contentContainerStyle={styles.categoryFilterContent}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryBtn, selectedCategory === cat.id && styles.categoryBtnActive]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={[styles.categoryBtnText, selectedCategory === cat.id && styles.categoryBtnTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* News List */}
      <FlatList
        data={filteredNews}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#00d4ff"
            colors={["#00d4ff"]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <IconSymbol name="newspaper.fill" size={40} color="#21262d" />
            <Text style={styles.emptyText}>No articles found</Text>
          </View>
        }
      />

      {/* Article Modal */}
      <ArticleModal item={selectedArticle} onClose={() => setSelectedArticle(null)} />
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
    gap: 10,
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
  refreshBtn: {
    padding: 4,
  },
  breakingBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(248,81,73,0.12)",
    borderBottomWidth: 0.5,
    borderBottomColor: "#f85149",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  breakingTag: {
    backgroundColor: "#f85149",
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexShrink: 0,
  },
  breakingTagText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  breakingHeadline: {
    color: "#e6edf3",
    fontSize: 12,
    fontWeight: "600",
    flex: 1,
    lineHeight: 16,
  },
  sourceFilter: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  sourceFilterContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  sourceBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "#161b22",
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  sourceBtnActive: {
    backgroundColor: "rgba(0,212,255,0.12)",
    borderColor: "#00d4ff",
  },
  sourceBtnText: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  sourceBtnTextActive: {
    color: "#00d4ff",
  },
  categoryFilter: {},
  categoryFilterContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  categoryBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "#161b22",
    borderWidth: 0.5,
    borderColor: "#21262d",
  },
  categoryBtnActive: {
    backgroundColor: "rgba(0,212,255,0.12)",
    borderColor: "#00d4ff",
  },
  categoryBtnText: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  categoryBtnTextActive: {
    color: "#00d4ff",
  },
  listContent: {
    padding: 12,
    gap: 10,
    paddingBottom: 20,
  },
  newsCard: {
    backgroundColor: "#161b22",
    borderRadius: 10,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#21262d",
    gap: 8,
  },
  newsCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sourceTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  sourceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sourceText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  newsCardMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  regionTag: {
    color: "#8b949e",
    fontSize: 10,
    fontWeight: "500",
  },
  timestamp: {
    color: "#8b949e",
    fontSize: 10,
  },
  headline: {
    color: "#e6edf3",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
  },
  summary: {
    color: "#8b949e",
    fontSize: 12,
    lineHeight: 17,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#21262d",
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  categoryBadgeText: {
    color: "#8b949e",
    fontSize: 9,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    color: "#8b949e",
    fontSize: 14,
  },
  // Article Modal
  articleModal: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
  articleHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#21262d",
  },
  backBtn: {
    padding: 4,
  },
  articleHeaderTitle: {
    color: "#e6edf3",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
  },
  shareBtn: {
    padding: 4,
  },
  articleContent: {
    flex: 1,
  },
  articleContentInner: {
    padding: 20,
    paddingBottom: 40,
  },
  articleTitle: {
    color: "#e6edf3",
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 28,
    marginBottom: 12,
  },
  articleMeta: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  articleDivider: {
    height: 0.5,
    backgroundColor: "#21262d",
    marginBottom: 16,
  },
  articleBody: {
    color: "#8b949e",
    fontSize: 15,
    lineHeight: 24,
  },
  articleFooter: {
    marginTop: 32,
    paddingTop: 16,
    borderTopWidth: 0.5,
    borderTopColor: "#21262d",
  },
  articleFooterText: {
    color: "#8b949e",
    fontSize: 11,
  },
});
