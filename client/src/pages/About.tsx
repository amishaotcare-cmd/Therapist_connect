import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, MapPin, Calendar } from "lucide-react";
import profileImage from '@assets/generated_images/professional_headshot_of_a_friendly_female_occupational_therapist.png';

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main className="pt-12 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">About Me</h1>
            <p className="text-lg text-muted-foreground">
              Passionate about empowering individuals to live their best lives through meaningful activity and personalized care.
            </p>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 mb-20">
            <div className="w-full lg:w-2/5">
              <div className="sticky top-24">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl mb-8">
                  <img 
                    src={profileImage} 
                    alt="Amisha Meshram" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <h3 className="font-heading text-xl font-bold mb-4">Quick Details</h3>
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
                <h2 className="font-heading text-3xl font-bold text-primary mb-4">Hello! I'm Amisha.</h2>
                <div className="prose prose-lg text-muted-foreground leading-relaxed space-y-4">
                  <p>
                    I am a registered Occupational Therapist with a deep commitment to helping people navigate the challenges of daily life. My practice is built on the belief that everyone deserves the opportunity to participate fully in the activities that matter to them—whether that's a child playing with friends, a student succeeding in school, or an adult returning to work after an injury.
                  </p>
                  <p>
                    With experience working with diverse age groups, I have developed a keen understanding of how to tailor interventions to each individual's unique needs. My approach is rooted in empathy, patience, and evidence-based practice.
                  </p>
                </div>
              </div>

              <div className="bg-secondary/10 p-8 rounded-3xl border border-secondary/20">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">My Mission</h3>
                <p className="text-muted-foreground italic text-lg">
                  "To empower clients and families through guided strategies, practical home programs, and collaborative goal-setting, ensuring therapy extends beyond the session and into everyday life."
                </p>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Areas of Expertise</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors">
                    <h4 className="font-bold text-primary mb-2">Pediatrics</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Autism Spectrum Disorder</li>
                      <li>ADHD & Attention Challenges</li>
                      <li>Sensory Processing Difficulties</li>
                      <li>Fine & Gross Motor Delays</li>
                      <li>Handwriting & School Skills</li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:border-primary/50 transition-colors">
                    <h4 className="font-bold text-primary mb-2">Adults</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Post-injury Rehabilitation</li>
                      <li>Upper Limb Coordination</li>
                      <li>Fine Motor Re-education</li>
                      <li>Emotional Regulation</li>
                      <li>Return-to-work Training</li>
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
