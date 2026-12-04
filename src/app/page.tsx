"use client";

import { useEffect, useState } from "react";

type Category = "AI Act" | "Privacy & GDPR" | "AI Governance";

type Article = {
  id: string | number;
  category: Category;
  title: string;
  description: string;
  source: string;
  readTime?: string;
  publishedAt?: string;
  url?: string;
};

const exampleArticles: Article[] = [
  {
    id: 1,
    category: "AI Act",
    title: "Understanding the EU AI Act",
    description:
      "Explore the risk-based approach to AI regulation and what it means for organisations developing or deploying AI systems.",
    source: "European Commission",
    readTime: "5 min",
  },
  {
    id: 2,
    category: "Privacy & GDPR",
    title: "Data protection in the age of AI",
    description:
      "How GDPR principles influence the development and responsible use of artificial intelligence.",
    source: "EDPB",
    readTime: "4 min",
  },
  {
    id: 3,
    category: "AI Governance",
    title: "From AI principles to practice",
    description:
      "How organisations can translate responsible AI principles into practical governance processes.",
    source: "AI Governance Insights",
    readTime: "6 min",
  },
  {
    id: 4,
    category: "AI Act",
    title: "High-risk AI systems explained",
    description:
      "A closer look at the classification of high-risk AI systems and the obligations that follow.",
    source: "EU AI Act",
    readTime: "7 min",
  },
  {
    id: 5,
    category: "Privacy & GDPR",
    title: "Automated decision-making and fundamental rights",
    description:
      "Exploring the relationship between automated decision-making, privacy and fundamental rights.",
    source: "Privacy Insights",
    readTime: "5 min",
  },
];

const categories = [
  "Today",
  "AI Act",
  "Privacy & GDPR",
  "AI Governance",
  "Saved",
] as const;

type Tab = (typeof categories)[number];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("Today");
  const [newsArticles, setNewsArticles] = useState<Article[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchArticles() {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/news.json`);

      if (!response.ok) {
        throw new Error("Failed to fetch EDPB articles");
      }

      const data: Article[] = await response.json();

      setNewsArticles(data);
    } catch (error) {
      console.error("Error loading articles:", error);
    } finally {
      setLoading(false);
    }
  }

  fetchArticles();
}, []);

  const [savedArticles, setSavedArticles] = useState<(string | number)[]>([]);

  const toggleSaved = (id: string | number) => {
    setSavedArticles((previous) =>
      previous.includes(id)
        ? previous.filter((articleId) => articleId !== id)
        : [...previous, id]
    );
  };

  const articles = [...newsArticles, ...exampleArticles];

  const filteredArticles = articles.filter((article) => {
    if (activeTab === "Today") return true;

    if (activeTab === "Saved") {
      return savedArticles.includes(article.id);
    }

    return article.category === activeTab;
  });

  return (
    <main className="min-h-screen bg-[#F8F9FC] text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Governance <span className="text-indigo-600">Pulse.</span>
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Your personal AI governance intelligence hub
            </p>
          </div>

          <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-medium text-indigo-700">
            Personal briefing
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Welcome */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-medium text-indigo-600">
            YOUR DAILY INTELLIGENCE BRIEFING
          </p>

          <h2 className="text-4xl font-bold tracking-tight">
            Good morning, Hilke ☀️
          </h2>

          <p className="mt-4 max-w-2xl text-slate-500">
            Your curated space for developments in AI governance,
            regulation and privacy.
          </p>
        </section>

        {/* Navigation */}
        <nav className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              aria-pressed={activeTab === category}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeTab === category
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50"
              }`}
            >
              {category}
              {category === "Saved" && savedArticles.length > 0 && (
                <span className="ml-2">{savedArticles.length}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Articles */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">
                {activeTab === "Today"
                  ? "Today's Highlights"
                  : activeTab}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {filteredArticles.length} articles
              </p>
            </div>
          </div>

          {loading ? (
              <div className="rounded-2xl bg-white p-10 text-center text-slate-500">
                Loading latest publications...
              </div>
            ) : filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-slate-500">
                No articles here yet. Save an article to see it here.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => {
                const isSaved = savedArticles.includes(article.id);

                return (
                  <article
                    key={article.id}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                        {article.category}
                      </span>

                      <button
                        onClick={() => toggleSaved(article.id)}
                        aria-label={
                          isSaved ? "Remove saved article" : "Save article"
                        }
                        aria-pressed={isSaved}
                        className="rounded-lg p-2 text-xl transition hover:bg-slate-100"
                        title={isSaved ? "Remove from saved" : "Save article"}
                      >
                        {isSaved ? "🔖" : "☆"}
                      </button>
                    </div>
                    <h4 className="mb-3 text-lg font-semibold leading-snug">
                      {article.url ? (
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-indigo-600 hover:underline"
                        >
                          {article.title}
                        </a>
                      ) : (
                        article.title
                      )}
                    </h4>

                    <p className="mb-6 flex-grow text-sm leading-relaxed text-slate-500">
                      {article.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
                      <span>{article.source}</span>
                      <span>
                        {article.publishedAt
                          ? new Date(article.publishedAt).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : article.readTime
                            ? `${article.readTime} read`
                            : ""}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Podcast */}
        <section className="mt-14 rounded-2xl bg-indigo-950 p-8 text-white">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-300">
                Coming soon
              </p>

              <h3 className="text-2xl font-semibold">
                🎧 Your Daily Podcast
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-200">
                Prefer listening? Soon you&apos;ll be able to start
                your day with a personalised AI governance briefing.
              </p>
            </div>

            <span className="w-fit rounded-xl bg-white/10 px-6 py-3 text-sm font-medium text-white">
              Audio briefing
            </span>
          </div>
        </section>

        <footer className="mt-12 text-center text-xs text-slate-400">
          Governance Pulse · Built for curiosity and continuous learning
        </footer>
      </div>
    </main>
  );
}
