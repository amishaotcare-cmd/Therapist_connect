import { Mail, MapPin, Video } from "lucide-react";
import { email, fullName, languages, sessionOptions } from "@/lib/practice";
import { navItems } from "./navigation";
import { Brand } from "./Navbar";
import { BookingLink } from "@/components/BookingLink";
import { InstagramLink } from "@/components/Instagram";

export function Footer() {
  return (
    <footer className="pt-16 pb-8">
      <div className="shell">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Brand />
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Occupational therapy for children, adolescents, and adults.
              Sessions available in {languages}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-primary [overflow-wrap:anywhere]"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                {sessionOptions.home}
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Video className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                {sessionOptions.online}
              </li>
              <li><InstagramLink /></li>
              <li><BookingLink compact /></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
