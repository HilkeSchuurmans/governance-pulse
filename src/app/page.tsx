const articles = [
  {
    category: "AI Act",
    title: "Latest developments in European AI regulation",
    description:
      "Explore recent developments in the implementation of the EU AI Act.",
    source: "European Commission",
  },
  {
    category: "Privacy & GDPR",
    title: "Privacy considerations in AI governance",
    description:
      "Discover how data protection requirements influence responsible AI development.",
    source: "EDPB",
  },
  {
    category: "AI Governance",
    title: "Building trustworthy AI systems",
    description:
      "Insights into emerging practices for responsible AI governance.",
    source: "AI Governance Insights",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-8 py-6">
        <h1 className="text-2xl font-bold">Governance Pulse</h1>
        <p className="text-sm text-slate-500">
          Your personal AI governance intelligence hub
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-8 py-12">
        <h2 className="mb-2 text-3xl font-bold">
          Good morning, Hilke ☀️
        </h2>

        <p className="mb-10 text-slate-600">
          Stay informed about the latest developments in AI governance.
        </p>

        <nav className="mb-10 flex flex-wrap gap-3">
          {["Today", "AI Act", "Privacy & GDPR", "AI Governance"].map(
            (category) => (
              <span
                key={category}
                className="rounded-full bg-white px-5 py-2 text-sm shadow-sm"
              >
                {category}
              </span>
            )
          )}
        </nav>

        <h3 className="mb-6 text-xl font-semibold">
          Today's Highlights
        </h3>

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="text-xs font-semibold uppercase text-blue-600">
                {article.category}
              </span>

              <h4 className="mt-3 text-lg font-semibold">
                {article.title}
              </h4>

              <p className="mt-3 text-sm text-slate-600">
                {article.description}
              </p>

              <p className="mt-6 text-xs text-slate-400">
                Source: {article.source}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-blue-50 p-8">
          <h3 className="text-xl font-semibold">
            🎧 Your Daily Podcast
          </h3>

          <p className="mt-2 text-slate-600">
            Your personalised AI governance audio briefing.
          </p>

          <span className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white">
            Coming soon
          </span>
        </div>
      </div>
    </main>
  );
}
