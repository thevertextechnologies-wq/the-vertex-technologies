import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Local development keeps secrets in .env.local (same file Vite reads).
loadEnv({ path: ".env.local", override: false });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Migrations need a direct/session connection; Supabase's transaction pooler (6543) can't run them.
    url: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
  },
});
