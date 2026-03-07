import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919372603538?text=Hi%20Amisha,%20I'm%20interested%20in%20a%20consultation"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20bd5a] hover:scale-110 active:scale-95 transition-all duration-200"
      style={{ animation: "popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both" }}
    >
      <style>{`
        @keyframes popIn {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <MessageCircle className="h-8 w-8" />
      <span className="sr-only">Contact on WhatsApp</span>
    </a>
  );
}
