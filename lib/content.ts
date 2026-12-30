import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { portfolio } from "@/config/portfolio.config";
import { asset } from "@/lib/site";

export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  tags: string[];
  cover: string;
  featured: boolean;
  minutes: number;
  body: string;
}

export interface Heading {
  id: string;
  text: string;
  depth: number;
}

const root = path.join(process.cwd(), "content");

function readFolder(folder: "writing" | "work") {
  const directory = path.join(root, folder);
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({ slug: file.slice(0, -3), ...matter(readFileSync(path.join(directory, file), "utf8")) }));
}

export function getPosts(): Post[] {
  if (!portfolio.features.enableWriting) return [];
  return readFolder("writing")
    .map(({ slug, data, content }) => {
      const raw: unknown = data.date;
      const date = raw instanceof Date ? raw.toISOString().slice(0, 10) : String(raw ?? "1970-01-01");
      return {
        slug,
        title: String(data.title ?? slug),
        date,
        summary: String(data.summary ?? ""),
        category: String(data.category ?? "Notes"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        cover: String(data.cover ?? ""),
        featured: Boolean(data.featured),
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        body: content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getCaseStudy(slug: string): string {
  return readFolder("work").find((entry) => entry.slug === slug)?.content ?? "";
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  data?: Record<string, unknown>;
  children?: Node[];
}

function walk(node: Node, visit: (node: Node) => void) {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
}

function textOf(node: Node): string {
  return node.value ?? node.children?.map(textOf).join("") ?? "";
}

function remarkCallouts() {
  return (tree: unknown) =>
    walk(tree as Node, (node) => {
      if (node.type !== "blockquote") return;
      const paragraph = node.children?.[0];
      const first = paragraph?.children?.[0];
      const match = first?.value?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/);
      if (!first?.value || !match) return;
      const kind = (match[1] ?? "NOTE").toLowerCase();
      first.value = first.value.slice(match[0].length);
      node.data = { hProperties: { className: ["callout", `callout-${kind}`], "data-label": kind } };
    });
}

export async function renderMarkdown(source: string): Promise<{ html: string; headings: Heading[] }> {
  const headings: Heading[] = [];
  const collect = () => (tree: unknown) =>
    walk(tree as Node, (node) => {
      if (node.tagName === "h2" || node.tagName === "h3") {
        headings.push({ id: String(node.properties?.id ?? ""), text: textOf(node), depth: Number(node.tagName[1]) });
      }
      if (node.tagName === "img" && node.properties) {
        node.properties.src = asset(String(node.properties.src ?? ""));
        node.properties.loading = "lazy";
        node.properties.decoding = "async";
      }
      if (node.tagName === "a" && node.properties) {
        const href = String(node.properties.href ?? "");
        if (href.startsWith("/")) node.properties.href = asset(href);
      }
    });
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkCallouts)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(collect)
    .use(rehypeStringify)
    .process(source);
  return { html: String(file), headings };
}
