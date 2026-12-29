import { useEffect, useRef } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import { instagramHandle, instagramUrl } from "@/lib/practice";

export function InstagramLink({ label = `@${instagramHandle}` }: { label?: string }) {
  return (
    <a className="inline-action" href={instagramUrl} target="_blank" rel="noopener noreferrer">
      <Instagram size={20} aria-hidden="true" />
      {label}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export function InstagramFeed() {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Instagram reports the profile height as the post grid loads or resizes.
    function resize(event: MessageEvent) {
      const embed = frame.current;
      if (!embed || event.source !== embed.contentWindow || event.origin !== "https://www.instagram.com") return;
      try {
        const message = JSON.parse(event.data);
        const height = message?.details?.height;
        if (message?.type === "MEASURE" && Number.isFinite(height) && height > 0) {
          embed.height = String(Math.min(900, Math.ceil(height)));
        }
      } catch {
        // Ignore unrelated messages from the embed.
      }
    }
    window.addEventListener("message", resize);
    return () => window.removeEventListener("message", resize);
  }, []);

  return (
    <section id="instagram" aria-labelledby="instagram-title" className="shell flow-inner">
      <div className="paper-panel grid items-center gap-6 md:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="display" id="instagram-title">From <em>Instagram</em></h2>
          <InstagramLink label={`Follow @${instagramHandle}`} />
        </div>
        <iframe
          ref={frame}
          title={`Instagram posts from @${instagramHandle}`}
          src={`${instagramUrl}embed/`}
          loading="lazy"
          referrerPolicy="no-referrer"
          height="260"
          className="mx-auto w-full max-w-lg rounded-2xl bg-white"
        />
      </div>
    </section>
  );
}
