import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "../../../api/articles";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata",
});

export default function Blog() {
  const [articles, setArticles] = useState<Article[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/articles", { signal: controller.signal });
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
          Explore research on school skills, attention, sensory needs, and
          rehabilitation. Articles are selected automatically by headline
          and open on Science Daily.
        </p>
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
          {articles.map(({ title, link, published, category }) => (
            <a key={link} href={link} className="group flex flex-col rounded-3xl border bg-white p-6 transition-colors hover:border-primary focus-visible:outline-primary sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-3 text-primary">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold">{category}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h2 className="mb-6 text-xl leading-snug group-hover:text-primary group-hover:underline">{title}</h2>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <span>Source: Science Daily</span>
                <time dateTime={new Date(published).toISOString()}>{dateFormat.format(published)}</time>
              </div>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}
