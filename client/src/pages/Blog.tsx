import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock blog data
const blogPosts = [
  {
    id: 1,
    title: "5 Signs Your Child Might Need Occupational Therapy",
    excerpt: "Understanding the early indicators of sensory processing issues or motor delays can help you seek support sooner.",
    date: "October 15, 2023",
    category: "Pediatrics",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Simple Fine Motor Activities for Home",
    excerpt: "You don't need fancy equipment. Here are everyday household items you can use to strengthen little fingers.",
    date: "November 2, 2023",
    category: "Activities",
    image: "https://images.unsplash.com/photo-1596464716127-f9a822721c19?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Managing Sensory Overload in Public Places",
    excerpt: "Strategies for parents to help their children stay regulated in busy environments like malls or parks.",
    date: "November 20, 2023",
    category: "Sensory",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Ergonomics for Remote Work",
    excerpt: "Tips for adults to set up a home workspace that prevents strain and promotes better posture.",
    date: "December 5, 2023",
    category: "Adults",
    image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main className="pt-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">Resources & Insights</h1>
            <p className="text-lg text-muted-foreground">
              Tips, strategies, and articles to support your journey towards independence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group h-full flex flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                   <img 
                     src={post.image} 
                     alt={post.title}
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                   />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30">
                      {post.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <CardTitle className="font-heading text-xl leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Button variant="link" className="p-0 h-auto text-primary font-bold hover:text-secondary">
                    Read Article &rarr;
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
