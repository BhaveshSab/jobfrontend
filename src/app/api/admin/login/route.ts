import { adminLoginSchema } from "@/lib/validation";
import { clientIpHash, rateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { adminCookie, clearAdminCookie, createAdminSession, isAdminConfigured, verifyAdminPassword } from "@/lib/admin-auth";
import { apiJson, errorJson } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!isAdminConfigured()) return errorJson("Not found", 404);
  const limit = rateLimit(`admin-login:${clientIpHash(req)}`, 5, 15 * 60_000);
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter);
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorJson("Invalid JSON body.", 400);
  }
  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success || !verifyAdminPassword(parsed.data.password)) return errorJson("Invalid credentials.", 401);
  const session = createAdminSession();
  const response = apiJson({ ok: true });
  response.headers.append("Set-Cookie", adminCookie(session.value, session.maxAge));
  return response;
}

export async function DELETE() {
  const response = apiJson({ ok: true });
  response.headers.append("Set-Cookie", clearAdminCookie());
  return response;
}
