import "server-only";
import Parser from "rss-parser";

const parser = new Parser();

const EDPB_RSS_URL =
  "https://www.edpb.europa.eu/rss.xml_en";

export type EDPBArticle = {
  id: string;
  title: string;
  description: string;
  source: string;
  category: "Privacy & GDPR";
  publishedAt: string;
  url: string;
};

export async function getEDPBArticles(): Promise<EDPBArticle[]> {
  try {
    const feed = await parser.parseURL(EDPB_RSS_URL);

    return feed.items.slice(0, 10).map((item) => ({
      id: item.guid || item.link || item.title || "",
      title: item.title || "Untitled article",
      description: item.contentSnippet || "",
      source: "European Data Protection Board",
      category: "Privacy & GDPR",
      publishedAt: item.isoDate || item.pubDate || "",
      url: item.link || "",
    }));
  } catch (error) {
    console.error("Failed to fetch EDPB articles:", error);
    return [];
  }
}