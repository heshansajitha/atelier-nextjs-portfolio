<p align="center">
  <img src="docs/hero.svg" alt="Atelier Engineering Portfolio" width="100%">
</p> 

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-App_Router-0b0b0f?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-Design_Tokens-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Three.js-Lazy_WebGL-0b0b0f?style=for-the-badge&logo=threedotjs&logoColor=ffd166" alt="Three.js">
  <img src="https://img.shields.io/badge/Drizzle-ORM-c5f74f?style=for-the-badge&logo=drizzle&logoColor=0b0b0f" alt="Drizzle ORM">
  <img src="https://img.shields.io/badge/License-MIT-ffd166?style=for-the-badge" alt="MIT License">
</p>

<p align="center">
  <a href="#-live-snapshots"><b>Live Snapshots</b></a> ·
  <a href="#-theme-presets"><b>Theme Presets</b></a> ·
  <a href="#-system-architecture"><b>Architecture</b></a> ·
  <a href="#-quick-start"><b>Quick Start</b></a> ·
  <a href="#-deploy"><b>Deploy</b></a> ·
  <a href="#-creator--attribution"><b>Credits</b></a>
</p>

---

## ✦ Live Snapshots

> Real viewport captures rendered from the production build across desktop and mobile breakpoints.

<table>
  <tr>
    <th width="72%">Desktop Editorial View (1440px)</th>
    <th width="28%">Mobile Responsive (390px)</th>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/preview-desktop.jpg" alt="Desktop preview" width="100%">
    </td>
    <td align="center">
      <img src="docs/preview-mobile.jpg" alt="Mobile preview" width="230">
    </td>
  </tr>
</table>

---

## ✦ Engineering Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎛️ Zero-Code Configuration</h3>
      Identity, experience timeline, skill emblems, lab experiments, and SEO schemas live inside typed files under <code>config/</code>. Empty arrays automatically collapse unused UI sections.
    </td>
    <td width="50%" valign="top">
      <h3>🧊 Lazy Three.js 3D Stages</h3>
      Custom WebGL scenes (<code>CoreScene.tsx</code> &amp; <code>SmokeScene.tsx</code>) mounted via <code>useScene.ts</code> with lazy chunk loading so initial First Contentful Paint stays fast.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>⌨️ Global Command Palette</h3>
      Built-in <kbd>⌘</kbd> + <kbd>K</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> navigation drawer (<code>CommandPalette.tsx</code>) with instant page jumping, theme switching, and email copy actions.
    </td>
    <td width="50%" valign="top">
      <h3>🤖 AI &amp; Search Ready</h3>
      Ships with dynamic <code>/llms.txt</code>, <code>/rss.xml</code>, <code>/sitemap.xml</code>, <code>robots.ts</code>, and structured JSON-LD Schema.org metadata out of the box.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🖼️ Chroma-Key Asset Pipeline</h3>
      Drop a green-screen portrait in <code>assets-src/portrait.png</code> and run <code>build-assets.ts</code> to auto-generate WebP hero cutouts, favicons, and OpenGraph cards.
    </td>
    <td width="50%" valign="top">
      <h3>🔒 Safe Showcase Extractor</h3>
      <code>sync-projects.ts</code> validates external project URLs, blocks private/loopback SSRF targets, caches thumbnails in <code>public/cache/</code>, and falls back gracefully.
    </td>
  </tr>
</table>

---

## ✦ Theme Presets

Switch visual personality from a single line in `config/theme.config.ts` — supporting light/dark modes, corner radius tokens, and persistent user preferences.

<p align="center">
  <img src="docs/themes.svg" alt="Atelier Cobalt Graphite Theme Presets" width="100%">
</p>

---

## ✦ System Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="Build and Data Flow Architecture" width="100%">
</p>

<details>
<summary><b>📂 Explore Project Blueprint &amp; Key Modules</b></summary>

