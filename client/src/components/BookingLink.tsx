import { whatsappBookingUrl } from "@/lib/practice";

export function BookingLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? "inline-action" : "pill"} href={whatsappBookingUrl} target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none">
        <path d="M3.7 17.2a10 10 0 1 1 3.6 3.3L2 22l1.7-4.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M9 6.5c.6 0 1.9 3.2 1.6 3.7l-1 1.2c.6 1.3 2 2.6 3.6 3.2l1.1-1.4c.4-.5 3.4.9 3.6 1.4.4 1.5-1.3 3.2-3.3 2.9-3.2-.5-7.4-4.1-8.1-7.6C6.2 8 7.4 6.3 9 6.5Z" fill="currentColor"/>
      </svg>
      {compact ? "Chat on WhatsApp" : <>Book a consultation<span className="sr-only"> on WhatsApp</span></>}
    </a>
  );
}
