/**
 * Lazy Prisma access keeps `next build` and local mock mode independent of a
 * running PostgreSQL instance. Generate the client with `npm run prisma:generate`
 * before using DATABASE_URL in a deployed environment.
 */
const globalForPrisma = globalThis as unknown as { jobautomationPrisma?: unknown };
let prismaPromise: Promise<unknown> | null = null;

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export async function getPrisma(): Promise<any | null> {
  if (!isDatabaseConfigured()) return null;
  if (!prismaPromise) {
    prismaPromise = import("@prisma/client").then(({ PrismaClient }) => {
      if (!globalForPrisma.jobautomationPrisma) {
        globalForPrisma.jobautomationPrisma = new PrismaClient({
          log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
        });
      }
      return globalForPrisma.jobautomationPrisma;
    });
  }
  return prismaPromise;
}
