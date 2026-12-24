"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LiquidGlassCard } from "./LiquidGlassCard";
import s from "./GlassShell.module.css";

/**
 * Persistent Liquid Glass card frame mounted in RootLayout so navigating
 * between `/` (Drew Meyer hub) and `/writing/` produces zero card jump or layout shift.
 * Only individual long-form articles (`/writing/<slug>/`) smoothly widen for reading.
 */
export function GlassShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const isArticle = normalized.startsWith("/writing/") && normalized !== "/writing";

  return (
    <div className={`${s.shell} ${isArticle ? s.shellWide : ""}`}>
      <LiquidGlassCard className={s.card}>
        <div key={normalized} className={s.view}>
          {children}
        </div>
      </LiquidGlassCard>
    </div>
  );
}
