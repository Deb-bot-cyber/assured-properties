"use client";
import { useState } from "react";
import { MessageCircle, Link2, Check } from "lucide-react";
import { site } from "@/lib/site";

/** Share a listing via WhatsApp (real photo/title/price preview comes from the page's Open Graph tags). */
export default function ShareButtons({ title, priceLabel, url }: { title: string; priceLabel: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const text = `${title} — ${priceLabel} | ${site.shortName}\n${url}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { /* clipboard unavailable */ }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer"
        className="inline-flex items-center gap-2 bg-[#178a44] hover:bg-[#12703a] text-white font-semibold px-4 py-2.5 rounded-lg text-sm">
        <MessageCircle className="w-4 h-4" /> Share on WhatsApp
      </a>
      <button type="button" onClick={copy} aria-live="polite"
        className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition">
        {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />} {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
