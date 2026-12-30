import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.ATELIER_SYNCED) {
    process.env.ATELIER_SYNCED = "1";
    execFileSync(process.execPath, ["--import", "tsx", "scripts/sync-projects.ts"], { stdio: "inherit" });
  }
  return {
    output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
    basePath: basePath || undefined,
    images: { unoptimized: true },
  };
}
