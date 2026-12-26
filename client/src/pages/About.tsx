import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, MapPin, Calendar } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main className="pt-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Me
            </h1>
            <p className="text-lg text-muted-foreground">
              Passionate about empowering individuals to live their best lives
              through meaningful activity and personalized care.
            </p>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 mb-20">
            <div className="w-full lg:w-2/5">
              <div className="sticky top-24">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <h3 className="font-heading text-xl font-bold mb-4">
                    Quick Details
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <Briefcase className="text-primary h-5 w-5" />
                      <span>Independent OT</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="text-primary h-5 w-5" />
                      <span>Mumbai & Online</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="text-primary h-5 w-5" />
                      <span>1-2 Years Experience</span>
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <GraduationCap className="text-primary h-5 w-5" />
                      <span>Bachelor of Occupational Therapy</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-3/5 space-y-8">
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                  Hello! I'm Amisha.
                </h2>
                <div className="prose prose-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
                    I am a registered Occupational Therapist with experience
                    working with children, adolescents, and adults to support
                    their participation and independence in everyday activities.
                    My work focuses on helping individuals develop the skills
                    they need for daily life, learning, play, and social
                    participation.
                  </p>
                  <p>
                    In my practice, I use individualized, evidence-based
                    approaches to address areas such as sensory processing,
                    motor development, attention, social skills, and functional
                    independence. I believe in creating meaningful and engaging
                    therapy experiences that are tailored to each individual's
                    strengths and needs. I strongly value collaboration with
                    families, caregivers, and other professionals, as this plays
                    an important role in supporting long-term progress. My goal
                    is to help individuals build confidence, develop essential
                    life skills, and participate more independently in their
                    daily environments.
                  </p>
                </div>
              </div>

              <div className="bg-secondary/10 p-8 rounded-3xl border border-secondary/20">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  My Mission
                </h3>
                <p className="text-muted-foreground italic text-lg">
                  "To empower clients and families through guided strategies,
                  practical home programs, and collaborative goal-setting,
                  ensuring therapy extends beyond the session and into everyday
                  life."
                </p>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                  Areas of Expertise
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors">
                    <h4 className="font-bold text-primary mb-2">Pediatrics</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Autism Spectrum Disorder (ASD)</li>
                      <li>
                        Attention Deficit Hyperactivity Disorder (ADHD) and
                        Executive Functioning Difficulties
                      </li>
                      <li>
                        Sensory Processing and Sensory Integration Disorders
                      </li>
                      <li>
                        Global Developmental Delay and Neurodevelopmental
                        Disorders
                      </li>
                      <li>
                        Fine Motor Development and Graphomotor (Handwriting)
                        Intervention
                      </li>
                      <li>
                        Visual–Motor Integration and Visual Perceptual Skills
                      </li>
                      <li>
                        Activities of Daily Living (ADL) Training and Functional
                        Independence
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors">
                    <h4 className="font-bold text-primary mb-2">Adults</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Neurological and Orthopedic Rehabilitation</li>
                      <li>
                        Upper Extremity Rehabilitation and Motor Coordination
                      </li>
                      <li>
                        Fine Motor Rehabilitation and Hand Function Training
                      </li>
                      <li>
                        Cognitive Rehabilitation (Attention, Memory, Executive
                        Functions)
                      </li>
                      <li>
                        Psychosocial Rehabilitation and Emotional Regulation
                      </li>
                      <li>
                        Functional Independence and Return-to-Work
                        Rehabilitation
                      </li>
                    </ul>
                  </div>
                </div>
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
