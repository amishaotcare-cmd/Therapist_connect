import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "../../../api/articles";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata",
});
const filters = ["All", "Children", "Teens", "Adults", "Caregivers"] as const;

export default function Blog() {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const visible = articles?.filter(article => filter === "All" || article.audiences.includes(filter));

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/articles?v=2", { signal: controller.signal });
        const data = response.ok ? await response.json() : [];
        setArticles(Array.isArray(data) ? data : []);
      } catch {
        if (!controller.signal.aborted) setArticles([]);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="mb-5 text-4xl md:text-5xl">Research &amp; reading</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Explore articles and podcasts about everyday skills, school, and
          rehabilitation. Links are selected automatically by headline
          and open on the publisher’s website.
        </p>
        {articles && articles.length > 0 && (
          <div role="group" aria-label="Filter by audience" className="mt-7 flex flex-wrap justify-center gap-2">
            {filters.map(label => (
              <button
                key={label}
                type="button"
                aria-pressed={label === filter}
                onClick={() => setFilter(label)}
                className="min-h-11 cursor-pointer rounded-full border border-primary/25 px-4 text-sm font-semibold text-primary hover:bg-primary/10 aria-pressed:bg-primary aria-pressed:text-white"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {articles === null ? (
        <p role="status" className="text-center">Loading articles…</p>
      ) : articles.length === 0 ? (
        <div className="rounded-3xl bg-primary/5 p-8 text-center">
          <p role="status">No matching articles are available right now.</p>
          <a href="https://www.sciencedaily.com/news/mind_brain/learning_disorders/"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Browse learning research on Science Daily <ArrowUpRight size={18} />
          </a>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          <p role="status" className={visible?.length ? "sr-only" : "text-center md:col-span-2"}>
            {visible?.length
              ? `${visible.length} results for ${filter}`
              : "No matches for this audience right now. Select All to see other resources."}
          </p>
          {visible?.map(({ title, link, published, category, source }) => (
            <a key={link} href={link} className="group flex flex-col rounded-3xl border bg-white p-6 transition-colors hover:border-primary focus-visible:outline-primary sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-3 text-primary">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold">{category}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h2 className="mb-6 text-xl leading-snug group-hover:text-primary group-hover:underline">{title}</h2>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <span>Source: {source}</span>
                <time dateTime={new Date(published).toISOString()}>{dateFormat.format(published)}</time>
              </div>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}
