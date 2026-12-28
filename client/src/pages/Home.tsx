import {
  approachIntro,
  biography,
  homeVisitCity,
  servicesIntro,
  whatsappBookingUrl,
} from "@/lib/practice";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Baby, Star, Users } from "lucide-react";
import heroImage from "@assets/generated_images/therapy-room.webp";
import pediatricImage from "@assets/generated_images/pediatric-therapy.webp";
import adultImage from "@assets/generated_images/hand-therapy.webp";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";
import { Link } from "wouter";

export default function Home() {
  return (
    <main className="selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-10 md:py-20 lg:py-24 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary-foreground mb-6">
                <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
                Online Consultations & Home Visits
              </div>
              <h1 className="text-[min(9vw,2.5rem)] leading-tight sm:text-5xl md:text-6xl lg:text-[2.875rem] xl:text-6xl tracking-tight mb-6">
                Empowering Growth, <br />
                <span className="text-primary">Enhancing Life.</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                Occupational therapy for children, adolescents, and adults. I
                help people build the skills they need for daily life, learning,
                play, and work.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="hover:bg-primary/90 text-lg px-6 py-4 rounded-full shadow-lg shadow-primary/25"
                >
                  <a
                    href={whatsappBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a Consultation
                    <span className="sr-only">on WhatsApp</span>
                  </a>
                </Button>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border-2 border-primary/10 bg-white px-6 py-4 text-lg font-medium text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-primary/10 pt-6">
                <div>
                  <p className="font-heading font-bold text-2xl text-primary">
                    Online
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Worldwide Support
                  </p>
                </div>
                <div>
                  <p className="font-heading font-bold text-2xl text-primary">
                    Home Visits
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {homeVisitCity}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border-8 border-white rotate-1 motion-safe:hover:rotate-0 transition-transform duration-500">
                <img
                  src={heroImage}
                  alt="Therapy room with sensory toys and play equipment"
                  width={1408}
                  height={768}
                  fetchPriority="high"
                  className="w-full h-auto object-cover"
                />

                {/* Floating Card */}
                <div className="absolute bottom-3 left-3 sm:bottom-8 sm:left-8 bg-white/95 p-2 sm:p-4 rounded-2xl shadow-lg border border-white/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">
                        Registered Therapist
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Amisha Meshram, BOT
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative aspect-square w-64 sm:w-80">
                <div className="absolute inset-0 bg-primary rounded-full opacity-10 translate-x-4 translate-y-4"></div>
                <img
                  src={profileImage}
                  loading="lazy"
                  alt="Amisha Meshram"
                  className="w-full h-full object-cover object-top rounded-full border-4 border-white shadow-xl"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <span className="text-amber-800 font-bold tracking-wider text-sm uppercase mb-2 block">
                Meet Your Therapist
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Hi, I'm <span className="text-primary">Amisha Meshram</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {biography[0]}
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {biography[1]}
              </p>
              <Link
                href="/about"
                className="text-primary font-bold hover:underline inline-flex items-center"
              >
                Read More About Me <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Care for All Ages
            </h2>
            <p className="text-lg text-muted-foreground">{servicesIntro}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Pediatric */}
            <article className="group overflow-hidden rounded-3xl bg-white shadow-lg motion-safe:hover:-translate-y-2 transition-transform duration-300">
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={pediatricImage}
                  loading="lazy"
                  alt="Pediatric Therapy"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                  <Baby size={24} />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Pediatric Care
                </h3>
                <p className="text-muted-foreground mb-6">
                  Supporting children with Autism, ADHD, sensory processing
                  issues, and developmental delays through play-based therapy.
                </p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Sensory Processing & Regulation
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Fine & Gross Motor Skills
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Handwriting Development
                  </li>
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <Link href="/services">Explore Pediatric Services</Link>
                </Button>
              </div>
            </article>

            {/* Adult */}
            <article className="group overflow-hidden rounded-3xl bg-white shadow-lg motion-safe:hover:-translate-y-2 transition-transform duration-300">
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={adultImage}
                  loading="lazy"
                  alt="Adult Rehabilitation"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <Users size={24} />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Adult Rehabilitation
                </h3>
                <p className="text-muted-foreground mb-6">
                  Helping adults regain independence after injury, improve
                  coordination, and manage daily living skills effectively.
                </p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Post-injury Rehabilitation
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Upper Limb Coordination
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary mr-2"></span>
                    Return-to-work Skills
                  </li>
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <Link href="/services">Explore Adult Services</Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="mb-4 text-3xl md:text-4xl">My Approach</h2>
          <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
            {approachIntro}
          </p>
          <Link
            href="/approach"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
          >
            How I plan therapy <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Testimonials (Placeholder) */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full mix-blend-overlay blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full mix-blend-overlay blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Stories of Progress
            </h2>
            <p className="text-primary-foreground text-lg">
              Hear from families who have journeyed with us.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "First Meeting",
                quote:
                  "We met Amisha for the first time for our child's review, and it turned into such a comforting conversation. She listened so patiently to everything I shared and explained things with so much clarity. I honestly walked out feeling lighter, it felt like I needed that session just as much. So grateful for her warmth",
                author: "Parent",
                serviceType: "Home Visit",
              },
              {
                title: "Saying 'Ami'",
                quote:
                  "When we started with Amisha, our daughter was completely non-verbal. Over the past year, we've seen the most beautiful progress and such a genuine bond between them. The day she said 'Ami' and said her name was such an emotional moment. We could see how much it meant to Amisha. That connection says everything. We're so happy with how far she's come.",
                author: "Parent",
                serviceType: "Home Visit",
              },
              {
                title: "Zones & PEERS",
                quote:
                  "Since Amisha started working on Zones and PEERS, we've seen such a positive change. Earlier, conversations and friendships felt almost impossible. Now our child is starting conversations and slowly making friends. It's something we once worried about so much. We're truly happy with the progress.",
                author: "Parent",
                serviceType: "Online Consultation",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.title}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4 text-secondary">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="font-heading text-lg font-bold text-white mb-3">
                  {testimonial.title}
                </p>
                <p className="text-white/90 mb-6 italic text-sm leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-secondary text-sm">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-white">
                      {testimonial.serviceType}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Ready to start the journey?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Book a consultation today to discuss how we can work together to
            achieve your goals.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="text-lg px-6 py-4 rounded-full shadow-xl shadow-secondary/20 motion-safe:hover:scale-105"
          >
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Consultation <ArrowRight />
              <span className="sr-only">on WhatsApp</span>
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
