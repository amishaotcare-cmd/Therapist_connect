import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "../../../api/articles";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata",
});
const filters = ["All", "Children", "Teens", "Adults", "Caregivers"] as const;

export function ReadingList() {
  const header = useRef<HTMLElement>(null);
  const contactTop = useRef<number | undefined>(undefined);
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const visible = articles?.filter(article => filter === "All" || article.audiences.includes(filter));

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      let results: Article[] = [];
      try {
        const response = await fetch("/api/articles?v=2", { signal: controller.signal });
        const data = response.ok ? await response.json() : [];
        if (Array.isArray(data)) results = data;
      } catch {
        // Show the publisher fallback if the feed is unavailable.
      }
      if (controller.signal.aborted) return;
      contactTop.current = document.getElementById("contact")?.getBoundingClientRect().top;
      setArticles(results);
    }
    // On the long homepage, wait until the reader approaches the blog.
    if (header.current && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      }, { rootMargin: "1400px 0px" });
      observer.observe(header.current);
      return () => {
        observer.disconnect();
        controller.abort();
      };
    }
    load();
    return () => controller.abort();
  }, []);

  // The feed can expand above a visitor who jumped straight to the form.
  useLayoutEffect(() => {
    const before = contactTop.current;
    const contact = document.getElementById("contact");
    if (before === undefined || !contact) return;
    contactTop.current = undefined;
    const target = document.activeElement;
    const headerBottom = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
    if ((target === contact || target?.id === "message-form") && before > headerBottom + 2) {
      target.scrollIntoView();
    } else if (before < window.innerHeight / 2) {
      window.scrollBy({ top: contact.getBoundingClientRect().top - before, behavior: "instant" });
    }
  }, [articles]);

  return (
    <>
      <header ref={header} className="mx-auto mb-10 max-w-2xl text-center" data-reveal="">
        <span className="eyebrow">From the blog</span>
        <h2 className="display mb-5">Research &amp; <em>reading</em></h2>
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
        <div className="reading-grid">
          <p role="status" className={visible?.length ? "sr-only" : "text-center md:col-span-2"}>
            {visible?.length
              ? `${visible.length} results for ${filter}`
              : "No matches for this audience right now. Select All to see other resources."}
          </p>
          {visible?.map(({ title, link, published, category, source }) => (
            <a key={link} href={link} className="article-link group flex flex-col rounded-3xl border bg-white p-6 hover:border-primary sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-3 text-primary">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold">{category}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h3 className="mb-6 text-2xl leading-snug group-hover:text-primary group-hover:underline">{title}</h3>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <span>Source: {source}</span>
                <time dateTime={new Date(published).toISOString()}>{dateFormat.format(published)}</time>
              </div>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
