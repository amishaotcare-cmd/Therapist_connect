import { useLayoutEffect, useRef } from "react";
import { Instagram } from "lucide-react";
import { fullName, instagramHandle, instagramUrl } from "@/lib/practice";
import { BookingLink } from "@/components/BookingLink";
import { useReadingPosition } from "./Motion";
import { navItems } from "./navigation";

export function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="/am.svg" width="48" height="48" alt="" />
      <span>{fullName}<small>Occupational Therapist</small></span>
    </a>
  );
}

// A critically damped spring carries the underline's velocity across quick section changes.
function glide(value: number, speed: number, target: number, seconds: number) {
  const rate = 16;
  const offset = value - target;
  const delta = (speed + rate * offset) * seconds;
  const decay = Math.exp(-rate * seconds);
  return {
    value: target + (offset + delta) * decay,
    speed: (speed - rate * delta) * decay,
  };
}

export function Navbar() {
  const active = useReadingPosition(navItems.map(item => item.href).join(","), .29);
  const nav = useRef<HTMLElement>(null);
  const position = useRef({ x: 0, width: 0, vx: 0, vw: 0 });

  useLayoutEffect(() => {
    const strip = nav.current;
    const current = strip?.querySelector<HTMLElement>("[aria-current]");
    const mark = strip?.querySelector<SVGSVGElement>(".menu-mark");
    if (!strip || !current || !mark) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = performance.now();
    const measure = () => {
      const left = current.offsetLeft;
      const width = current.offsetWidth;
      if (left < strip.scrollLeft || left + width > strip.scrollLeft + strip.clientWidth) {
        strip.scrollLeft = left + (width - strip.clientWidth) / 2;
      }
      cancelAnimationFrame(frame);
      const move = (now: number) => {
        const dt = Math.max(0, now - previous) / 1000;
        previous = now;
        const p = position.current;
        const x = glide(p.x, p.vx, left, dt);
        const w = glide(p.width, p.vw, width, dt);
        const settled = Math.abs(x.value - left) + Math.abs(w.value - width) < .1 &&
          Math.abs(x.speed) + Math.abs(w.speed) < 2;
        if (reduced.matches || !p.width || settled) {
          position.current = { x: left, width, vx: 0, vw: 0 };
        } else {
          position.current = { x: x.value, width: w.value, vx: x.speed, vw: w.speed };
          frame = requestAnimationFrame(move);
        }
        mark.style.transform = `translateX(${position.current.x}px) scaleX(${position.current.width / 100})`;
      };
      move(performance.now());
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    observer.observe(current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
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
        <div className="flex items-center gap-3">
          <BookingLink />
          <a className="header-instagram" href={instagramUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`Visit @${instagramHandle} on Instagram`} title={`@${instagramHandle} on Instagram`}>
            <Instagram size={23} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="scroll-trace" />
    </header>
  );
}
