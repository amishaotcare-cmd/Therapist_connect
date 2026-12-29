import assert from "node:assert/strict";
import { test } from "node:test";
import { parseFeed, selectArticles } from "../api/articles.ts";

function feed(title: string, link = "https://www.sciencedaily.com/releases/2026/11/261124055713.htm") {
  return `<rss><channel><item>
    <title>${title}</title>
    <description>Occupational therapy and handwriting</description>
    <link>${link}</link>
    <pubDate>Tue, 24 Nov 2026 05:57:13 EST</pubDate>
  </item></channel></rss>`;
}

test("only service keywords in headlines qualify, regardless of case", () => {
  assert.equal(parseFeed(feed("FINE MOTOR skills in play"))[0].category, "Everyday skills");
  assert.equal(parseFeed(feed("ADHD and attention in school"))[0].category, "Attention & planning");
  assert.equal(parseFeed(feed("Walking and stroke recovery"))[0].category, "Rehabilitation");
  assert.equal(parseFeed(feed("Sensory overload at school"))[0].category, "Sensory & social skills");
  assert.equal(parseFeed(feed("Children&amp;#039;s handwriting"))[0].title, "Children's handwriting");
  for (const title of ["Unrelated study", "ADHD and gut problems", "Stroke recovery in mice", "ADHD medication and sleep"]) {
    assert.deepEqual(parseFeed(feed(title)), []);
  }
});

test("rejects unexpected destinations and document types", () => {
  assert.deepEqual(parseFeed(feed("Handwriting", "https://example.org/")), []);
  assert.deepEqual(parseFeed("<!DOCTYPE rss>" + feed("Handwriting")), []);
});

test("keeps the newest unique articles and limits each topic", () => {
  const [base] = parseFeed(feed("Handwriting"));
  const articles = selectArticles([
    { ...base, title: "First", link: "a", published: 1 },
    { ...base, title: "Second", link: "b", published: 2 },
    { ...base, title: "Third", link: "c", published: 3 },
    { ...base, title: "Third", link: "d", published: 4 },
    { ...base, title: "Fourth", link: "d", published: 5 },
    { ...base, title: "Fourth", link: "e", published: 6 },
    { ...base, title: "Fourth", link: "d", published: 7 },
    { ...base, title: "Motor skills", category: "Everyday skills", link: "f", published: 1 },
  ]);
  assert.deepEqual(articles.map(article => article.title), ["Fourth", "Third", "Second", "Motor skills"]);
});

test("credits each publisher, validates its links and assigns audiences from headings", () => {
  const medical = feed("Parents support young children in stroke recovery", "https://medicalxpress.com/news/2026-12-recovery.html");
  const school = feed("Handwriting &#38; school skills", "https://www.otschoolhouse.com/single-post/ots-214");
  const [article] = parseFeed(medical, "MedicalXpress.com");
  assert.equal(article.source, "MedicalXpress.com");
  assert.deepEqual(article.audiences, ["Children", "Caregivers"]);
  assert.deepEqual(parseFeed(medical, "OT Schoolhouse"), []);
  assert.deepEqual(parseFeed(school, "MedicalXpress.com"), []);
  const [episode] = parseFeed(school, "OT Schoolhouse");
  assert.equal(episode.title, "Handwriting & school skills");
  assert.ok(episode.audiences.includes("Teens"));
  assert.ok(parseFeed(feed("Support after stroke recovery"))[0].audiences.includes("Adults"));
  assert.deepEqual(parseFeed(feed("Stimulants and ADHD in school")), []);
});

test("balances topics before filling the twelve available spaces", () => {
  const [base] = parseFeed(feed("Handwriting"));
  const articles = Array.from({ length: 20 }, (_, index) => ({
    ...base, link: `url${index}`, title: `title${index}`,
    published: index, category: String(Math.floor(index / 4)),
  }));
  const selected = selectArticles(articles);
  assert.equal(selected.length, 12);
  for (let category = 0; category < 5; category++) {
    assert.ok(selected.filter(a => a.category === String(category)).length >= 2);
  }
});
