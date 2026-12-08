"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";

type Category = "AI Act" | "Privacy & GDPR" | "AI Governance";

type Article = {
  id: string | number;
  category: Category;
  title: string;
  description: string;
  author?: string;
  source: string;
  readTime?: string;
  publishedAt?: string;
  url?: string;
};

const categories = [
  "Today",
  "AI Act",
  "Privacy & GDPR",
  "AI Governance",
  "Saved",
] as const;

type Tab = (typeof categories)[number];

function formatDate(date?: string) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getGreeting(date: Date) {
  const hour = date.getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";

  return "Good evening";
}

function subscribeToClock(callback: () => void) {
  const interval = window.setInterval(callback, 60_000);

  return () => window.clearInterval(interval);
}

function getClockSnapshot() {
  return Math.floor(Date.now() / 60_000);
}

function getServerClockSnapshot() {
  return 0;
}

function useCurrentTime() {
  const minute = useSyncExternalStore(
    subscribeToClock,
    getClockSnapshot,
    getServerClockSnapshot
  );

  return minute === 0 ? null : new Date(minute * 60_000);
}

export default function Home() {
  const today = useCurrentTime();
const displayDate = today
  ? today.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  : "";
  const [activeTab, setActiveTab] = useState<Tab>("Today");
  const [newsArticles, setNewsArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [savedArticles, setSavedArticles] = useState<
    (string | number)[]
  >([]);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/news.json`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch news articles");
        }

        const data: Article[] = await response.json();

        setNewsArticles(data);
      } catch (error) {
        console.error("Error loading articles:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  const toggleSaved = (id: string | number) => {
    setSavedArticles((previous) =>
      previous.includes(id)
        ? previous.filter((articleId) => articleId !== id)
        : [...previous, id]
    );
  };

  const filteredArticles = newsArticles.filter((article) => {
    if (activeTab === "Today") return true;

    if (activeTab === "Saved") {
      return savedArticles.includes(article.id);
    }

    return article.category === activeTab;
  });

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ================= HEADER ================= */}

      <header className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-6 md:px-10">

          <div className="mb-6 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-burgundy">
              The Morning Edition
            </span>

            <span className="text-xs text-muted">
              Independent. Curated. Human.
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.png`}
              alt="Governance Pulse logo"
              width={72}
              height={72}
              unoptimized
              className="mb-4 rounded-2xl"
            />

            <h1 className="font-editorial text-5xl font-bold tracking-tight text-burgundy md:text-7xl">
              Governance Pulse
            </h1>

            <p className="mt-3 text-sm text-muted">
              AI governance, regulation & privacy
            </p>
          </div>

          <div className="mt-8 border-t-2 border-b border-honey py-3 text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              {displayDate}
            </p>
          </div>

        </div>
      </header>

      {/* ================= CONTENT ================= */}

      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">

        {/* Navigation */}

        <nav
          aria-label="Article categories"
          className="mb-12 flex flex-wrap gap-3 border-b border-border pb-8"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              aria-pressed={activeTab === category}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeTab === category
                  ? "bg-burgundy text-white shadow-sm"
                  : "border border-border bg-paper text-foreground hover:bg-rose"
              }`}
            >
              {category}

              {category === "Saved" &&
                savedArticles.length > 0 && (
                  <span className="ml-2">
                    {savedArticles.length}
                  </span>
                )}
            </button>
          ))}
        </nav>

        {/* Morning introduction */}

        <section className="mb-12">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
            Your daily intelligence briefing
          </p>

          <h2 className="font-editorial text-4xl font-semibold tracking-tight md:text-5xl">
            {today 
            ? `${getGreeting(today)}, Hilke ☀️` 
            : "Your briefing"}
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            A little reading to stay curious, informed and
            connected to the latest developments in AI governance.
          </p>

        </section>

        {/* ================= ARTICLES ================= */}

        <section>

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-honey pb-4">

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
                The latest
              </p>

              <h3 className="font-editorial text-3xl font-semibold md:text-4xl">
                {activeTab === "Today"
                  ? "Today's Highlights"
                  : activeTab}
              </h3>
            </div>

            <span className="text-sm text-muted">
              {filteredArticles.length} articles
            </span>

          </div>

          {loading ? (

            <div className="py-16 text-center text-muted">
              Gathering your morning reading...
            </div>

          ) : error ? (

            <div className="border border-border bg-paper p-10 text-center">
              <p className="font-editorial text-xl">
                Unable to load the latest publications.
              </p>

              <p className="mt-2 text-sm text-muted">
                Please try refreshing the page.
              </p>
            </div>

          ) : filteredArticles.length === 0 ? (

            <div className="border border-border bg-paper p-10 text-center">

              <p className="font-editorial text-xl">
                Nothing here just yet.
              </p>

              <p className="mt-2 text-sm text-muted">
                {activeTab === "Saved"
                  ? "Save an interesting article to find it here later."
                  : "There are currently no articles in this section."}
              </p>

            </div>

          ) : (

            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">

              {filteredArticles.map((article) => {

                const isSaved = savedArticles.includes(article.id);

                return (
                  <article
                    key={article.id}
                    className="flex flex-col border-b border-border pb-8"
                  >

                    {/* Category + bookmark */}

                    <div className="mb-5 flex items-start justify-between gap-3">

                      <span className="rounded-full bg-rose px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-burgundy">
                        {article.category}
                      </span>

                      <button
                        onClick={() => toggleSaved(article.id)}
                        aria-label={
                          isSaved
                            ? "Remove saved article"
                            : "Save article"
                        }
                        aria-pressed={isSaved}
                        className="rounded-lg p-2 text-xl text-burgundy transition hover:bg-rose"
                        title={
                          isSaved
                            ? "Remove from saved"
                            : "Save article"
                        }
                      >
                        {isSaved ? "🔖" : "☆"}
                      </button>

                    </div>

                    {/* Article title */}

                    <h4 className="mb-4 font-editorial text-2xl font-semibold leading-snug text-foreground">

                      {article.url ? (

                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition hover:text-burgundy hover:underline"
                        >
                          {article.title}
                        </a>

                      ) : (

                        article.title

                      )}

                    </h4>

                    {/* Description only when available */}

                    {article.description && (

                      <p className="mb-6 text-sm leading-relaxed text-muted">
                        {article.description}
                      </p>

                    )}

                    {/* Source information */}

                    <div className="mt-auto pt-5">

                      <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">

                        <span className="font-semibold text-foreground">
                          {article.source}
                        </span>

                        {article.publishedAt && (
                          <>
                            <span>·</span>
                            <span>
                              {formatDate(article.publishedAt)}
                            </span>
                          </>
                        )}

                      </div>

                      {article.author && (
                        <p className="mb-3 text-xs text-muted">
                          By {article.author}
                        </p>
                      )}

                      {article.url && (

                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-burgundy hover:underline"
                        >
                          Read original ↗
                        </a>

                      )}

                    </div>

                  </article>
                );
              })}

            </div>

          )}

        </section>

        {/* ================= PODCAST ================= */}

        <section className="mt-16 border-t-2 border-honey bg-paper px-6 py-10 md:px-10">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
                Coming soon
              </p>

              <h3 className="font-editorial text-3xl font-semibold text-burgundy">
                🎧 The Morning Podcast
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Prefer listening over reading?
                Soon you&apos;ll be able to enjoy your daily
                AI governance briefing with your morning coffee.
              </p>

            </div>

            <span className="w-fit rounded-full border border-border px-6 py-3 text-sm font-medium text-burgundy">
              Audio edition
            </span>

          </div>

        </section>

        {/* ================= FOOTER ================= */}

        <footer className="mt-16 border-t border-honey pt-10 text-center">

          <h3 className="font-editorial text-2xl font-semibold text-burgundy">
            Governance Pulse
          </h3>

          <p className="mt-2 text-sm italic text-muted">
            Built for curiosity and continuous learning.
          </p>

          <div className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-muted">

            <p className="font-semibold text-foreground">
              Content & Attribution
            </p>

            <p className="mt-3">
              Governance Pulse curates links and limited information
              from publicly available sources. Original titles,
              authors and sources are credited where available.
              Content rights remain with their respective owners.
              Visit the original source for the complete publication.
            </p>

            <p className="mt-4">
              Governance Pulse is an independent personal project
              and is not affiliated with or endorsed by the
              referenced publishers or organisations.
            </p>

          </div>

          <div className="mt-10 border-t border-border pt-6 text-[10px] uppercase tracking-[0.2em] text-muted">
            Governance Pulse · The Morning Edition
          </div>

        </footer>

      </div>

    </main>
  );
}