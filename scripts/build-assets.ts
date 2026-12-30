import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { portfolio } from "../config/portfolio.config";

const out = "public/images";
const mono = "DejaVu Sans Mono, monospace";
const sans = "DejaVu Sans, sans-serif";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function cutout() {
  const { data, info } = await sharp("assets-src/portrait.png")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i] ?? 0;
    const g = data[i + 1] ?? 0;
    const b = data[i + 2] ?? 0;
    const spill = g - Math.max(r, b);
    const alpha = Math.min(1, Math.max(0, 1 - (spill - 12) / 70));
    const luma = Math.round(0.299 * r + 0.587 * Math.min(g, Math.max(r, b)) + 0.114 * b);
    data[i] = luma;
    data[i + 1] = luma;
    data[i + 2] = luma;
    data[i + 3] = Math.round(alpha * 255);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

function emblem(size: number, background = "#0B0B0E") {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" fill="${background}"/><path d="M12 52 L27 12 H37 L52 52 H42 L32 24 L22 52 Z" fill="#F4F1EA"/><rect x="27" y="41" width="10" height="11" fill="#FFB000"/><rect x="6" y="6" width="12" height="3" fill="#FFB000"/><rect x="6" y="6" width="3" height="12" fill="#FFB000"/></svg>`,
  );
}

