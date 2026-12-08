import Parser from "rss-parser";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { sources } from "../lib/sources";

const parser = new Parser();

async function fetchNews() {
  console.log("Fetching Governance Pulse news...");

  const results = await Promise.all(
    sources.map(async (source) => {
      try {
        console.log(`Fetching: ${source.name}`);

        const feed = await parser.parseURL(source.url);

        return feed.items.slice(0, 10).map((item) => ({
          id: `${source.id}-${item.guid || item.link || item.title}`,
          title: item.title || "Untitled article",
          description: "",
          author: item.creator || item.author || "",
          source: source.name,
          category: source.category,
          publishedAt: item.isoDate || item.pubDate || "",
          url: item.link || "",
        }));
      } catch (error) {
        console.error(`Failed to fetch ${source.name}:`, error);
        return [];
      }
    })
  );

  const articles = results
    .flat()
    .sort(
      (a, b) =>
        (new Date(b.publishedAt).getTime() || 0) -
        (new Date(a.publishedAt).getTime() || 0)
    );

    if (articles.length === 0) {
      throw new Error(
        "No articles fetched."
      );
    }

  const publicDirectory = path.join(process.cwd(), "public");
  const outputPath = path.join(publicDirectory, "news.json");

  await mkdir(publicDirectory, { recursive: true });

  await writeFile(
    outputPath,
    JSON.stringify(articles, null, 2),
    "utf-8"
  );

  console.log(`Saved ${articles.length} articles to public/news.json`);
}

fetchNews().catch((error) => {
  console.error("News update failed:", error);
  process.exit(1);
});