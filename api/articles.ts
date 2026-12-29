import type { IncomingMessage, ServerResponse } from "node:http";
import { XMLParser } from "fast-xml-parser";

const feeds = ["literacy", "learning_disorders", "add_and_adhd", "autism", "stroke"];

// Only the headline determines relevance, never the feed name or article body.
const topics = [
  {
    name: "Everyday skills",
    keywords: /\b(occupational therapy|daily living|self[- ]care skills|fine motor|gross motor|motor skills?|hand[- ]eye coordination|motor planning|caregiver training)\b/i,
  },
  {
    name: "School skills",
    keywords: /\b(handwriting|hand writing|pencil grip|visual[- ]motor|writing skills?|dyslexia|reading skills?|learning disabilit(?:y|ies))\b/i,
  },
  {
    name: "Sensory & social skills",
    keywords: /\b(sensory (?:processing|overload|integration|regulation)|autis(?:m|tic)|social skills?|social communication|emotional regulation|self[- ]regulation)\b/i,
  },
  {
    name: "Attention & planning",
    keywords: /\b(ADHD|attention deficit|executive function(?:s|ing)?|working memory|attention span)\b/i,
  },
  {
    name: "Rehabilitation",
    keywords: /\b(stroke (?:recovery|rehabilitation)|occupational rehabilitation|recover(?:y|ing)? (?:from|after) (?:a )?stroke|hand function|hand therapy|return(?:ing)? to work|ergonomics?)\b/i,
  },
];

const excluded = /\b(mice|rats?|monkeys?|animals?|drugs?|pills?|medications?|injections?|genetic\w*|genes?|pregnancy|cure[sd]?|stem cells?)\b/i;
const dailyLife = /\b(handwriting|skills?|motor|attention|school|learning|social|communication|sensory|emotions?|emotional|faces|strengths|behaviou?r|sleep|anxiety|play|routines?|memory|friendships?|language|self[- ]regulation)\b/i;
const parser = new XMLParser({
  parseTagValue: false,
  isArray: (_, path) => path === "rss.channel.item",
});

export type Article = {
  title: string;
  link: string;
  category: string;
  published: number;
};

export function parseFeed(xml: string): Article[] {
  if (xml.length > 500_000 || /<!DOCTYPE/i.test(xml)) return [];
  const items = parser.parse(xml, true)?.rss?.channel?.item;
  if (!Array.isArray(items)) return [];

  const articles: Article[] = [];
  for (const { title: rawTitle, link, pubDate } of items) {
    const title = typeof rawTitle === "string" ? rawTitle.replaceAll("&#039;", "'") : "";
    if (!title || typeof link !== "string" || typeof pubDate !== "string") continue;
    if (!/^https:\/\/www\.sciencedaily\.com\/releases\/\d{4}\/\d{2}\/\d+\.htm$/.test(link)) continue;
    const published = Date.parse(pubDate);
    if (!Number.isFinite(published) || excluded.test(title)) continue;
    // Diagnosis alone also matches unrelated news about genetics and other conditions.
    if (/\b(autis(?:m|tic)|ADHD)\b/i.test(title) && !dailyLife.test(title)) continue;
    const topic = topics.find(({ keywords }) => keywords.test(title));
    if (topic) articles.push({ title, link, category: topic.name, published });
  }
  return articles;
}

export function selectArticles(articles: Article[]) {
  const seen = new Set<string>();
  const counts = new Map<string, number>();
  return articles.sort((a, b) => b.published - a.published).filter(({ title, link, category }) => {
    const count = counts.get(category) ?? 0;
    const key = title.toLowerCase();
    if (count >= 2 || seen.has(link) || seen.has(key)) return false;
    counts.set(category, count + 1);
    seen.add(link);
    seen.add(key);
    return true;
  });
}

async function readFeed(feed: string) {
  const response = await fetch(`https://www.sciencedaily.com/rss/mind_brain/${feed}.xml`, {
    signal: AbortSignal.timeout(5000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`RSS status ${response.status}`);
  return parseFeed(await response.text());
}

export default async function articles(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  const results = await Promise.allSettled(feeds.map(readFeed));
  const selected = selectArticles(results.flatMap(result =>
    result.status === "fulfilled" ? result.value : [],
  ));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", selected.length
    ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
    : "public, max-age=60, s-maxage=300");
  res.end(JSON.stringify(selected));
}
