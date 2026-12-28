import { Link } from "wouter";
import { ArrowRight, Puzzle, Smile, Target, Users } from "lucide-react";
import { approachIntro } from "@/lib/practice";
import { Button } from "@/components/ui/button";

const principles = [
  {
    title: "Goal-Directed Intervention",
    description:
      "Therapy begins by identifying meaningful and functional goals that are important for the individual and their family. Interventions are then structured to support the development of skills needed for everyday participation, with activities gradually building on existing abilities.",
    icon: Target,
    color: "bg-orange-50 text-orange-700",
  },
  {
    title: "Child-Centered and Play-Based (for Children)",
    description:
      "For children, play is a natural and important medium for learning. Therapy sessions incorporate play-based and activity-based interventions to support the development of motor skills, sensory processing, attention, and social participation in a developmentally appropriate and engaging manner.",
    icon: Smile,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Evidence-Informed and Functional",
    description:
      "Intervention strategies are guided by established occupational therapy approaches and focus on skills that are relevant to daily life. The emphasis is on supporting participation in everyday routines such as self-care, school-related tasks, play, and social interaction.",
    icon: Puzzle,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "Collaborative and Family-Centered",
    description:
      "Collaboration with families and caregivers is an essential part of the therapy process. Parent guidance and practical strategies are incorporated to help carry over therapeutic activities and support participation in everyday environments.",
    icon: Users,
    color: "bg-purple-50 text-purple-700",
  },
];

export default function Approach() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h1 className="mb-6 text-4xl md:text-5xl">My Approach</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {approachIntro}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {principles.map(({ title, description, icon: Icon, color }) => (
          <section key={title} className={`rounded-3xl p-6 sm:p-9 ${color}`}>
            <div className="mb-5 inline-flex rounded-full bg-white p-3 shadow-sm">
              <Icon size={32} />
            </div>
            <h2 className="mb-3 text-2xl text-foreground">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">
              {description}
            </p>
          </section>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button asChild size="lg" className="rounded-full">
          <Link href="/services">
            Explore Services <ArrowRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
