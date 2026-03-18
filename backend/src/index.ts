import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initializeDatabase, closeDatabase, db } from "./db";
import { checkOllamaHealth } from "./services/ollama";
import { fetchAllNews, categorizeNews, extractRegion, isBreakingNews } from "./services/newsFetcher";
import { fetchMilitaryAircraft, fetchInterestingAircraft } from "./services/aircraftTracker";
import { fetchMilitaryVessels } from "./services/shipTracker";
import { getAllWebcams, getWebcamsNearLocation } from "./services/webcamService";
import { events, newsArticles, aircraft, ships, webcamFeeds } from "./db/schema";
import { eq, desc } from "drizzle-orm";
import voiceRoutes from "./routes/voiceRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
const corsOrigin = (process.env.CORS_ORIGIN || "http://localhost:3001").split(",");
app.use(cors({
  origin: corsOrigin,
  credentials: true,
}));
app.use(express.json());

// Health check endpoint
app.get("/health", async (req: Request, res: Response) => {
  try {
    const ollamaHealth = await checkOllamaHealth();
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      ollama: ollamaHealth ? "connected" : "disconnected",
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: String(error) });
  }
});

// ─── EVENTS API ───────────────────────────────────────────────────────────

app.get("/api/events", async (req: Request, res: Response) => {
  try {
    const result = await db
      .select()
      .from(events)
      .orderBy(desc(events.timestamp))
      .limit(50);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.get("/api/events/:id", async (req: Request, res: Response) => {
  try {
    const result = await db
      .select()
      .from(events)
      .where(eq(events.id, parseInt(req.params.id as string)))
      .limit(1 as any);
    res.json(result[0] || { error: "Not found" });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.post("/api/events", async (req: Request, res: Response) => {
  try {
    const { title, description, category, severity, latitude, longitude, region, source } =
      req.body;

    const result = await db
      .insert(events)
      .values({
        title,
        description,
        category,
        severity,
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        region,
        source,
        timestamp: new Date(),
      })
      .returning();

    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── NEWS API ─────────────────────────────────────────────────────────────

app.get("/api/news", async (req: Request, res: Response) => {
  try {
    const result = await db
      .select()
      .from(newsArticles)
      .orderBy(desc(newsArticles.publishedAt))
      .limit(50);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.get("/api/news/breaking", async (req: Request, res: Response) => {
  try {
    const result = await db
      .select()
      .from(newsArticles)
      .where(eq(newsArticles.isBreaking, true))
      .orderBy(desc(newsArticles.publishedAt))
      .limit(20);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.post("/api/news/fetch", async (req: Request, res: Response) => {
  try {
    console.log("📰 Fetching latest news...");
    const newArticles = await fetchAllNews();

    // Save to database
    for (const article of newArticles) {
      const breaking = isBreakingNews(article.title, article.summary);
      const category = categorizeNews(article.title, article.summary);
      const region = extractRegion(article.title, article.summary);

      await db
        .insert(newsArticles)
        .values({
          title: article.title,
          summary: article.summary,
          source: article.source,
          sourceColor: article.sourceColor,
          category,
          region,
          url: article.url,
          imageUrl: article.imageUrl,
          publishedAt: article.publishedAt,
          isBreaking: breaking,
        })
        .onConflictDoNothing();
    }

    res.json({ success: true, count: newArticles.length });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── AIRCRAFT API ─────────────────────────────────────────────────────────

app.get("/api/aircraft/military", async (req: Request, res: Response) => {
  try {
    const militaryAircraft = await fetchMilitaryAircraft();
    res.json(militaryAircraft);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.get("/api/aircraft/interesting", async (req: Request, res: Response) => {
  try {
    const interestingAircraft = await fetchInterestingAircraft();
    res.json(interestingAircraft);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── SHIPS API ────────────────────────────────────────────────────────────

app.get("/api/ships/military", async (req: Request, res: Response) => {
  try {
    const militaryVessels = await fetchMilitaryVessels();
    res.json(militaryVessels);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── WEBCAMS API ──────────────────────────────────────────────────────────

app.get("/api/webcams", async (req: Request, res: Response) => {
  try {
    const cams = getAllWebcams();
    res.json(cams);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.get("/api/webcams/near", async (req: Request, res: Response) => {
  try {
    const { lat, lon, radius } = req.query;
    const cams = getWebcamsNearLocation(
      parseFloat(lat as string),
      parseFloat(lon as string),
      parseInt(radius as string) || 50
    );
    res.json(cams);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── VOICE API ────────────────────────────────────────────────────────────

app.use("/api/voice", voiceRoutes);

// ─── SYSTEM INFO ──────────────────────────────────────────────────────────

app.get("/api/system/info", async (req: Request, res: Response) => {
  try {
    const ollamaHealth = await checkOllamaHealth();
    res.json({
      server: "World Monitor Backend",
      version: "1.0.0",
      timestamp: new Date().toISOString(),
      ollama: {
        connected: ollamaHealth,
        url: process.env.OLLAMA_URL,
        model: process.env.OLLAMA_MODEL,
      },
      database: {
        connected: true,
        url: process.env.DATABASE_URL?.split("@")[1] || "unknown",
      },
    });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// ─── ERROR HANDLING ───────────────────────────────────────────────────────

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

// ─── SERVER STARTUP ───────────────────────────────────────────────────────

async function startServer() {
  try {
    console.log("🚀 Starting World Monitor Backend Server...");

    // Initialize database
    await initializeDatabase();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📊 API Documentation: http://localhost:${PORT}/api`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
    });

    // Graceful shutdown
    process.on("SIGINT", async () => {
      console.log("\n📴 Shutting down...");
      await closeDatabase();
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
