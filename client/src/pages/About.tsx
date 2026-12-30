import { fullName, languages } from "@/lib/practice";
import { Portrait } from "@/components/Portrait";
import { InstagramLink } from "@/components/Instagram";

export function Profile() {
  return (
    <header className="grid items-center gap-9 md:grid-cols-[2fr_3fr] lg:gap-16">
      <Portrait />
      <div className="space-y-5 text-lg leading-relaxed text-muted-foreground" data-reveal="">
          <span className="eyebrow">Meet your therapist</span>
          <h2 className="display text-foreground">Hi, I’m<br /><em>{fullName}</em></h2>
          <p>
            I’m an occupational therapist with a Bachelor of Occupational
            Therapy from OT School &amp; Centre, TNMC, Mumbai.
          </p>
          <p>
            I work with children, adolescents, and adults to make everyday
            activities more manageable, meaningful, and enjoyable. This could
            mean helping a child build confidence in play and social
            interactions, supporting an adolescent through the demands of a school
            day, or helping an adult regain independence in cooking and other
            daily activities after an injury.
          </p>
          <p>
            Sessions are available in {languages}. Where helpful, I also work
            alongside families, caregivers, and teachers to make sure the
             strategies we explore can become part of everyday life.
          </p>
          <InstagramLink label="Follow my work on Instagram" />
      </div>
    </header>
  );
}
