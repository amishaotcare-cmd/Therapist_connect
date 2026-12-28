import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { biography } from "@/lib/practice";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";

const expertise = {
  Pediatrics: [
    "Autism Spectrum Disorder (ASD)",
    "Attention Deficit Hyperactivity Disorder (ADHD) and Executive Functioning Difficulties",
    "Sensory Processing and Sensory Integration Disorders",
    "Global Developmental Delay and Neurodevelopmental Disorders",
    "Fine Motor Development and Graphomotor (Handwriting) Intervention",
    "Visual–Motor Integration and Visual Perceptual Skills",
    "Activities of Daily Living (ADL) Training and Functional Independence",
  ],
  Adults: [
    "Neurological and Orthopedic Rehabilitation",
    "Upper Extremity Rehabilitation and Motor Coordination",
    "Fine Motor Rehabilitation and Hand Function Training",
    "Cognitive Rehabilitation (Attention, Memory, Executive Functions)",
    "Psychosocial Rehabilitation and Emotional Regulation",
    "Functional Independence and Return-to-Work Rehabilitation",
  ],
};

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="mb-10 text-center text-4xl md:text-5xl">About Me</h1>
      <section className="grid items-center gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <figure className="text-center">
          <img
            src={profileImage}
            alt="Amisha Meshram"
            className="mx-auto aspect-square w-56 rounded-full border-4 border-white object-cover object-top shadow-lg lg:w-80"
          />
          <figcaption className="mt-5 text-muted-foreground">
            Bachelor of Occupational Therapy
          </figcaption>
        </figure>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <h2 className="text-3xl text-primary">Hi, I’m Amisha Meshram</h2>
          {biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link
            href="/approach"
            className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
          >
            My Approach <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      <section className="mt-16">
        <h2 className="mb-8 text-center text-3xl md:text-4xl">
          Areas of Expertise
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(expertise).map(([group, areas]) => (
            <article
              key={group}
              className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="mb-5 text-2xl text-primary">{group}</h3>
              <ul className="space-y-4 text-muted-foreground">
                {areas.map((area) => (
                  <li key={area} className="flex gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-primary"
                    />
                    {area}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
