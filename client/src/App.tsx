import { useLayoutEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { navItems } from "@/components/layout/navigation";
import { usePageMotion } from "@/components/layout/Motion";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

export default function App() {
  const path = location.pathname.replace(/\/+$/, "");
  const legacy = navItems.find(item => item.href === `#${path.slice(1)}`);
  usePageMotion();

  useLayoutEffect(() => {
    // Keep saved links such as /services#teens pointing at the original content.
    if (legacy) {
      const hash = document.getElementById(location.hash.slice(1)) ? location.hash : legacy.href;
      history.replaceState(history.state, "", `/${location.search}${hash}`);
    }
    const target = document.getElementById(location.hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ behavior: "instant" });
  }, [legacy]);

  if (path && !legacy) return <NotFound />;
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Navbar />
      <Home />
      <Footer />
    </>
  );
}
