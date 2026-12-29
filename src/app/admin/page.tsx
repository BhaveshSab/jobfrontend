import { notFound } from "next/navigation";
import { hasAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import { getAdminStats } from "@/lib/store";
import { AdminLogin } from "@/components/admin-login";
import { AdminDashboard } from "@/components/admin-dashboard";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, title: `Admin · ${siteConfig.name}` };

export default async function AdminPage() {
  if (!isAdminConfigured()) notFound();
  if (!(await hasAdminSession())) {
    return <main className="min-h-screen bg-obsidian px-6 py-24"><AdminLogin /></main>;
  }
  const stats = await getAdminStats();
  return (
    <main className="min-h-screen bg-obsidian px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <AdminDashboard
          orders={stats.orders.map((order: { createdAt: Date }) => ({ ...order, createdAt: order.createdAt.toISOString() }))}
          paidCount={stats.paidCount}
          grossRevenuePaise={stats.grossRevenuePaise}
          slotsRemaining={stats.slotsRemaining}
          releaseVersion={stats.release?.version || siteConfig.currentVersion}
        />
      </div>
    </main>
  );
}
