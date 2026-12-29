import { hasAdminRequestSession } from "@/lib/admin-auth";
import { sendFreshDownloadLink } from "@/lib/fulfillment";
import { apiJson, errorJson } from "@/lib/api";
import { orderIdSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!hasAdminRequestSession(req)) return errorJson("Not found", 404);
  const parsed = orderIdSchema.safeParse(await params);
  if (!parsed.success) return errorJson("Invalid order id.", 400);
  try {
    await sendFreshDownloadLink(parsed.data.id);
    return apiJson({ ok: true, message: "A fresh download link was sent." });
  } catch {
    return errorJson("The download link could not be sent.", 400);
  }
}
