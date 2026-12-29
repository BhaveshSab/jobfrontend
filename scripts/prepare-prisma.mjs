import { spawnSync } from "node:child_process";

if (!process.env.DATABASE_URL?.trim()) {
  console.log("DATABASE_URL is blank; skipping Prisma Client generation for local/mock mode.");
  process.exit(0);
}

const executable = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(executable, ["prisma", "generate"], { stdio: "inherit", env: process.env });
if (result.error) {
  console.error("Prisma Client generation could not be started.");
  process.exit(1);
}
process.exit(result.status ?? 1);
