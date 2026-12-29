import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { approachIntro, languages } from "@/lib/practice";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-20">
      <section className="grid items-center gap-9 md:grid-cols-[1fr_2fr] lg:gap-16">
        <img
          src={profileImage}
          alt="Amisha Meshram"
          className="mx-auto aspect-[4/5] w-52 rounded-t-full rounded-b-3xl object-cover object-top md:w-full"
        />
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <h1 className="text-4xl text-foreground lg:text-5xl">
            Hi, I’m <span className="text-primary">Amisha Meshram</span>
          </h1>
          <p>
            I’m an occupational therapist. I hold a Bachelor of Occupational
            Therapy from OT School &amp; Centre, TNMC (2023).
          </p>
          <p>
            I work with children, teens, and adults. Your goals might be to
            help your child enjoy play with friends, manage a busy school day
            more independently, or feel confident cooking again after an injury.
          </p>
          <p>
            I offer sessions in {languages}. When helpful, I work with
            families, caregivers, and teachers so the strategies we practise
            fit into daily routines.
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
