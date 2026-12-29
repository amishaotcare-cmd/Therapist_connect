import portrait from "@assets/amisha-meshram.jpeg";
import { fullName } from "@/lib/practice";

export function Portrait({ small = false }: { small?: boolean }) {
  if (small) {
    return (
      <span className="headshot">
        <img src={portrait} width="1254" height="1254" alt="" fetchPriority="high" />
      </span>
    );
  }

  return (
    <figure className="photo" data-reveal="">
      <img src={portrait} width="1254" height="1254" alt={fullName} />
      <svg className="portrait-sketch" viewBox="0 0 400 400" aria-hidden="true">
        <path pathLength="1" d="M47 332C-43 223 8 61 124 19 235-21 336 31 382 126" />
        <path pathLength="1" d="M25 119 8 101m25 4L18 74m27 22-4-25M344 56c-5-34 9-53 19-34C386-2 397 33 344 56Z" />
      </svg>
      <figcaption>{fullName}, BOT</figcaption>
    </figure>
  );
}
