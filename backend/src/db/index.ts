import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://localhost/worldmonitor",
});

export const db = drizzle(pool, { schema });

export async function initializeDatabase() {
  try {
    console.log("🔄 Initializing database connection...");
    const client = await pool.connect();
    await client.query("SELECT NOW()");
    client.release();
    console.log("✅ Database connection successful");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    throw error;
  }
}

export async function closeDatabase() {
  await pool.end();
  console.log("📴 Database connection closed");
}