function architecture() {
  const node = (x: number, y: number, w: number, title: string, sub: string, fill: string, ink: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="92" fill="${fill}"/><text x="${x + 20}" y="${y + 40}" font-family="${sans}" font-weight="700" font-size="22" fill="${ink}">${title}</text><text x="${x + 20}" y="${y + 68}" font-family="${mono}" font-size="14" fill="${ink}" opacity="0.75">${sub}</text>`;
  const line = (d: string) => `<path d="${d}" fill="none" stroke="#FFB000" stroke-width="3" stroke-dasharray="10 7"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800"><rect width="1280" height="800" fill="#0F3345"/>
  <text x="64" y="84" font-family="${sans}" font-weight="700" font-size="40" fill="#EDE9E0">Edge request path.</text>
  <text x="64" y="118" font-family="${mono}" font-size="15" fill="#FFB000">SYSTEM ARCHITECTURE / REV 7</text>
  <rect x="520" y="68" width="24" height="42" fill="#FFB000"/><rect x="560" y="68" width="656" height="42" fill="#FFB000"/>
  ${line("M300 286 H390")}${line("M650 286 H740")}${line("M870 332 V420")}${line("M520 332 V420")}${line("M870 512 V600")}${line("M520 512 V600")}${line("M1000 286 H1050 V646 H1000")}
  ${node(64, 240, 236, "Client", "HTTP/3 + 0-RTT", "#EDE9E0", "#0F3345")}
  ${node(390, 240, 260, "Edge worker", "auth, cache, route", "#FFB000", "#111113")}
  ${node(740, 240, 260, "API gateway", "rate limit, mTLS", "#EDE9E0", "#0F3345")}
  ${node(390, 420, 260, "KV cache", "p99 9 ms read", "#17475F", "#EDE9E0")}
  ${node(740, 420, 260, "Core service", "Rust, gRPC", "#17475F", "#EDE9E0")}
  ${node(390, 600, 260, "Event log", "partitioned, 7d", "#17475F", "#EDE9E0")}
  ${node(740, 600, 260, "PostgreSQL", "primary + 2 replicas", "#EDE9E0", "#0F3345")}
  <text x="64" y="760" font-family="${mono}" font-size="14" fill="#EDE9E0" opacity="0.6">Writes are idempotent. Reads degrade to cache. Every hop carries a trace id.</text></svg>`;
}

function terminal() {
  const rows: [string, string][] = [
    ["$ ship deploy --env production", "#F4F4F5"],
    ["  resolve   lockfile verified            0.4s", "#A1A1AA"],
    ["  build     312 modules                  8.1s", "#A1A1AA"],
    ["  test      1,204 passed, 0 failed      22.7s", "#A1A1AA"],
    ["  canary    5% traffic, error budget ok", "#F2BD5A"],
    ["  promote   14 regions", "#F2BD5A"],
    ["$ ship status", "#F4F4F5"],
    ["  healthy   p50 18ms   p99 71ms   err 0.01%", "#8FCB6B"],
    ["$ _", "#F4F4F5"],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="1280" height="720" fill="#121216"/><rect width="1280" height="64" fill="#F2BD5A"/>
  <text x="40" y="41" font-family="${mono}" font-weight="700" font-size="20" fill="#16110A">release-workflow.sh</text>
  ${rows.map(([text, color], i) => `<text xml:space="preserve" x="64" y="${146 + i * 60}" font-family="${mono}" font-size="28" fill="${color}">${escapeXml(text)}</text>`).join("")}</svg>`;
}

function latency() {
  const values = [212, 188, 176, 141, 118, 96, 88, 71];
  const bars = values
    .map((v, i) => {
      const x = 120 + i * 128;
      const h = v * 2.4;
      const fill = i === values.length - 1 ? "#F7D838" : i % 2 ? "#8B9097" : "#33383F";
      return `<rect x="${x}" y="${760 - h}" width="76" height="${h}" fill="${fill}"/><text x="${x + 38}" y="${744 - h}" text-anchor="middle" font-family="${mono}" font-size="20" fill="#111113">${v}</text><text x="${x + 38}" y="796" text-anchor="middle" font-family="${mono}" font-size="18" fill="#52525B">R${i + 1}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="1200" height="900" fill="#FAFAFA"/>
  <rect x="64" y="56" width="18" height="86" fill="#F7D838"/>
  <text x="106" y="96" font-family="${sans}" font-weight="700" font-size="44" fill="#111113">Edge latency, p99</text>
  <text x="106" y="136" font-family="${mono}" font-size="20" fill="#52525B">milliseconds per release</text>
  <path d="M100 760 H1140" stroke="#111113" stroke-width="2"/>${bars}
  <text x="100" y="856" font-family="${mono}" font-size="18" fill="#52525B">Sample benchmark data. Replace with your own measurements.</text></svg>`;
}

async function photo(source: string, name: string, width: number, height: number, gray = false) {
  let image = sharp(`assets-src/${source}.png`).resize(width, height, { fit: "cover" });
  if (gray) image = image.grayscale();
  await image.jpeg({ quality: 68, mozjpeg: true }).toFile(`${out}/${name}.jpg`);
}

async function main() {
  await mkdir(out, { recursive: true });
  const person = await cutout();
  await sharp(person).resize({ width: 860 }).webp({ quality: 78, alphaQuality: 90 }).toFile(`${out}/hero-cutout.webp`);

  const meta = await sharp(person).metadata();
  const scale = (meta.width ?? 1176) / 1176;
  const face = await sharp(person)
    .extract({
      left: Math.round(300 * scale),
      top: Math.round(80 * scale),
      width: Math.round(560 * scale),
      height: Math.round(560 * scale),
    })
    .resize(400, 400)
    .png()
    .toBuffer();
  await sharp({ create: { width: 400, height: 400, channels: 3, background: "#d9d5cc" } })
    .composite([{ input: face }])
    .jpeg({ quality: 82 })
    .toFile(`${out}/avatar.jpg`);

  await photo("tower", "tower", 1400, 900, true);
  await photo("desk", "workstation", 1200, 900);
  await photo("hands", "collaboration", 1200, 750, true);
  await photo("servers", "datacenter", 1280, 720);
  await photo("city", "skyline", 1400, 788);

  await sharp(Buffer.from(architecture())).jpeg({ quality: 82 }).toFile(`${out}/architecture.jpg`);
  await sharp(Buffer.from(terminal())).jpeg({ quality: 84 }).toFile(`${out}/terminal.jpg`);
  await sharp(Buffer.from(latency())).jpeg({ quality: 84 }).toFile(`${out}/latency.jpg`);

  await sharp(emblem(512)).png().toFile("public/logo.png");
  await sharp(emblem(64)).png().toFile("public/favicon.png");
  await sharp(emblem(180)).png().toFile("public/apple-touch-icon.png");

  const ogPerson = await sharp(person).resize({ height: 600 }).png().toBuffer();
  const name = escapeXml(portfolio.identity.name);
  const title = escapeXml(portfolio.identity.title.toUpperCase());
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0F3345"/>
  <rect x="780" width="300" height="630" fill="#FFB000"/><rect y="520" width="28" height="30" fill="#FFB000"/><rect x="44" y="520" width="90" height="30" fill="#FFB000"/>
  <text x="72" y="130" font-family="${mono}" font-size="18" fill="#EDE9E0">ENGINEERING PORTFOLIO</text>
  <text x="68" y="260" font-family="${sans}" font-weight="700" font-size="76" fill="#EDE9E0">${name}</text>
  <text x="72" y="316" font-family="${sans}" font-size="24" letter-spacing="3" fill="#EDE9E0">${title}</text>
  <rect x="72" y="360" width="560" height="2" fill="#EDE9E0" opacity="0.35"/>
  <text x="72" y="408" font-family="${mono}" font-size="20" fill="#FFB000">Case studies / Writing / Open source</text></svg>`;
  await sharp(Buffer.from(og))
    .composite([{ input: ogPerson, left: 705, top: 30 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile("public/og.jpg");
}

void main();
