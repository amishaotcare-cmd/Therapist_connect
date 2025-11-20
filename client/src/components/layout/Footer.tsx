import { Link } from "wouter";
import { Mail, MapPin, Phone, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary/5 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <span className="font-heading font-bold">AM</span>
              </div>
              <span className="font-heading text-xl font-bold text-primary">
                Amisha Meshram
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Dedicated Occupational Therapist helping children and adults achieve independence and improve their quality of life through personalized, evidence-based care.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="bg-white p-2 rounded-full text-primary hover:text-secondary transition-colors shadow-sm">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white p-2 rounded-full text-primary hover:text-secondary transition-colors shadow-sm">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Me", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Approach", href: "/approach" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <a href="mailto:amisha.otcare@gmail.com" className="hover:text-primary">amisha.otcare@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>
                  Home Visits: Mumbai (Andheri, Juhu, Goregaon, Malad)<br/>
                  Online: Pan-India
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span>Available Mon-Sat: 7:30 PM - 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Amisha Meshram. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
