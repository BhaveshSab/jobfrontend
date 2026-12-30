import { spawnSync } from "node:child_process";

const databaseUrl = process.env.DATABASE_URL?.trim();

// Keep offline/local mock builds independent of Prisma's engine downloads.
// Vercel still generates the client when no database URL is configured.
if (!databaseUrl && !process.env.VERCEL) {
  console.log("DATABASE_URL is blank; skipping Prisma Client generation for local/mock mode.");
  process.exit(0);
}

// Prisma Client generation validates the schema and writes types without connecting.
// Give the Prisma CLI a syntactically valid build-only URL when Vercel has no DATABASE_URL.
// The child process gets its own env, so mock mode keeps a blank URL at runtime.
const env = { ...process.env };
if (!databaseUrl) {
  console.log("DATABASE_URL is blank; generating Prisma Client with a build-only placeholder URL for Vercel.");
  env.DATABASE_URL = "postgresql://localhost:5432/jobautomation";
}

const executable = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(executable, ["prisma", "generate"], { stdio: "inherit", env });
if (result.error) {
  console.error("Prisma Client generation could not be started.");
  process.exit(1);
}
process.exit(result.status ?? 1);
