import { Link, useLocation } from "wouter";
import { Menu, X, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Approach", href: "/approach" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
              <span className="font-heading text-2xl font-bold">AM</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold text-primary leading-none">
                Amisha Meshram
              </span>
              <span className="text-xs font-medium text-muted-foreground tracking-wide">
                Occupational Therapist
              </span>
            </div>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-1",
                  location === item.href
                    ? "text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:rounded-full"
                    : "text-foreground/80"
                )}
              >
                {item.name}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-6 shadow-lg shadow-secondary/20"
            onClick={() => window.open("https://wa.me/910000000000?text=Hi%20Amisha,%20I'm%20interested%20in%20a%20consultation", "_blank")}
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Book Consultation
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-primary">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-none">
            <div className="flex flex-col gap-8 mt-8">
               <div className="flex flex-col gap-1">
                <span className="font-heading text-2xl font-bold text-primary">
                  Amisha Meshram
                </span>
                <span className="text-sm text-muted-foreground">
                  Empowering Independence
                </span>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary p-2 rounded-lg hover:bg-primary/5",
                        location === item.href
                          ? "text-primary font-bold bg-primary/10"
                          : "text-foreground/80"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {item.name}
                    </a>
                  </Link>
                ))}
              </nav>
              <Button 
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full py-6 text-lg"
                onClick={() => window.open("https://wa.me/910000000000", "_blank")}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
