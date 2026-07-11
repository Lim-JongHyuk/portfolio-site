import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");

export { PROJECT_CATEGORIES, type ProjectCategory } from "./constants";

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  thumbnail?: string;
  year: string;
  type: string;
  client: string;
  timeline: string;
  intro: string;
  category: string;
  order: number;
};

export type ProjectData = ProjectMeta & { contentHtml: string };

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  thumbnail?: string;
};

export type ArticleData = ArticleMeta & { contentHtml: string };

function readMarkdownFiles(collection: "project" | "article"): {
  slug: string;
  data: Record<string, any>;
  content: string;
}[] {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const fullPath = path.join(dir, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      return { slug, data, content };
    });
}

function toProjectMeta(slug: string, data: Record<string, any>): ProjectMeta {
  return {
    slug,
    title: data.title ?? "",
    summary: data.summary ?? "",
    thumbnail: data.thumbnail,
    year: data.year ?? "",
    type: data.type ?? "",
    client: data.client ?? "",
    timeline: data.timeline ?? "",
    intro: data.intro ?? "",
    category: data.category ?? "Website",
    order: typeof data.order === "number" ? data.order : 999,
  };
}

export function getAllProjects(): ProjectMeta[] {
  return readMarkdownFiles("project")
    .map(({ slug, data }) => toProjectMeta(slug, data))
    .sort((a, b) => a.order - b.order || Number(b.year) - Number(a.year));
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  const all = readMarkdownFiles("project");
  const entry = all.find((item) => item.slug === slug);
  if (!entry) return null;
  const processed = await remark().use(html).process(entry.content);
  return {
    ...toProjectMeta(entry.slug, entry.data),
    contentHtml: processed.toString(),
  };
}

export function getAllArticles(): ArticleMeta[] {
  return readMarkdownFiles("article")
    .map(({ slug, data }) => ({
      slug,
      title: data.title ?? "",
      date: data.date ?? "",
      category: data.category ?? "",
      excerpt: data.excerpt ?? "",
      thumbnail: data.thumbnail,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticleBySlug(slug: string): Promise<ArticleData | null> {
  const all = readMarkdownFiles("article");
  const entry = all.find((item) => item.slug === slug);
  if (!entry) return null;
  const processed = await remark().use(html).process(entry.content);
  return {
    slug: entry.slug,
    title: entry.data.title ?? "",
    date: entry.data.date ?? "",
    category: entry.data.category ?? "",
    excerpt: entry.data.excerpt ?? "",
    thumbnail: entry.data.thumbnail,
    contentHtml: processed.toString(),
  };
}
