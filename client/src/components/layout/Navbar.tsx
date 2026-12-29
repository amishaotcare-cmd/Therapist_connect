import { useLayoutEffect, useRef } from "react";
import { fullName } from "@/lib/practice";
import { BookingLink } from "@/components/BookingLink";
import { MotionToggle, useReadingPosition } from "./Motion";
import { navItems } from "./navigation";

export function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="/am.svg" width="48" height="48" alt="" />
      <span>{fullName}<small>Occupational Therapist</small></span>
    </a>
  );
}

export function Navbar() {
  const active = useReadingPosition(navItems.map(item => item.href).join(","), .29);
  const nav = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const strip = nav.current;
    const current = strip?.querySelector<HTMLElement>("[aria-current]");
    if (!strip || !current) return;
    function measure() {
      if (!strip || !current) return;
      const left = current.offsetLeft;
      const width = current.offsetWidth;
      strip.style.setProperty("--mark-x", `${left}px`);
      strip.style.setProperty("--mark-width", `${width}px`);
      if (left < strip.scrollLeft || left + width > strip.scrollLeft + strip.clientWidth) {
        strip.scrollLeft = left + (width - strip.clientWidth) / 2;
      }
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    observer.observe(current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <Brand />
        <nav aria-label="Main" className="section-menu" ref={nav}>
          {navItems.map(({ name, href }, i) => (
            <a key={href} href={href} aria-current={active === i ? "location" : undefined}>
              {name}
            </a>
          ))}
          <svg className="menu-mark" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 8Q45 0 98 4M23 9Q63 4 92 6" />
          </svg>
        </nav>
        <div className="header-actions">
          <MotionToggle />
          <BookingLink />
        </div>
      </div>
      <div aria-hidden="true" className="scroll-trace" />
    </header>
  );
}
