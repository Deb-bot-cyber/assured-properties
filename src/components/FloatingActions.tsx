"use client";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle } from "lucide-react";
import { site, agencyWhatsapp } from "@/lib/site";
import { trackEvent } from "@/components/Analytics";

/**
 * Floating Call + WhatsApp buttons — fixed to the bottom-right corner so they
 * follow the visitor while scrolling (public pages only, not the admin area).
 * On mobile they sit above the property page's sticky action bar.
 */
export default function FloatingActions() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <div className="fixed bottom-20 right-4 sm:right-6 lg:bottom-6 z-50 flex flex-col gap-3">
      <a href={site.phoneHref} onClick={() => trackEvent("click_to_call")} aria-label={`Call ${site.name} on ${site.phone}`} title={`Call ${site.phone}`}
        className="grid place-items-center w-14 h-14 rounded-full bg-gold hover:bg-gold-dark text-white shadow-lg shadow-black/25 ring-2 ring-white/70 transition hover:scale-105 focus-visible:scale-105">
        <Phone className="w-6 h-6" />
      </a>
      <a href={agencyWhatsapp("Hello Assured Properties, I'd like to enquire about a property.")} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click")}
        aria-label="Chat to us on WhatsApp" title="Chat on WhatsApp"
        className="grid place-items-center w-14 h-14 rounded-full bg-[#178a44] hover:bg-[#12703a] text-white shadow-lg shadow-black/25 ring-2 ring-white/70 transition hover:scale-105 focus-visible:scale-105">
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
