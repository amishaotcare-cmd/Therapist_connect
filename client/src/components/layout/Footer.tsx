import { Link } from "wouter";
import { Mail, MapPin } from "lucide-react";
import { email } from "@/lib/practice";
import { navItems } from "./navigation";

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
              Registered Occupational Therapist supporting children,
              adolescents, and adults in their everyday activities.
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
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                    {link.name}
                  </Link>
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
                <span>
                  Home Visits: Mumbai (Andheri, Juhu, Goregaon, Malad)
                  <br />
                  Online: Worldwide
                </span>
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
