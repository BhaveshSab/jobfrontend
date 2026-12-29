import { hasAdminRequestSession } from "@/lib/admin-auth";
import { resetOrderDownloads } from "@/lib/store";
import { orderIdSchema } from "@/lib/validation";
import { apiJson, errorJson } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!hasAdminRequestSession(req)) return errorJson("Not found", 404);
  const parsed = orderIdSchema.safeParse(await params);
  if (!parsed.success) return errorJson("Invalid order id.", 400);
  try {
    await resetOrderDownloads(parsed.data.id);
    return apiJson({ ok: true });
  } catch {
    return errorJson("Order could not be reset.", 400);
  }
}