```text
├── config/
│   ├── portfolio.config.ts   # Identity, roles, experience, projects, contact
│   ├── theme.config.ts       # Theme preset ("atelier" | "cobalt" | "graphite")
│   └── seo.config.ts         # Site URL, metadata, Schema.org & llms.txt
├── content/
│   ├── work/*.md             # Deep-dive case studies with lightbox galleries
│   └── writing/*.md          # Long-form engineering notes & reading progress
├── scripts/
│   ├── build-assets.ts       # Automated cutout, favicon & OG card generator
│   ├── sync-projects.ts      # SSRF-safe external showcase thumbnail sync
│   └── encode-attribution.ts # Creator attribution checksum generator
├── components/
│   ├── three/                # CoreScene.tsx, SmokeScene.tsx, useScene.ts
│   ├── shell/                # Header, Footer, CommandPalette, CreditsModal
│   └── home/                 # Hero, Core, Experience, Skills, Work, Notes
└── src/
    ├── app/                  # App Router pages (/work, /writing, /lab, /resume, /uses)
    └── db/                   # Drizzle ORM schema & database client
```

</details>

---

## ✦ Quick Start

```bash
# 1. Install exact dependencies
npm ci

# 2. Start local development server
npm run dev

# 3. Build & verify static export
STATIC_EXPORT=true npm run build
```

<details>
<summary><b>✍️ Authoring Content, Assets &amp; Customisation Guide</b></summary>

### Add an Article or Case Study
Drop a Markdown file into `content/writing/` or `content/work/<slug>.md`:

```md
---
title: Designing Idempotent APIs
date: "2026-01-20"
summary: Preventing duplicate writes under network retries.
category: Architecture
tags: [backend, distributed-systems]
featured: true
---
```

### Regenerate Brand Assets
1. Place a solid green-screen portrait at `assets-src/portrait.png`.
2. Run `npx tsx scripts/build-assets.ts` to regenerate hero cutouts, avatars, and `public/og.jpg`.

> **Note:** Sample people, companies, metrics, and placeholders included in the starter config are fictional examples intended to be replaced before personal deployment.

</details>

---

## ✦ Deploy

[![Deploy to GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-0b0b0f?style=for-the-badge&logo=github)](https://github.com/heshansajitha/atelier-nextjs-portfolio/generate)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-0b0b0f?style=for-the-badge&logo=vercel)](https://vercel.com/new/clone?repository-url=https://github.com/heshansajitha/atelier-nextjs-portfolio)
[![Deploy to Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare_Pages-f38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://dash.cloudflare.com/?to=/:account/pages/new/provider/github)

| Platform | Build Command | Output | Required Settings |
| :--- | :--- | :--- | :--- |
| **GitHub Pages** | Handled by `.github/workflows/deploy.yml` | `out/` | **Settings → Pages → Source: GitHub Actions** |
| **Vercel** | `npm run build` | Default | `STATIC_EXPORT=true`, `NEXT_PUBLIC_SITE_URL` |
| **Cloudflare Pages** | `npm run build` | `out/` | `STATIC_EXPORT=true`, `NEXT_PUBLIC_SITE_URL`, `NODE_VERSION=22` |

---

## ✦ Creator & Attribution

<p align="center">
  <img src="docs/credit.svg" alt="Designed and Built by Sajitha Heshan" width="100%">
</p>

<details open>
<summary><b>🛡️ Multi-Layer Attribution &amp; Licensing</b></summary>

| Layer | Implementation | Purpose |
| :--- | :--- | :--- |
| **01 · Template Author** | **[Sajitha Heshan](https://github.com/heshansajitha)** (@heshansajitha) | UI/UX Architecture, Design System &amp; Motion SVGs |
| **02 · Runtime Credit** | `components/shell/CreditsModal.tsx` | In-app colophon modal &amp; attribution display |
| **03 · Integrity Check** | `scripts/encode-attribution.ts` → `lib/core/attribution.ts` | Encoded payload &amp; checksum verification |
| **04 · Open License** | [`LICENSE`](LICENSE) | Released under the **MIT License** |

</details>

<p align="center">
  <sub>Designed & Built by <a href="https://github.com/heshansajitha"><b>Sajitha Heshan</b></a> (@heshansajitha) · Built with Next.js, TypeScript, Tailwind CSS &amp; Three.js</sub>
</p>
