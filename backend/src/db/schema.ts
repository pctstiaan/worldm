import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  decimal,
  boolean,
  varchar,
  jsonb,
} from "drizzle-orm/pg-core";

// Events table - conflicts, military activity, etc.
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  externalId: varchar("external_id", { length: 255 }).unique(),
  title: text("title").notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(), // conflict, military, nuclear, pipeline, disaster
  severity: varchar("severity", { length: 20 }).notNull(), // critical, high, medium, low
  latitude: decimal("latitude", { precision: 10, scale: 6 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 6 }).notNull(),
  region: varchar("region", { length: 100 }),
  source: varchar("source", { length: 100 }),
  timestamp: timestamp("timestamp").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  metadata: jsonb("metadata"), // Additional data as JSON
});

// News articles table
export const newsArticles = pgTable("news_articles", {
  id: serial("id").primaryKey(),
  externalId: varchar("external_id", { length: 255 }).unique(),
  title: text("title").notNull(),
  summary: text("summary"),
  content: text("content"),
  source: varchar("source", { length: 100 }).notNull(),
  sourceColor: varchar("source_color", { length: 7 }),
  category: varchar("category", { length: 50 }).notNull(),
  region: varchar("region", { length: 100 }),
  url: varchar("url", { length: 500 }),
  imageUrl: varchar("image_url", { length: 500 }),
  publishedAt: timestamp("published_at").notNull(),
  isBreaking: boolean("is_breaking").default(false),
  originalLanguage: varchar("original_language", { length: 10 }),
  translatedContent: text("translated_content"),
  aiAnalysis: text("ai_analysis"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Aircraft tracking table
export const aircraft = pgTable("aircraft", {
  id: serial("id").primaryKey(),
  hexId: varchar("hex_id", { length: 10 }).unique().notNull(),
  callsign: varchar("callsign", { length: 20 }),
  registration: varchar("registration", { length: 20 }),
  aircraftType: varchar("aircraft_type", { length: 50 }),
  latitude: decimal("latitude", { precision: 10, scale: 6 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 6 }).notNull(),
  altitude: integer("altitude"),
  groundSpeed: integer("ground_speed"),
  track: integer("track"),
  squawk: varchar("squawk", { length: 10 }),
  isMilitary: boolean("is_military").default(false),
  isInteresting: boolean("is_interesting").default(false),
  lastSeen: timestamp("last_seen").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Ship tracking table (AIS data)
export const ships = pgTable("ships", {
  id: serial("id").primaryKey(),
  mmsi: varchar("mmsi", { length: 20 }).unique().notNull(),
  name: varchar("name", { length: 255 }),
  callsign: varchar("callsign", { length: 20 }),
  shipType: varchar("ship_type", { length: 100 }),
  latitude: decimal("latitude", { precision: 10, scale: 6 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 6 }).notNull(),
  speed: decimal("speed", { precision: 5, scale: 2 }),
  course: integer("course"),
  destination: varchar("destination", { length: 255 }),
  isMilitary: boolean("is_military").default(false),
  lastSeen: timestamp("last_seen").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Live webcam feeds table
export const webcamFeeds = pgTable("webcam_feeds", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  url: varchar("url", { length: 500 }).notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 6 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 6 }).notNull(),
  region: varchar("region", { length: 100 }).notNull(),
  category: varchar("category", { length: 50 }), // military, conflict, port, airport, etc.
  isActive: boolean("is_active").default(true),
  lastChecked: timestamp("last_checked"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AI Briefings table
export const briefings = pgTable("briefings", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  summary: text("summary"),
  region: varchar("region", { length: 100 }),
  category: varchar("category", { length: 50 }),
  generatedAt: timestamp("generated_at").notNull(),
  expiresAt: timestamp("expires_at"),
  relatedEventIds: jsonb("related_event_ids"), // Array of event IDs
  createdAt: timestamp("created_at").defaultNow(),
});

// Notifications table
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // alert, briefing, update
  severity: varchar("severity", { length: 20 }).notNull(), // critical, high, medium, low
  relatedEventId: integer("related_event_id"),
  relatedArticleId: integer("related_article_id"),
  webcamFeedId: integer("webcam_feed_id"),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Data source status table
export const dataSourceStatus = pgTable("data_source_status", {
  id: serial("id").primaryKey(),
  source: varchar("source", { length: 100 }).notNull().unique(),
  status: varchar("status", { length: 20 }).notNull(), // active, error, offline
  lastUpdate: timestamp("last_update"),
  errorMessage: text("error_message"),
  nextRetry: timestamp("next_retry"),
  updatedAt: timestamp("updated_at").defaultNow(),
});
