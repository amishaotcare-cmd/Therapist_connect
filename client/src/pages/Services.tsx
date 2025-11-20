import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const services = [
  {
    title: "ADL Training",
    description: "Training in Activities of Daily Living such as feeding, dressing, toileting, and grooming to promote independence.",
    category: "All Ages"
  },
  {
    title: "Sensory Processing",
    description: "Strategies to help manage sensory input (touch, sound, movement) for better regulation and focus.",
    category: "Pediatrics"
  },
  {
    title: "Motor Skill Development",
    description: "Activities to improve fine motor skills (writing, buttoning) and gross motor skills (balance, coordination).",
    category: "Pediatrics & Adults"
  },
  {
    title: "Cognitive Enhancement",
    description: "Exercises to improve memory, attention, problem-solving, and executive functioning skills.",
    category: "Adults & Pediatrics"
  },
  {
    title: "Handwriting & Visual-Motor",
    description: "Specialized programs to improve handwriting legibility, speed, and visual-motor integration.",
    category: "Pediatrics"
  },
  {
    title: "Emotional Regulation",
    description: "Techniques and routines to help manage emotions, reduce anxiety, and improve behavioral responses.",
    category: "All Ages"
  },
  {
    title: "Parent/Caregiver Training",
    description: "Empowering families with tools and home programs to support their loved one's progress.",
    category: "Family Support"
  },
  {
    title: "Home Program Planning",
    description: "Customized activity plans to be practiced at home for faster recovery and skill acquisition.",
    category: "All Ages"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main className="pt-12 pb-24">
        {/* Hero */}
        <div className="bg-primary/5 pb-20 pt-10 mb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">My Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive occupational therapy interventions designed to help you or your child thrive. 
              Available online across India and via home visits in Mumbai.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Service Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 -mt-32 relative z-10">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-border/50 group">
                <div className="text-xs font-bold text-primary uppercase tracking-wider mb-3">{service.category}</div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Modes of Delivery */}
          <div className="max-w-4xl mx-auto mb-20">
            <h2 className="font-heading text-3xl font-bold text-center mb-12">How I Deliver Care</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                <h3 className="font-heading text-2xl font-bold text-blue-800 mb-4">Online Consultations</h3>
                <p className="text-blue-700/80 mb-6">
                  Accessible pan-India. Perfect for assessment, parent coaching, and home program monitoring.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-blue-800">
                    <Check size={18} /> Flexible scheduling
                  </li>
                  <li className="flex items-center gap-2 text-blue-800">
                    <Check size={18} /> Comfort of your own home
                  </li>
                  <li className="flex items-center gap-2 text-blue-800">
                    <Check size={18} /> Effective parent training
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
                <h3 className="font-heading text-2xl font-bold text-green-800 mb-4">Home Visits</h3>
                <p className="text-green-700/80 mb-6">
                  Available in Andheri, Juhu, Goregaon, Malad. Hands-on therapy in the client's natural environment.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-green-800">
                    <Check size={18} /> Real-world skill practice
                  </li>
                  <li className="flex items-center gap-2 text-green-800">
                    <Check size={18} /> Direct hands-on facilitation
                  </li>
                  <li className="flex items-center gap-2 text-green-800">
                    <Check size={18} /> Environmental adaptation tips
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-secondary/10 rounded-3xl p-12 text-center">
            <h2 className="font-heading text-3xl font-bold mb-6">Not sure what you need?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact me for a brief discussion about your concerns. I can help guide you towards the right type of support.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
              Get in Touch
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
