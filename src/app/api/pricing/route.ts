import { getPricingInfo } from "@/lib/store";
import { apiJson, errorJson } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const pricing = await getPricingInfo();
    return apiJson(pricing);
  } catch {
    return errorJson("Pricing is temporarily unavailable.", 503);
  }
}
