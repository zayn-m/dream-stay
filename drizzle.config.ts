import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Used by drizzle-kit (the CLI), not by the app.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts", // where your tables are defined
  out: "./drizzle", // where generated SQL migrations are written
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
