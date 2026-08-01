import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "content");

export {
  PROJECT_CATEGORIES,
  type ProjectCategory,
  PROJECT_INDUSTRIES,
  type ProjectIndustry,
} from "./constants";

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  thumbnail?: string;
  year: string;
  type: string;
  client: string;
  timeline: string;
  contribution: string;
  intro: string;
  category: string;
  industry?: string;
  order: number;
  websiteUrl?: string;
  hasWebsiteButton?: boolean;
  pdfUrl?: string;
  hasPdfButton?: boolean;
  splitSections?: boolean;
};

export type ProjectSection = {
  image?: string;
  bodyHtml: string;
};

export type ProjectData = ProjectMeta & {
  contentHtml: string;
  sections: ProjectSection[];
};

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  thumbnail?: string;
  externalUrl?: string;
};

export type ArticleSection = {
  image?: string;
  bodyHtml: string;
};

export type ArticleData = ArticleMeta & {
  contentHtml: string;
  sections: ArticleSection[];
};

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
    contribution: data.contribution ?? "",
    intro: data.intro ?? "",
    category: data.category ?? "Website",
    industry: data.industry || undefined,
    order: typeof data.order === "number" ? data.order : 999,
    websiteUrl: data.websiteUrl || undefined,
    hasWebsiteButton: Boolean(data.websiteButton),
    pdfUrl: data.pdfUrl || undefined,
    hasPdfButton: Boolean(data.pdfButton),
    splitSections: Boolean(data.splitSections),
  };
}

export function getAllProjects(): ProjectMeta[] {
  return readMarkdownFiles("project")
    .map(({ slug, data }) => toProjectMeta(slug, data))
    .sort((a, b) => a.order - b.order || Number(b.year) - Number(a.year));
}

async function markdownToHtml(markdown: string): Promise<string> {
  if (!markdown || !markdown.trim()) return "";
  const processed = await remark().use(html).process(markdown);
  return processed.toString();
}

export async function getProjectBySlug(slug: string): Promise<ProjectData | null> {
  const all = readMarkdownFiles("project");
  const entry = all.find((item) => item.slug === slug);
  if (!entry) return null;

  const rawSections: Array<{ image?: string; body?: string }> = Array.isArray(
    entry.data.sections,
  )
    ? entry.data.sections
    : [];
  const sections: ProjectSection[] = await Promise.all(
    rawSections.map(async (section) => ({
      image: section.image || undefined,
      bodyHtml: await markdownToHtml(section.body ?? ""),
    })),
  );

  return {
    ...toProjectMeta(entry.slug, entry.data),
    contentHtml: await markdownToHtml(entry.content),
    sections,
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
      externalUrl: data.externalUrl,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getArticleBySlug(slug: string): Promise<ArticleData | null> {
  const all = readMarkdownFiles("article");
  const entry = all.find((item) => item.slug === slug);
  if (!entry) return null;

  const rawSections: Array<{ image?: string; body?: string }> = Array.isArray(
    entry.data.sections,
  )
    ? entry.data.sections
    : [];
  const sections: ArticleSection[] = await Promise.all(
    rawSections.map(async (section) => ({
      image: section.image || undefined,
      bodyHtml: await markdownToHtml(section.body ?? ""),
    })),
  );

  return {
    slug: entry.slug,
    title: entry.data.title ?? "",
    date: entry.data.date ?? "",
    category: entry.data.category ?? "",
    excerpt: entry.data.excerpt ?? "",
    thumbnail: entry.data.thumbnail,
    contentHtml: await markdownToHtml(entry.content),
    sections,
  };
}
