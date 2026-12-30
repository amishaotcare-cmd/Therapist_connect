import { ArrowDown, ArrowRight, ArrowUp, Languages, MapPin, Video } from "lucide-react";
import { BookingLink } from "@/components/BookingLink";
import { InstagramFeed } from "@/components/Instagram";
import { PaperPlane, SessionScene } from "@/components/HomeJourney";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { fullName, homeVisitCity, languages, serviceGroups } from "@/lib/practice";
import { Portrait } from "@/components/Portrait";
import { Profile } from "./About";
import { Services } from "./Services";
import { TherapyApproach } from "./Approach";
import { ReadingList } from "./Blog";
import { ContactDetails } from "./Contact";
import { useRef, type PointerEvent } from "react";

const [children, teens, adults] = serviceGroups;
const objects = [
  { art: "plant", label: "Daily routines", group: adults, goal: adults.goals[2] },
  { art: "headphones", label: "Sensory support", group: children, goal: children.goals[1] },
  { art: "rainbow", label: "Hand skills", group: children, goal: children.goals[0] },
  { art: "journal", label: "Planning", group: teens, goal: teens.goals[0] },
];

function motionAllowed() {
  return window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
}

function moveScene(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || !motionAllowed()) return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty("--dx", `${((event.clientX - box.left) / box.width - .5) * 22}px`);
  el.style.setProperty("--dy", `${((event.clientY - box.top) / box.height - .5) * 18}px`);
}

function ActivityObjects() {
  const destination = useRef<HTMLElement | null>(null);
  return (
    <div className="activity-objects" role="group" aria-label="Explore everyday skills">
      {objects.map(({ art, group, goal, label }) => (
        <Dialog key={art}>
          <div className={`object-slot ${art}`}>
            <DialogTrigger asChild>
              <button type="button" aria-label={`Explore ${label.toLowerCase()}: ${goal.title}`}>
                <img width="260" height="260" src={`/art/${art}.svg`} alt="" />
                <span className="object-tip">{label} <ArrowRight size={15} /></span>
              </button>
            </DialogTrigger>
          </div>
          <DialogContent
            className="activity-dialog w-[min(92vw,28rem)] rounded-3xl text-center sm:rounded-3xl"
            onCloseAutoFocus={event => {
              if (destination.current) {
                event.preventDefault();
                destination.current.focus({ preventScroll: true });
                destination.current = null;
              }
            }}
          >
            <img className="mx-auto h-32" src={`/art/${art}.svg`} alt="" />
            <span className="eyebrow">{group.title}</span>
            <DialogTitle className="text-3xl font-medium leading-tight">{goal.title}</DialogTitle>
            <DialogDescription className="text-base leading-relaxed">{goal.text}</DialogDescription>
            <DialogClose asChild>
              <a className="inline-action mx-auto" href={`#${group.id}`}
                onClick={() => { destination.current = document.getElementById(group.id); }}>
                Support for {group.title.toLowerCase()} <ArrowRight size={18}/>
              </a>
            </DialogClose>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

function Flourishes() {
  return (
    <div className="flourishes" aria-hidden="true">
      <svg className="thread left-thread" viewBox="0 0 210 162">
        <path d="M-20 150Q56 146 87 99C147 3 6 58 71 93Q135 129 182 13" />
      </svg>
      <svg className="thread right-thread" viewBox="0 0 190 160">
        <path d="M9 148C58 144 116 79 83 52 40 17 36 121 120 90Q172 71 200 7" />
      </svg>
      <svg className="heart" viewBox="0 0 68 64">
        <path d="M37 55C18 45 0 27 9 17 16 8 29 15 34 26 35 10 45 2 55 9 67 17 56 39 37 55Z" />
      </svg>
      <svg className="glints" viewBox="0 0 84 84" fill="#e4a135">
        <path d="M35 2Q37 35 65 36 39 39 35 71 32 40 6 36 32 33 35 2M69 47Q71 62 83 64 71 66 69 81 67 66 55 64 67 62 69 47"/>
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main className="home" id="home" tabIndex={-1}>
      <section
        className="hero"
        onPointerMove={moveScene}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty("--dx");
          currentTarget.style.removeProperty("--dy");
        }}
      >
        <div className="scene">
          <Flourishes />
          <div className="intro">
            <a className="greeting" href="#about">
              <Portrait small />
              <span>Hi, I’m {fullName}!</span>
              <svg viewBox="0 0 56 37" aria-hidden="true"><path d="M52 6Q43 38 4 20m13-8L3 20l10 14"/></svg>
            </a>
            <h1>Occupational therapy<br />for <em>everyday life.<svg aria-hidden="true" viewBox="0 0 410 26" preserveAspectRatio="none">
              <path pathLength="1" d="M5 21C116 3 295 2 402 13M65 24Q180 8 335 18"/>
            </svg></em></h1>
            <p>I help children, adolescents, and adults build skills and confidence for the activities that matter to them.</p>
            <div className="actions">
              <BookingLink />
              <a href="#services" className="pill secondary">Explore services <ArrowDown size={18}/></a>
            </div>
          </div>
          <ActivityObjects />
          <ul className="session-facts">
            <li><MapPin /> Home visits in {homeVisitCity}</li>
            <li><Video /> Online sessions</li>
            <li><Languages /> {languages}</li>
          </ul>
        </div>
      </section>

      <section className="profile-section" id="about" tabIndex={-1}>
        <svg className="shore" aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0 12C339 99 570 17 824 33S1200 76 1440 0V80H0Z"/>
        </svg>
        <div className="shell section-space flow-inner">
          <Profile />
        </div>
      </section>

      <Services />
      <TherapyApproach />

      <section className="session-banner">
        <div className="shell section-space flow-inner session-layout">
          <SessionScene />
          <div data-reveal="">
            <h2 className="display">Online or <em>at home</em></h2>
            <div className="reading space-y-4">
              <p>I offer online consultations, assessments, therapy sessions, parent and caregiver guidance, and follow-ups.</p>
              <p>For families in {homeVisitCity}, I also offer home visits, bringing therapy into your everyday environment and helping you work on meaningful activities in the comfort of your own space.</p>
            </div>
            <a href="#contact" className="pill mt-8">Get in touch <ArrowDown size={19}/></a>
          </div>
        </div>
      </section>

      <section id="blog" className="shell section-space flow-inner" tabIndex={-1}>
        <ReadingList />
      </section>

      <InstagramFeed />

      <section id="contact" className="shell flow-inner" tabIndex={-1}>
        <PaperPlane />
        <ContactDetails />
        <div className="mt-12 text-center">
          <a href="#home" className="inline-action">Back to top <ArrowUp size={18}/></a>
        </div>
      </section>
    </main>
  );
}
