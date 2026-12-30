import { spawnSync } from "node:child_process";

// Prisma Client generation validates the schema and writes types without connecting.
// Keep a blank DATABASE_URL for mock mode, but give the Prisma CLI a syntactically
// valid build-only URL when generation is needed. The child process gets its own env.
const env = { ...process.env };
if (!env.DATABASE_URL?.trim()) {
  console.log("DATABASE_URL is blank; generating Prisma Client with a build-only placeholder URL.");
  env.DATABASE_URL = "postgresql://localhost:5432/jobautomation";
}

const executable = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(executable, ["prisma", "generate"], { stdio: "inherit", env });
if (result.error) {
  console.error("Prisma Client generation could not be started.");
  process.exit(1);
}
process.exit(result.status ?? 1);
