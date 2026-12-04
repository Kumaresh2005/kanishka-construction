import { Phone, MessageCircle } from "lucide-react";
import { company } from "../../data/company";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] right-3.5 md:bottom-8 md:right-8 z-40 flex flex-col gap-2.5 md:gap-3">
      <a
        href={`https://wa.me/${company.whatsapp.replace("+", "")}?text=${encodeURIComponent(
          "Hi Kanishka Constructions, I would like to enquire about your services."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift hover:scale-105 active:scale-95 transition-transform"
      >
        <MessageCircle size={23} fill="white" className="text-[#25D366] md:w-[26px] md:h-[26px]" />
      </a>
      <a
        href={`tel:${company.phoneRaw}`}
        aria-label="Call us"
        className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-brand-yellow text-brand-navy shadow-lift hover:scale-105 active:scale-95 transition-transform animate-none"
      >
        <Phone size={21} strokeWidth={2.4} className="md:w-6 md:h-6" />
      </a>
    </div>
  );
}
