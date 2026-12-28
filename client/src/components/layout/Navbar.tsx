import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, MessageCircle } from "lucide-react";
import { whatsappBookingUrl } from "@/lib/practice";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems } from "./navigation";

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const links = navItems.map(({ name, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={location === href ? "page" : undefined}
      onClick={() => setOpen(false)}
      className="py-2 font-medium text-foreground/80 hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline underline-offset-8"
    >
      {name}
    </Link>
  ));

  const booking = (
    <Button
      asChild
      variant="secondary"
      className="rounded-full px-5 py-3 font-semibold shadow-sm hover:bg-secondary/85"
    >
      <a
        href={whatsappBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setOpen(false)}
      >
        <MessageCircle /> Book Consultation
        <span className="sr-only">on WhatsApp</span>
      </a>
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-heading text-2xl font-bold shadow-lg shadow-primary/20"
          >
            AM
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-xl font-bold text-primary leading-none">
              Amisha Meshram
            </span>
            <span className="text-xs font-medium text-muted-foreground tracking-wide">
              Occupational Therapist
            </span>
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm"
        >
          {links}
        </nav>
        <div className="hidden lg:block">{booking}</div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-primary"
            >
              <Menu />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            aria-describedby={undefined}
            className="w-80 max-w-full bg-white overflow-y-auto"
          >
            <SheetTitle className="mt-6 text-2xl text-primary">
              Amisha Meshram
            </SheetTitle>
            <nav
              aria-label="Mobile"
              className="my-6 flex flex-col gap-2 text-lg"
            >
              {links}
            </nav>
            {booking}
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
