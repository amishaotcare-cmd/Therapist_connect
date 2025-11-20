import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Puzzle, Target, Smile } from "lucide-react";

export default function Approach() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main className="pt-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">My Approach</h1>
            <p className="text-lg text-muted-foreground">
              Therapy is most effective when it's engaging, meaningful, and applicable to real life.
            </p>
          </div>

          <div className="grid gap-12 max-w-5xl mx-auto">
            {/* Section 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 bg-orange-50 p-10 rounded-3xl flex flex-col items-center text-center">
                <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                  <Target className="h-10 w-10 text-orange-500" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">Goal-Oriented</h3>
                <p className="text-muted-foreground">
                  We start by identifying what matters most to you. Whether it's tying shoelaces or returning to work, every session has a clear purpose directed towards your specific goals.
                </p>
              </div>
              <div className="w-full md:w-1/2">
                <h4 className="font-bold text-xl mb-4 text-primary">Why it works</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Setting clear, achievable goals provides motivation and a roadmap for therapy. We break down big goals into smaller, manageable steps, celebrating every victory along the way. This builds confidence and ensures progress is visible.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div className="w-full md:w-1/2 bg-blue-50 p-10 rounded-3xl flex flex-col items-center text-center">
                 <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                  <Smile className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">Play-Based (for Kids)</h3>
                <p className="text-muted-foreground">
                  For children, play is their primary occupation. I use games, toys, and playful activities that are secretly working on hard skills like balance, coordination, and focus.
                </p>
              </div>
              <div className="w-full md:w-1/2">
                <h4 className="font-bold text-xl mb-4 text-primary">The Power of Play</h4>
                <p className="text-muted-foreground leading-relaxed">
                  When a child is having fun, they are more engaged and willing to try difficult tasks. Play-based therapy reduces anxiety and creates a positive association with learning, leading to better neural integration and skill retention.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 bg-green-50 p-10 rounded-3xl flex flex-col items-center text-center">
                 <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                  <Puzzle className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">Functional & Practical</h3>
                <p className="text-muted-foreground">
                  Therapy shouldn't stay in the clinic. I focus on skills that transfer directly to daily life, using everyday objects and environments whenever possible.
                </p>
              </div>
              <div className="w-full md:w-1/2">
                <h4 className="font-bold text-xl mb-4 text-primary">Real Life Impact</h4>
                <p className="text-muted-foreground leading-relaxed">
                  We simulate real-world challenges to ensure you are prepared for them. From navigating a kitchen to managing schoolwork organization, the focus is always on independence in the environments you actually live in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
