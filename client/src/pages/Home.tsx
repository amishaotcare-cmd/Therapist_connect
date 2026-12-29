import { Link } from "wouter";
import {
  ArrowRight, Baby, GraduationCap, Languages, MapPin, MessageCircle,
  Users, Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fullName, homeVisitCity, languages, serviceGroups, whatsappBookingUrl } from "@/lib/practice";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";

const illustrations = {
  children: { Icon: Baby, color: "bg-amber-50 text-amber-800" },
  teens: { Icon: GraduationCap, color: "bg-teal-50 text-teal-800" },
  adults: { Icon: Users, color: "bg-orange-50 text-orange-900" },
};

export default function Home() {
  return (
    <main>
      <section className="bg-linear-to-br from-[#fffbf1] via-background to-[#e4f3ed]">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 py-8 sm:px-6 md:grid-cols-[1.35fr_1fr] md:gap-x-10 md:gap-y-6 md:py-16 lg:px-8 lg:py-20">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-primary sm:text-base">
              <span className="inline-flex items-center gap-2">
                <MapPin size={18} /> Home visits in {homeVisitCity}
              </span>
              <span className="inline-flex items-center gap-2">
                <Video size={19} /> Online consultations
              </span>
            </div>
            <h1 className="text-[clamp(1.75rem,8.9vw,3rem)] leading-[1.08] tracking-[-0.035em] md:text-[min(5.1vw,4.15rem)]">
              Occupational therapy <br />
              for <span className="text-primary">children, teens <br />
              and adults</span>
            </h1>
          </div>

          <Link href="/about" className="group relative flex items-center gap-3 md:col-start-2 md:row-span-2 md:row-start-1 md:mx-auto md:block md:w-10/12 md:max-w-[23rem] md:pb-6">
            <div className="absolute inset-0 -top-3 bottom-6 hidden translate-x-3 rounded-t-full rounded-b-[2rem] border-2 border-primary/35 md:block" />
            <img
              src={profileImage}
              width={762}
              height={1280}
              fetchPriority="high"
              alt=""
              className="relative aspect-square h-auto w-20 rounded-full object-cover object-top md:aspect-[4/5] md:w-full md:rounded-b-[2rem]"
            />
            <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute -left-5 top-[6%] hidden w-1/5 text-secondary md:block">
              <path d="M16 17Q31 27 46 44M52 6L59 31M5 54L32 59" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            </svg>
            <div className="flex items-center gap-2 group-hover:text-primary md:absolute md:-left-4 md:bottom-0 md:gap-4 md:rounded-2xl md:bg-white md:px-5 md:py-4 md:shadow-lg md:shadow-primary/10 lg:-left-10">
              <span>
                <span className="block font-heading text-base font-bold sm:text-lg">{fullName}, BOT</span>
                <span className="text-sm font-medium text-primary">Meet your therapist</span>
              </span>
              <ArrowRight size={20} className="text-primary" />
            </div>
          </Link>

          <div>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
              I help you or your child build skills for everyday life, from
              getting dressed and writing at school to returning to work
              after an injury.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
              <Button asChild size="lg" className="rounded-full px-3 py-4 whitespace-normal text-center hover:bg-primary/90 sm:px-5 sm:text-base">
                <a href={whatsappBookingUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Request a consultation on WhatsApp
                </a>
              </Button>
              <Link href="/services" className="inline-flex items-center gap-2 py-2 font-bold text-primary hover:underline">
                Explore services <ArrowRight size={18} />
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground sm:text-base md:mt-6">
              <Languages size={19} className="shrink-0" /> Sessions in {languages}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="mb-8 text-3xl sm:text-4xl">How I can help</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {serviceGroups.map(({ id, title, summary }) => {
              const { Icon, color } = illustrations[id];
              return (
                <Link key={id} href={`/services#${id}`} className={`group flex flex-col rounded-3xl p-6 lg:p-8 ${color}`}>
                  <Icon size={32} aria-hidden="true" />
                  <h3 className="mt-5 text-2xl text-foreground">{title}</h3>
                  <p className="mt-2 mb-6 leading-relaxed text-muted-foreground">{summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 font-semibold group-hover:underline">
                    Support for {title.toLowerCase()} <ArrowRight size={18} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-14 text-center text-white">
        <h2 className="mb-4 text-3xl sm:text-4xl">Online or at home</h2>
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          <p>
            I offer online consultations, assessments, therapy sessions, parent
            and caregiver guidance, and follow-ups.
          </p>
          <p>
            For families in {homeVisitCity}, I also offer home visits, bringing
            therapy into your everyday environment and helping you work on
            meaningful activities in the comfort of your own space.
          </p>
        </div>
        <Button asChild variant="secondary" className="mt-6 rounded-full px-6 py-3 text-base">
          <Link href="/contact">Contact me <ArrowRight /></Link>
        </Button>
      </section>
    </main>
  );
}
