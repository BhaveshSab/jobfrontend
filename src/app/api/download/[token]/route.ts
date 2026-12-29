import { z } from "zod";
import { sha256 } from "@/lib/security";
import { claimDownload, getCurrentRelease, getTokenDetails } from "@/lib/store";
import { DownloadError, evaluateDownload } from "@/lib/download-policy";
import { errorJson } from "@/lib/api";
import { getReleaseStorageMode, localReleasePath, releaseDownload } from "@/lib/storage";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const tokenSchema = z.string().regex(/^[A-Za-z0-9_-]{20,100}$/);

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!tokenSchema.safeParse(token).success) return errorJson("This download link is invalid or no longer exists.", 404);
  try {
    const tokenHash = sha256(token);
    const details = await getTokenDetails(tokenHash);
    evaluateDownload(details?.token || null, details?.order || null);
    const release = await getCurrentRelease();
    if (!release || !release.sha256Checksum) {
      return errorJson("The release artifact is not configured yet. Please contact support.", 503);
    }
    // Check a local artifact before claiming a download so a missing file does
    // not consume the buyer's allowance. Blob delivery is streamed after the
    // same guarded claim used by the existing download flow.
    if (getReleaseStorageMode() === "local") await localReleasePath(release);
    // Hash before lookup; raw tokens are never persisted or logged.
    await claimDownload(tokenHash);
    const delivery = await releaseDownload(release);
    const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };
    const safeVersion = release.version.replace(/[^A-Za-z0-9._-]/g, "");
    return new Response(delivery.stream as unknown as ReadableStream, {
      status: 200,
      headers: {
        ...headers,
        "Content-Type": "application/zip",
        "Content-Length": String(delivery.size),
        "Content-Disposition": `attachment; filename="jobautomation-${safeVersion}.zip"`,
      },
    });
  } catch (error) {
    if (error instanceof DownloadError) return errorJson(error.message, error.status);
    return errorJson("The download could not be delivered. Please contact support.", 503);
  }
}
