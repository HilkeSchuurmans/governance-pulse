import "server-only";
import Parser from "rss-parser";
import { sources, type Category, type NewsSource } from "./sources";

const parser = new Parser();

export type NewsArticle = {
  id: string;
  title: string;
  description: string;
  source: string;
  category: Category;
  publishedAt: string;
  url: string;
};

async function fetchSource(
  source: NewsSource
): Promise<NewsArticle[]> {
  try {
    const feed = await parser.parseURL(source.url);

    return feed.items.slice(0, 10).map((item) => ({
      id: `${source.id}-${item.guid || item.link || item.title}`,
      title: item.title || "Untitled article",
      description: item.contentSnippet || "",
      source: source.name,
      category: source.category,
      publishedAt: item.isoDate || item.pubDate || "",
      url: item.link || "",
    }));
  } catch (error) {
    console.error(`Failed to fetch ${source.name}:`, error);
    return [];
  }
}

export async function getAllNews(): Promise<NewsArticle[]> {
  const results = await Promise.all(
    sources.map((source) => fetchSource(source))
  );

  return results
    .flat()
    .sort((a, b) => {
      const dateA = new Date(a.publishedAt).getTime() || 0;
      const dateB = new Date(b.publishedAt).getTime() || 0;

      return dateB - dateA;
    });
}