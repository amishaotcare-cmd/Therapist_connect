import { useEffect, useLayoutEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const preference = "otcare-reduce-motion";

function reducedByChoice() {
  try {
    return localStorage.getItem(preference) === "true";
  } catch {
    return false;
  }
}

export function MotionToggle() {
  const [reduced, setReduced] = useState(reducedByChoice);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduced);
  }, [reduced]);

  function changeMotion() {
    setReduced(!reduced);
    try {
      localStorage.setItem(preference, String(!reduced));
    } catch {
      // The choice still applies to this visit if storage is blocked.
    }
  }

  const label = reduced ? "Enable motion" : "Reduce motion";
  return (
    <button type="button" className="motion-switch" onClick={changeMotion} aria-label={label} title={label}>
      {reduced ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
      <span>{label}</span>
    </button>
  );
}

// Add the animation only on entry. Content stays readable if observation isn't available.
export function usePageMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "24px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// Read positions together once per frame, including after fonts or articles resize the page.
export function useReadingPosition(selector: string, fraction: number) {
  const [index, setIndex] = useState(0);
  useLayoutEffect(() => {
    const sections = Array.from(document.querySelectorAll(selector));
    const masthead = document.querySelector(".masthead");
    let frame = 0;
    function update() {
      frame = 0;
      const top = masthead?.clientHeight ?? 0;
      const line = top + (window.innerHeight - top) * fraction;
      let current = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setIndex(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [selector, fraction]);
  return index;
}
