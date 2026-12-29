import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { approachIntro, fullName, languages } from "@/lib/practice";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <section className="grid items-center gap-9 md:grid-cols-[1fr_2fr] lg:gap-16">
        <img
          src={profileImage}
          alt={fullName}
          className="mx-auto aspect-[4/5] w-52 rounded-t-full rounded-b-3xl object-cover object-top md:w-full"
        />
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <h1 className="text-4xl text-foreground lg:text-5xl">
            Hi, I’m <span className="text-primary">{fullName}</span>
          </h1>
          <p>
            I’m an occupational therapist with a Bachelor of Occupational
            Therapy from OT School &amp; Centre, TNMC.
          </p>
          <p>
            I work with children, teenagers, and adults to make everyday
            activities more manageable, meaningful, and enjoyable. This could
            mean helping a child build confidence in play and social
            interactions, supporting a teenager through the demands of a school
            day, or helping an adult regain independence in cooking and other
            daily activities after an injury.
          </p>
          <p>
            Sessions are available in {languages}. Where helpful, I also work
            alongside families, caregivers, and teachers to make sure the
            strategies we explore can become part of everyday life.
          </p>
        </div>
      </section>
      <section className="mt-12 rounded-3xl bg-primary/5 p-6 sm:p-10">
        <h2 className="mb-4 text-3xl">How we work together</h2>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{approachIntro}</p>
        <Link href="/approach" className="mt-5 inline-flex items-center gap-2 font-bold text-primary hover:underline">
          More about my approach <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
