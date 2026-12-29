import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { navItems } from "@/components/layout/navigation";
import { fullName } from "@/lib/practice";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Approach from "@/pages/Approach";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";

export default function App() {
  const [path] = useLocation();

  useEffect(() => {
    const title =
      navItems.find((item) => item.href === path)?.name ?? "Page Not Found";
    document.title =
      path === "/"
        ? `${fullName} | Occupational Therapy in Nagpur & Online`
        : `${title} | ${fullName}`;
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [path]);

  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/approach" component={Approach} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}
