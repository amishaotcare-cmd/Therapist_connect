import { Baby, Hand, Laptop, Headphones } from "lucide-react";

// Mock blog data
const blogPosts = [
  {
    id: 1,
    title: "5 Signs Your Child Might Need Occupational Therapy",
    excerpt:
      "Understanding the early indicators of sensory processing issues or motor delays can help you seek support sooner.",
    category: "Pediatrics",
    icon: Baby,
    color: "text-amber-800 bg-amber-50",
  },
  {
    id: 2,
    title: "Simple Fine Motor Activities for Home",
    excerpt:
      "You don't need fancy equipment. Here are everyday household items you can use to strengthen little fingers.",
    category: "Activities",
    icon: Hand,
    color: "text-primary bg-primary/10",
  },
  {
    id: 3,
    title: "Managing Sensory Overload in Public Places",
    excerpt:
      "Strategies for parents to help their children stay regulated in busy environments like malls or parks.",
    category: "Sensory",
    icon: Headphones,
    color: "text-purple-700 bg-purple-50",
  },
  {
    id: 4,
    title: "Ergonomics for Remote Work",
    excerpt:
      "Tips for adults to set up a home workspace that prevents strain and promotes better posture.",
    category: "Adults",
    icon: Laptop,
    color: "text-blue-700 bg-blue-50",
  },
];

export default function Blog() {
  return (
    <main className="pt-12 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Resources & Insights
          </h1>
          <p className="text-lg text-muted-foreground">
            Article previews on everyday skills and independence.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-3xl border bg-white p-7 shadow-sm"
            >
              <div
                className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${post.color}`}
              >
                <post.icon size={18} />
                {post.category}
              </div>
              <h2 className="mb-3 text-xl">{post.title}</h2>
              <p className="text-muted-foreground">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
