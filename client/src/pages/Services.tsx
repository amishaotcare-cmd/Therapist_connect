import { Link } from "wouter";
import { ArrowRight, MapPin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeVisitCity, languages, onlineServices, serviceGroups } from "@/lib/practice";

export default function Services() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="mb-5 text-4xl md:text-5xl">Occupational therapy services</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          What would you or your child like to do more independently?
          Here are some of the goals we can work on together.
        </p>
        <nav aria-label="Services by age" className="mt-6 flex flex-wrap justify-center gap-3">
          {serviceGroups.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="rounded-full bg-primary/10 px-4 py-3 font-semibold text-primary hover:underline">
              {title}
            </a>
          ))}
        </nav>
      </header>

      {serviceGroups.map(({ id, title, goals }) => (
        <section key={id} id={id} className="mt-12 scroll-mt-28">
          <h2 className="mb-5 text-3xl text-primary">{title}</h2>
          <div className={`grid gap-5 ${goals.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {goals.map((goal) => (
              <article key={goal.title} className="rounded-3xl border bg-white p-6">
                <h3 className="mb-3 text-xl">{goal.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{goal.text}</p>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-14 rounded-3xl bg-primary/5 p-6 sm:p-10">
        <h2 className="mb-6 text-3xl">Session options</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 flex items-center gap-2 text-xl"><Video /> Online sessions</h3>
            <p className="leading-relaxed text-muted-foreground">
              {onlineServices} — all from the comfort of your home.
            </p>
          </div>
          <div>
            <h3 className="mb-2 flex items-center gap-2 text-xl"><MapPin /> Home visits in {homeVisitCity}</h3>
            <p className="leading-relaxed text-muted-foreground">
              Work on everyday activities in your own space. Together, we
              explore practical ways to make daily routines and tasks easier,
              including adaptations to your surroundings.
            </p>
          </div>
        </div>
        <p className="mt-6 font-medium">Sessions available in {languages}.</p>
        <Button asChild className="mt-6 rounded-full px-6 py-3 text-base">
          <Link href="/contact">Get in touch <ArrowRight /></Link>
        </Button>
      </section>
    </main>
  );
}
