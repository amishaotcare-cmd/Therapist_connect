import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Baby,
  Brain,
  Hand,
  Heart,
  Star,
  Users,
  MessageCircle,
} from "lucide-react";
import heroImage from "@assets/generated_images/hero_image_of_a_bright,_welcoming_therapy_space_with_colorful_sensory_toys.png";
import pediatricImage from "@assets/generated_images/child_playing_with_building_blocks_focusing_on_fine_motor_skills.png";
import adultImage from "@assets/generated_images/adult_performing_hand_therapy_exercises.png";
import profileImage from "@assets/4f546064-6edb-473d-bc4f-85645fe37baa_1768235206610.jpg";
import { Link } from "wouter";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-2xl"
              >
                <motion.div
                  variants={item}
                  className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary-foreground mb-6"
                >
                  <span className="flex h-2 w-2 rounded-full bg-secondary mr-2"></span>
                  Online Consultations & Home Visits
                </motion.div>
                <motion.h1
                  variants={item}
                  className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight mb-6"
                >
                  Empowering Growth, <br />
                  <span className="text-primary">Enhancing Life.</span>
                </motion.h1>
                <motion.p
                  variants={item}
                  className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed"
                >
                  Expert Occupational Therapy services for children and adults.
                  Helping you achieve independence in daily activities through
                  personalized, goal-oriented care.
                </motion.p>
                <motion.div
                  variants={item}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/25 h-auto"
                  >
                    Book a Consultation
                  </Button>
                  <Link href="/services">
                    <a className="inline-flex items-center justify-center rounded-full border-2 border-primary/10 bg-white px-8 py-4 text-lg font-medium text-foreground hover:bg-primary/5 hover:text-primary transition-colors">
                      Explore Services
                    </a>
                  </Link>
                </motion.div>

                <motion.div
                  variants={item}
                  className="mt-12 grid grid-cols-3 gap-6 border-t border-primary/10 pt-8"
                >
                  <div>
                    <h4 className="font-heading font-bold text-2xl text-primary">
                      2+
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Years Experience
                    </p>
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-2xl text-primary">
                      Online
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Worldwide Support
                    </p>
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-2xl text-primary">
                      Home
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Visits in Mumbai
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative hidden lg:block"
              >
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse delay-700"></div>
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border-8 border-white rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={heroImage}
                    alt="Occupational Therapy Session"
                    className="w-full h-auto object-cover"
                  />

                  {/* Floating Card */}
                  <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-xs border border-white/50">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full text-green-600">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">
                          Certified Therapist
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Amisha Meshram, BOT
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Teaser */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                  <div className="absolute inset-0 bg-primary rounded-full opacity-10 translate-x-4 translate-y-4"></div>
                  <img
                    src={profileImage}
                    alt="Amisha Meshram"
                    className="w-full h-full object-cover object-top rounded-full border-4 border-white shadow-xl"
                  />
                </div>
              </div>
              <div className="w-full md:w-2/3">
                <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-2 block">
                  Meet Your Therapist
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Hi, I'm <span className="text-primary">Amisha Meshram</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  I am a registered Occupational Therapist with experience
                  working with children, adolescents, and adults to support
                  their participation and independence in everyday activities.
                  My work focuses on helping individuals develop the skills they
                  need for daily life, learning, play, and social participation.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  In my practice, I use individualized, evidence-based
                  approaches to address areas such as sensory processing, motor
                  development, attention, social skills, and functional
                  independence. I believe in creating meaningful and engaging
                  therapy experiences that are tailored to each individual’s
                  strengths and needs.
                </p>
                <Link href="/about">
                  <a className="text-primary font-bold hover:text-secondary transition-colors inline-flex items-center">
                    Read More About Me <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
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
              <p className="text-lg text-muted-foreground">
                Tailored occupational therapy solutions designed to meet unique
                needs across the lifespan.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Pediatric */}
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={pediatricImage}
                    alt="Pediatric Therapy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                  <Link href="/services">
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                    >
                      Learn More
                    </Button>
                  </Link>
                </div>
              </motion.div>

              {/* Adult */}
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={adultImage}
                    alt="Adult Rehabilitation"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                  <Link href="/services">
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                    >
                      Learn More
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose Me / Approach */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100">
                <Heart className="h-10 w-10 text-orange-400 mb-4" />
                <h3 className="font-heading text-xl font-bold mb-3">
                  Client-Centered
                </h3>
                <p className="text-muted-foreground">
                  Every session is tailored to your specific goals, interests,
                  and needs, ensuring therapy is meaningful and effective.
                </p>
              </div>
              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                <Brain className="h-10 w-10 text-blue-400 mb-4" />
                <h3 className="font-heading text-xl font-bold mb-3">
                  Evidence-Based
                </h3>
                <p className="text-muted-foreground">
                  Strategies and interventions are backed by scientific research
                  and clinical experience to ensure best outcomes.
                </p>
              </div>
              <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
                <Hand className="h-10 w-10 text-green-400 mb-4" />
                <h3 className="font-heading text-xl font-bold mb-3">
                  Holistic Approach
                </h3>
                <p className="text-muted-foreground">
                  We look at the whole person—physical, emotional, and cognitive
                  aspects—to support overall well-being.
                </p>
              </div>
            </div>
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
              <p className="text-primary-foreground/80 text-lg">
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
              ].map((testimonial, i) => (
                <div
                  key={i}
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
                      <p className="text-xs text-white/60">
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
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-10 py-8 rounded-full shadow-xl shadow-secondary/20 h-auto transition-transform hover:scale-105"
            >
              <MessageCircle className="mr-2 h-6 w-6" />
              Chat on WhatsApp
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
