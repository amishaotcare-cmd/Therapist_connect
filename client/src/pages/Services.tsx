import { ArrowDown } from "lucide-react";
import { Activity } from "@/components/Activities";
import { useReadingPosition } from "@/components/layout/Motion";
import { serviceGroups } from "@/lib/practice";

export function Services() {
  const active = useReadingPosition(".age-story", .45);
  return (
    <section className="support-section shell section-space flow-inner" id="services" tabIndex={-1}>
      <header id="support" tabIndex={-1} className="text-center" data-reveal="">
        <span className="eyebrow">Therapy at every age</span>
        <h2 className="display">How I can <em>help</em></h2>
        <nav className="age-jumps" aria-label="Services by age">
          {serviceGroups.map(({ id, title }, i) => (
            <a className={`${id} age-link`} href={`#${id}`} key={id} aria-current={active === i ? "location" : undefined}>
              {title} <ArrowDown size={16} />
            </a>
          ))}
        </nav>
      </header>
      <div className="audience-grid">
        {serviceGroups.map(({ id, title, summary, goals }) => (
          <section className={`age-story ${id}`} id={id} key={id} tabIndex={-1}>
            <div className="audience-card">
              <div className="age-caption">
                <h3>{title}</h3>
                <p>{summary}</p>
              </div>
              <Activity id={id} />
            </div>
            <div className="goal-list">
              {goals.map((goal, j) => (
                <article key={goal.title} className="service-goal" data-reveal="">
                  <span className="goal-no" aria-hidden="true">0{j + 1}</span>
                  <div>
                    <h4>{goal.title}</h4>
                    <p>{goal.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
