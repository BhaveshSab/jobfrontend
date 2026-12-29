import { z } from "zod";
import { hasAdminRequestSession } from "@/lib/admin-auth";
import { setCurrentRelease } from "@/lib/store";
import { apiJson, errorJson } from "@/lib/api";

export const dynamic = "force-dynamic";

const inputSchema = z.object({ version: z.string().trim().min(1).max(40) });

export async function POST(req: Request) {
  if (!hasAdminRequestSession(req)) return errorJson("Not found", 404);
  const parsed = inputSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid release version.", 400);
  try {
    await setCurrentRelease(parsed.data.version);
    return apiJson({ ok: true });
  } catch {
    return errorJson("Release could not be updated.", 400);
  }
}
