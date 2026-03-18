import { describe, it, expect } from "vitest";
import {
  MAP_EVENTS,
  NEWS_ITEMS,
  THEATER_POSTURES,
  COUNTRY_RISK,
  MARKET_ITEMS,
  DEFCON_INFO,
  AI_WORLD_BRIEF,
} from "../lib/data";

describe("World Monitor Data", () => {
  it("should have map events with required fields", () => {
    expect(MAP_EVENTS.length).toBeGreaterThan(0);
    MAP_EVENTS.forEach((event) => {
      expect(event.id).toBeTruthy();
      expect(event.lat).toBeTypeOf("number");
      expect(event.lng).toBeTypeOf("number");
      expect(event.title).toBeTruthy();
      expect(event.description).toBeTruthy();
      expect(["high", "elevated", "monitoring", "base", "nuclear", "aircraft"]).toContain(event.level);
      expect(["conflict", "military", "nuclear", "pipeline", "infrastructure", "disaster"]).toContain(event.category);
    });
  });

  it("should have news items with required fields", () => {
    expect(NEWS_ITEMS.length).toBeGreaterThan(0);
    NEWS_ITEMS.forEach((item) => {
      expect(item.id).toBeTruthy();
      expect(item.source).toBeTruthy();
      expect(item.headline).toBeTruthy();
      expect(item.summary).toBeTruthy();
      expect(["all", "military", "geopolitical", "conflict", "disaster", "economy", "tech"]).toContain(item.category);
    });
  });

  it("should have exactly one breaking news item", () => {
    const breakingItems = NEWS_ITEMS.filter((n) => n.isBreaking);
    expect(breakingItems.length).toBe(1);
  });

  it("should have theater postures with required fields", () => {
    expect(THEATER_POSTURES.length).toBeGreaterThan(0);
    THEATER_POSTURES.forEach((theater) => {
      expect(theater.id).toBeTruthy();
      expect(theater.name).toBeTruthy();
      expect(["CRIT", "HIGH", "MED", "LOW"]).toContain(theater.risk);
      expect(["escalating", "stable", "de-escalating"]).toContain(theater.trend);
    });
  });

  it("should have country risk index with 10 entries", () => {
    expect(COUNTRY_RISK.length).toBe(10);
    COUNTRY_RISK.forEach((country) => {
      expect(country.rank).toBeGreaterThan(0);
      expect(country.country).toBeTruthy();
      expect(country.score).toBeGreaterThan(0);
      expect(country.score).toBeLessThanOrEqual(100);
    });
  });

  it("should have market items with sparkline data", () => {
    expect(MARKET_ITEMS.length).toBeGreaterThan(0);
    MARKET_ITEMS.forEach((item) => {
      expect(item.symbol).toBeTruthy();
      expect(item.price).toBeGreaterThan(0);
      expect(item.sparkline.length).toBeGreaterThan(0);
      expect(["stock", "commodity", "crypto", "forex"]).toContain(item.category);
    });
  });

  it("should have a valid DEFCON level between 1 and 5", () => {
    expect(DEFCON_INFO.level).toBeGreaterThanOrEqual(1);
    expect(DEFCON_INFO.level).toBeLessThanOrEqual(5);
    expect(DEFCON_INFO.color).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it("should have a non-empty AI world brief", () => {
    expect(AI_WORLD_BRIEF.length).toBeGreaterThan(100);
  });
});
