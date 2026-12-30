"use client";

import { Play } from "lucide-react";
import { siteConfig } from "@/config/site";

function embedUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.hostname === "youtu.be") return `https://www.youtube.com/embed${url.pathname}`;
    if (url.hostname.includes("youtube.com")) {
      const id = url.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.hostname.includes("loom.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.loom.com/embed/${id}` : null;
    }
  } catch { /* Treat non-URL values as an unavailable video. */ }
  return null;
}

export function DemoVideo() {
  const embed = embedUrl(siteConfig.demoVideoUrl);
  const isMp4 = siteConfig.demoVideoUrl.toLowerCase().endsWith(".mp4");
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-surface shadow-panel">
      {embed ? <iframe className="h-full w-full" src={embed} title="jobautomation demo" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : isMp4 ? <video className="h-full w-full" controls muted={false} playsInline preload="none" poster="/images/jobauto-demo-poster.jpg" src={siteConfig.demoVideoUrl} /> : <div className="grid-background grid-fade flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-amber/40 bg-amber/10 text-amber"><Play size={22} fill="currentColor" /></div>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-amber">interactive raw demo</p>
        <h3 className="mt-3 max-w-sm text-xl font-semibold tracking-tight text-ink">See the local workflow, not a sales reel.</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">Prefer to explore at your own pace? The interactive preview below breaks down the same local workflow, step by step.</p>
        <a href="#workflow" className="mt-6 inline-flex items-center gap-2 rounded-md border border-line bg-obsidian px-4 py-2 font-mono text-xs text-ink hover:border-zinc-500">Explore the workflow <span aria-hidden="true">↓</span></a>
      </div>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-center justify-between border-t border-line bg-obsidian/90 px-4 py-3 font-mono text-[10px] text-muted backdrop-blur-sm sm:flex"><span>jobautomation / local run</span><span className="text-emerald">● human in the loop</span></div>
    </div>
  );
}
