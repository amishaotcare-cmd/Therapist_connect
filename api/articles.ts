import type { IncomingMessage, ServerResponse } from "node:http";
import { XMLParser } from "fast-xml-parser";

const publishers = {
  "Science Daily": {
    base: "https://www.sciencedaily.com/rss/mind_brain/",
    paths: ["literacy.xml", "learning_disorders.xml", "add_and_adhd.xml", "autism.xml", "stroke.xml"],
    article: /^https:\/\/www\.sciencedaily\.com\/releases\/\d{4}\/\d{2}\/\d+\.htm$/,
  },
  "MedicalXpress.com": {
    base: "https://medicalxpress.com/rss-feed/",
    paths: [
      "physiatry-news/", "tags/motor+skills/", "tags/social+skills/",
      "tags/sensory+processing/", "tags/executive+function/",
    ],
    article: /^https:\/\/medicalxpress\.com\/news\/\d{4}-\d{2}-[\w-]+\.html$/,
  },
  "OT Schoolhouse": {
    base: "https://www.otschoolhouse.com/",
    paths: ["blog-feed.xml"],
    article: /^https:\/\/www\.otschoolhouse\.com\/single-post\/[\w-]+\/?$/,
  },
};
type Source = keyof typeof publishers;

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
    keywords: /\b(sensory (?:processing|overload|integration|regulation)|sensory[- ]motor|autis(?:m|tic)|social skills?|social communication|emotional regulation|self[- ]regulation)\b/i,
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

const excluded = /\b(mice|rats?|monkeys?|animals?|drugs?|pills?|medications?|medicines?|prescriptions?|stimulants?|methylphenidate|injections?|genetic\w*|genes?|pregnancy|cure[sd]?|stem cells?|miRNA|chemical exposure|clinical trials?|diagnos(?:is|tic)|pharmaceuticals?)\b/i;
const dailyLife = /\b(handwriting|skills?|motor|attention|school|learning|social|communication|sensory|emotions?|emotional|faces|strengths|behaviou?r|sleep|anxiety|play|routines?|memory|friendships?|language|self[- ]regulation)\b/i;
const parser = new XMLParser({
  parseTagValue: false,
  isArray: (_, path) => path === "rss.channel.item",
});

export type Article = {
  title: string;
  link: string;
  source: Source;
  audiences: Audience[];
  category: string;
  published: number;
};

type Audience = "Children" | "Teens" | "Adults" | "Caregivers";

function audiencesFor(title: string, category: string): Audience[] {
  const groups = new Set<Audience>();
  if (/\b(children|child|kids?|babies|toddlers?|preschool|pediatric)\b/i.test(title)) groups.add("Children");
  if (/\b(teens?|teenagers?|adolescents?|high school|youth)\b/i.test(title)) groups.add("Teens");
  if (/\b(adults?|elderly|workplace|return to work)\b/i.test(title)) groups.add("Adults");
  if (groups.size === 0) {
    if (category === "Rehabilitation" || /\bstroke\b/i.test(title)) {
      groups.add("Adults");
    } else {
      groups.add("Children");
      groups.add("Teens");
      if (category !== "School skills" && !/\bschool\b/i.test(title)) groups.add("Adults");
    }
  }
  if (/\b(caregivers?|parents?|families|home|daily living|self[- ]care|play|school|support|stroke|dressing)\b/i.test(title)) {
    groups.add("Caregivers");
  }
  return [...groups];
}

export function parseFeed(xml: string, source: Source = "Science Daily"): Article[] {
  if (xml.length > 500_000 || /<!DOCTYPE/i.test(xml)) return [];
  const items = parser.parse(xml, true)?.rss?.channel?.item;
  if (!Array.isArray(items)) return [];

  const articles: Article[] = [];
  for (const { title: rawTitle, link, pubDate } of items) {
    const title = typeof rawTitle === "string"
      ? rawTitle.replace(/&#0*39;/g, "'").replace(/&#0*38;/g, "&").replaceAll("&amp;", "&")
      : "";
    if (!title || typeof link !== "string" || typeof pubDate !== "string") continue;
    if (!publishers[source].article.test(link)) continue;
    const published = Date.parse(pubDate);
    if (!Number.isFinite(published) || excluded.test(title)) continue;
    // Diagnosis alone also matches unrelated news about genetics and other conditions.
    if (/\b(autis(?:m|tic)|ADHD)\b/i.test(title) && !dailyLife.test(title)) continue;
    const topic = topics.find(({ keywords }) => keywords.test(title));
    if (!topic) continue;
    const category = topic.name;
    articles.push({ title, link, source, category, published, audiences: audiencesFor(title, category) });
  }
  return articles;
}

export function selectArticles(articles: Article[]) {
  const seen = new Set<string>();
  const counts = new Map<string, number>();
  // Keep the newest two per topic, then fill remaining spaces with a third.
  const newest = (a: Article, b: Article) => b.published - a.published;
  const selected: Article[] = [];
  const extras: Article[] = [];
  for (const article of [...articles].sort(newest)) {
    const { title, link, category } = article;
    const count = counts.get(category) ?? 0;
    const key = title.toLowerCase();
    if (count >= 3 || seen.has(link) || seen.has(key)) continue;
    counts.set(category, count + 1);
    seen.add(link);
    seen.add(key);
    if (count < 2) selected.push(article);
    else extras.push(article);
  }
  return selected.concat(extras).slice(0, 12).sort(newest);
}

async function readFeed(source: Source, path: string) {
  const response = await fetch(publishers[source].base + path, {
    signal: AbortSignal.timeout(5000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(`RSS status ${response.status}`);
  return parseFeed(await response.text(), source);
}

export default async function articles(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  const sources = Object.keys(publishers) as Source[];
  const results = await Promise.allSettled(sources.flatMap(source =>
    publishers[source].paths.map(path => readFeed(source, path)),
  ));
  const selected = selectArticles(results.flatMap(result =>
    result.status === "fulfilled" ? result.value : [],
  ));
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", selected.length
    ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
    : "public, max-age=60, s-maxage=300");
  res.end(JSON.stringify(selected));
}
