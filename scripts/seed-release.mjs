import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const version = process.env.RELEASE_VERSION || "v1.0.0";
const file = path.resolve(process.env.RELEASE_FILE || path.join("private_releases", `jobautomation-${version}.zip`));
const storageKey = process.env.RELEASE_STORAGE_KEY || path.basename(file);

try {
  const [bytes, info] = await Promise.all([readFile(file), stat(file)]);
  if (!info.isFile()) throw new Error("Release path is not a file");
  const checksum = createHash("sha256").update(bytes).digest("hex");
  const prisma = new PrismaClient();
  try {
    await prisma.$transaction(async (tx) => {
      await tx.release.updateMany({ data: { isCurrent: false } });
      await tx.release.upsert({
        where: { version },
        update: { storageKey, sha256Checksum: checksum, sizeBytes: bytes.length, changelog: process.env.RELEASE_CHANGELOG || "Bugfix release", isCurrent: true },
        create: { version, storageKey, sha256Checksum: checksum, sizeBytes: bytes.length, changelog: process.env.RELEASE_CHANGELOG || "Initial release", isCurrent: true },
      });
    });
  } finally {
    await prisma.$disconnect();
  }
  console.log(`Seeded ${version}: ${bytes.length} bytes, storage key ${storageKey}`);
} catch (error) {
  console.error("Release seed failed. Check RELEASE_FILE, DATABASE_URL, and Prisma generation.");
  process.exitCode = 1;
}
