import { mkdir, writeFile } from "node:fs/promises";
import { lookup as dnsLookup } from "node:dns";
import http from "node:http";
import https from "node:https";
import { BlockList, isIP, type LookupFunction } from "node:net";
import sharp from "sharp";
import { portfolio } from "../config/portfolio.config";
import type { ExtractedProject, ProjectInput } from "../lib/types";

const TIMEOUT = 5000;
const MAX_BYTES = 3_000_000;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const blocked = new BlockList();
const v4: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 3],
];
const v6: [string, number][] = [
  ["::", 128], ["::1", 128], ["64:ff9b::", 96], ["2002::", 16], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8],
];
v4.forEach(([address, prefix]) => blocked.addSubnet(address, prefix, "ipv4"));
v6.forEach(([address, prefix]) => blocked.addSubnet(address, prefix, "ipv6"));

function isBlocked(address: string): boolean {
  const family = isIP(address);
  if (!family) return true;
  return blocked.check(address, family === 6 ? "ipv6" : "ipv4");
}

const safeLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { all: true }, (error, addresses) => {
    if (error) return callback(error, "", 4);
    const first = addresses[0];
    if (!first || addresses.some((entry) => isBlocked(entry.address))) {
      return callback(new Error(`Blocked address for ${hostname}`), "", 4);
    }
    if (options.all) return callback(null, addresses);
    callback(null, first.address, first.family);
  });
};

function request(target: string, redirects = 3): Promise<{ body: Buffer; url: string; type: string }> {
  return new Promise((resolve, reject) => {
    const url = new URL(target);
    if (url.protocol !== "https:" && url.protocol !== "http:") return reject(new Error("Unsupported protocol"));
    const host = url.hostname.replace(/^\[|\]$/g, "");
    if (host === "localhost" || (isIP(host) && isBlocked(host))) return reject(new Error("Blocked host"));
    const client = url.protocol === "https:" ? https : http;
    const signal = AbortSignal.timeout(TIMEOUT);
    const req = client.get(url, { lookup: safeLookup, signal, headers: { "user-agent": "atelier-sync/1.0" } }, (res) => {
      const status = res.statusCode ?? 0;
      if (status >= 300 && status < 400 && res.headers.location && redirects > 0) {
        res.resume();
        request(new URL(res.headers.location, url).toString(), redirects - 1).then(resolve, reject);
        return;
      }
      if (status !== 200) {
        res.resume();
        reject(new Error(`Status ${status}`));
        return;
      }
      const chunks: Buffer[] = [];
      let size = 0;
      res.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_BYTES) req.destroy(new Error("Response too large"));
        else chunks.push(chunk);
      });
      res.on("end", () => resolve({ body: Buffer.concat(chunks), url: url.toString(), type: String(res.headers["content-type"] ?? "") }));
      res.on("error", reject);
    });
    req.on("error", reject);
  });
}

function decode(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function tagAttribute(html: string, tag: string, key: string, value: string, wanted: string): string {
  const tags = html.match(new RegExp(`<${tag}\\b[^>]*>`, "gi")) ?? [];
  for (const entry of tags) {
    if (new RegExp(`\\b${key}\\s*=\\s*["'](?:[^"']*\\s)?${value}(?:\\s[^"']*)?["']`, "i").test(entry)) {
      const match = entry.match(new RegExp(`\\b${wanted}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"));
      if (match) return decode(match[1] ?? match[2] ?? "");
    }
  }
  return "";
}

async function cacheImage(source: string, base: string, name: string, width: number): Promise<string> {
  if (!source) return "";
  try {
    const response = await request(new URL(source, base).toString());
    const embedded = response.body.indexOf(PNG_SIGNATURE);
    const body = embedded > 0 && response.body.readUInt16LE(2) === 1 ? response.body.subarray(embedded) : response.body;
    await sharp(body, { limitInputPixels: 30_000_000 })
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(`public/cache/projects/${name}.webp`);
    return `/cache/projects/${name}.webp`;
  } catch {
    return "";
  }
}

async function extract(project: ProjectInput): Promise<ExtractedProject> {
  const slug = project.slug.replace(/[^a-z0-9-]/gi, "-");
  const fallback: ExtractedProject = { slug: project.slug, url: project.url, title: "", description: "", image: "", favicon: "", ok: false };
  try {
    const page = await request(project.url);
    const html = page.body.toString("utf8");
    const image = tagAttribute(html, "meta", "property", "og:image", "content");
    const icon =
      tagAttribute(html, "link", "rel", "apple-touch-icon", "href") ||
      tagAttribute(html, "link", "rel", "icon", "href") ||
      "/favicon.ico";
    return {
      ...fallback,
      title: decode(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? ""),
      description: tagAttribute(html, "meta", "name", "description", "content"),
      image: await cacheImage(image, page.url, slug, 960),
      favicon: await cacheImage(icon, page.url, `${slug}-icon`, 64),
      ok: true,
    };
  } catch (error) {
    console.warn(`[sync] ${project.url} unreachable, using local fallback (${(error as Error).message})`);
    return fallback;
  }
}

async function githubStats(): Promise<Record<string, { stars: number; forks: number }>> {
  const user = portfolio.identity.githubUsername;
  if (!/^[a-z0-9-]{1,39}$/i.test(user)) return {};
  try {
    const response = await fetch(`https://api.github.com/users/${user}/repos?per_page=100`, {
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!response.ok) return {};
    const repos = (await response.json()) as { name: string; stargazers_count: number; forks_count: number }[];
    return Object.fromEntries(repos.map((repo) => [repo.name, { stars: repo.stargazers_count, forks: repo.forks_count }]));
  } catch {
    return {};
  }
}

async function main() {
  await mkdir("public/cache/projects", { recursive: true });
  await mkdir("generated", { recursive: true });
  const projects = await Promise.all(portfolio.projects.map(extract));
  await writeFile("generated/projects.json", JSON.stringify(projects, null, 2));
  await writeFile("generated/github.json", JSON.stringify(await githubStats(), null, 2));
  console.log(`[sync] ${projects.filter((p) => p.ok).length}/${projects.length} showcase URLs extracted`);
}

void main();
