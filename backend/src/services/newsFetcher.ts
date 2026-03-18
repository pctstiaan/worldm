import Parser from "rss-parser";
import axios from "axios";
import { translateToEnglish } from "./ollama";

const parser = new Parser();

interface NewsSource {
  name: string;
  url: string;
  color: string;
  category: string;
}

// Free public news feeds
const NEWS_SOURCES: NewsSource[] = [
  {
    name: "BBC News",
    url: "http://feeds.bbc.co.uk/news/rss.xml",
    color: "#BB1919",
    category: "general",
  },
  {
    name: "Reuters",
    url: "https://feeds.reuters.com/reuters/worldNews",
    color: "#FF8000",
    category: "world",
  },
  {
    name: "Al Jazeera",
    url: "https://www.aljazeera.com/xml/feeds/aljazeera/news.xml",
    color: "#FF6B00",
    category: "general",
  },
  {
    name: "DW News",
    url: "https://www.dw.com/en/top-stories/s-9097",
    color: "#FFCC00",
    category: "general",
  },
  {
    name: "The Guardian",
    url: "https://www.theguardian.com/world/rss",
    color: "#0084C6",
    category: "world",
  },
  {
    name: "CNN",
    url: "http://rss.cnn.com/rss/cnn_world.rss",
    color: "#CC0000",
    category: "world",
  },
];

interface FetchedArticle {
  title: string;
  summary: string;
  source: string;
  sourceColor: string;
  category: string;
  url: string;
  imageUrl?: string;
  publishedAt: Date;
  originalLanguage?: string;
  translatedContent?: string;
}

/**
 * Fetch news from all sources
 */
export async function fetchAllNews(): Promise<FetchedArticle[]> {
  const articles: FetchedArticle[] = [];

  for (const source of NEWS_SOURCES) {
    try {
      console.log(`📰 Fetching from ${source.name}...`);
      const feed = await parser.parseURL(source.url);

      feed.items.slice(0, 5).forEach((item) => {
        articles.push({
          title: item.title || "Untitled",
          summary: item.contentSnippet || item.summary || "",
          source: source.name,
          sourceColor: source.color,
          category: source.category,
          url: item.link || "",
          imageUrl: item.enclosure?.url,
          publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
        });
      });

      console.log(`✅ Fetched ${feed.items.length} articles from ${source.name}`);
    } catch (error) {
      console.error(`❌ Failed to fetch from ${source.name}:`, error);
    }
  }

  return articles;
}

/**
 * Fetch news from a specific source
 */
export async function fetchNewsFromSource(sourceUrl: string): Promise<FetchedArticle[]> {
  try {
    const feed = await parser.parseURL(sourceUrl);
    const source = NEWS_SOURCES.find((s) => s.url === sourceUrl) || {
      name: "Unknown",
      color: "#999999",
      category: "general",
    };

    return feed.items.map((item) => ({
      title: item.title || "Untitled",
      summary: item.contentSnippet || item.summary || "",
      source: source.name,
      sourceColor: source.color,
      category: source.category,
      url: item.link || "",
      imageUrl: item.enclosure?.url,
      publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
    }));
  } catch (error) {
    console.error("❌ Failed to fetch news:", error);
    return [];
  }
}

/**
 * Detect breaking news based on keywords
 */
export function isBreakingNews(title: string, summary: string): boolean {
  const breakingKeywords = [
    "breaking",
    "urgent",
    "alert",
    "emergency",
    "attack",
    "explosion",
    "strike",
    "conflict",
    "war",
    "crisis",
    "disaster",
    "missile",
    "military",
  ];

  const text = `${title} ${summary}`.toLowerCase();
  return breakingKeywords.some((keyword) => text.includes(keyword));
}

/**
 * Categorize news article
 */
export function categorizeNews(title: string, summary: string): string {
  const text = `${title} ${summary}`.toLowerCase();

  if (
    text.includes("military") ||
    text.includes("armed") ||
    text.includes("defense") ||
    text.includes("army")
  ) {
    return "military";
  }
  if (
    text.includes("conflict") ||
    text.includes("war") ||
    text.includes("attack") ||
    text.includes("strike")
  ) {
    return "conflict";
  }
  if (
    text.includes("geopolitical") ||
    text.includes("diplomatic") ||
    text.includes("government") ||
    text.includes("politics")
  ) {
    return "geopolitical";
  }
  if (text.includes("disaster") || text.includes("earthquake") || text.includes("flood")) {
    return "disaster";
  }
  if (text.includes("economy") || text.includes("market") || text.includes("trade")) {
    return "economy";
  }
  if (text.includes("tech") || text.includes("cyber") || text.includes("technology")) {
    return "tech";
  }

  return "general";
}

/**
 * Extract region from news article
 */
export function extractRegion(title: string, summary: string): string {
  const regions: { [key: string]: string[] } = {
    "Middle East": ["iran", "iraq", "israel", "saudi", "yemen", "uae", "gulf"],
    "Eastern Europe": ["ukraine", "russia", "poland", "nato", "baltic"],
    "Asia-Pacific": ["china", "taiwan", "korea", "japan", "india", "south china sea"],
    Africa: ["sudan", "egypt", "somalia", "mali", "cameroon"],
    Europe: ["france", "germany", "uk", "europe", "eu"],
    Americas: ["usa", "mexico", "canada", "brazil"],
  };

  const text = `${title} ${summary}`.toLowerCase();

  for (const [region, keywords] of Object.entries(regions)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      return region;
    }
  }

  return "Global";
}
