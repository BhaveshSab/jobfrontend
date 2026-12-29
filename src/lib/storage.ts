import "server-only";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { get } from "@vercel/blob";
import type { ReleaseRecord } from "@/lib/types";

const privateRoot = path.resolve(process.cwd(), "private_releases");

export type ReleaseStorageMode = "local" | "blob";

export function getReleaseStorageMode(): ReleaseStorageMode {
  const mode = process.env.RELEASE_STORAGE_MODE || "local";
  if (mode !== "local" && mode !== "blob") {
    throw new Error("RELEASE_STORAGE_MODE must be either blob or local");
  }
  return mode;
}

export async function localReleasePath(release: ReleaseRecord) {
  const filename = path.basename(release.storageKey);
  const filePath = path.resolve(privateRoot, filename);
  if (!filePath.startsWith(privateRoot + path.sep)) throw new Error("Invalid release path");
  const info = await stat(filePath);
  if (!info.isFile()) throw new Error("Release is not a file");
  return { filePath, size: info.size };
}

export async function releaseDownload(release: ReleaseRecord) {
  if (getReleaseStorageMode() === "blob") {
    // @vercel/blob automatically uses Vercel OIDC when available and falls
    // back to BLOB_READ_WRITE_TOKEN for local development. BLOB_STORE_ID can
    // be supplied through the environment when OIDC requires an explicit store.
    const result = await get(release.storageKey, { access: "private" });
    if (!result || result.statusCode !== 200) {
      throw new Error("Blob release is not available");
    }
    return {
      kind: "stream" as const,
      stream: result.stream,
      size: result.blob.size,
      filename: `jobautomation-${release.version}.zip`,
    };
  }

  const { filePath, size } = await localReleasePath(release);
  return {
    kind: "stream" as const,
    stream: createReadStream(filePath),
    size,
    filename: `jobautomation-${release.version}.zip`,
  };
}
