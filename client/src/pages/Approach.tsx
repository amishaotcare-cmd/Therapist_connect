import { approachIntro } from "@/lib/practice";
import { useReadingPosition } from "@/components/layout/Motion";
import { Sketch } from "@/components/Sketch";

const principles = [
  {
    title: "Goal-Directed Intervention",
    description:
      "Therapy begins by identifying meaningful and functional goals that are important for the individual and their family. Interventions are then structured to support the development of skills needed for everyday participation, with activities gradually building on existing abilities.",
    id: "goals",
    caption: "What matters to you?",
  },
  {
    title: "Child-Centered and Play-Based (for Children)",
    description:
      "For children, play is a natural and important medium for learning. Therapy sessions incorporate play-based and activity-based interventions to support the development of motor skills, sensory processing, attention, and social participation in a developmentally appropriate and engaging manner.",
    id: "play",
    caption: "Learning through play",
  },
  {
    title: "Evidence-Informed and Functional",
    description:
      "Intervention strategies are guided by established occupational therapy approaches and focus on skills that are relevant to daily life. The emphasis is on supporting participation in everyday routines such as self-care, school-related tasks, play, and social interaction.",
    id: "practice",
    caption: "Skills for everyday life",
  },
  {
    title: "Collaborative and Family-Centered",
    description:
      "Collaboration with families and caregivers is an essential part of the therapy process. Parent guidance and practical strategies are incorporated to help carry over therapeutic activities and support participation in everyday environments.",
    id: "together",
    caption: "Working together",
  },
];

export function TherapyApproach() {
  const active = useReadingPosition(".principle", .5);
  const current = principles[active];
  return (
    <section id="approach" tabIndex={-1}>
      <header className="shell text-center" data-reveal="">
        <span className="eyebrow">How we work together</span>
        <h2 className="display">My <em>approach</em></h2>
        <p className="reading mx-auto max-w-3xl">{approachIntro}</p>
      </header>
      <div className="shell flow-inner approach-flow">
        <div className="approach-note" data-reveal="">
          <div className="sketchbook">
            <div className="notebook-paper" key={current.id} aria-hidden="true">
              <Sketch index={active}/>
              <span>{current.caption}</span>
            </div>
            <div className="rings" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => <i key={i}/>)}
            </div>
            <nav className="page-tabs" aria-label="Approach principles">
              {principles.map(({ id, title }, i) => (
                <a key={id} href={`#${id}`} aria-current={active === i ? "location" : undefined} aria-label={title}>
                  0{i + 1}
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="principle-list">
          {principles.map(({ id, title, description }, i) => (
            <section key={id} id={id} tabIndex={-1} className="principle" data-active={active === i} data-reveal="">
              <span className="marker" aria-hidden="true">0{i + 1}</span>
              <div>
                <div className="inline-sketch" aria-hidden="true"><Sketch index={i}/></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
