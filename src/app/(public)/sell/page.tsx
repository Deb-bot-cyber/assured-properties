import type { Metadata } from "next";
import { SellForm } from "@/components/LeadForms";
import { site, agencyWhatsapp } from "@/lib/site";
import { Phone, MessageCircle, Info } from "lucide-react";

export const metadata: Metadata = { title: "Sell Your Property" };

/** Property Sales copy from the Brand Guide (p.3). */
export default async function SellPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const intent = (await searchParams).intent === "letting" ? "letting" : "selling";
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16 grid lg:grid-cols-[minmax(0,1fr)_480px] gap-10 items-start">
      <div>
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">{intent === "letting" ? "Rentals &amp; Leasing" : "Property Sales"}</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{intent === "letting" ? "Looking for a tenant?" : "Your property deserves more than just a listing."}</h1>
        <p className="text-slate-600 mt-3 leading-relaxed max-w-xl">
          {intent === "letting"
            ? "Tell us about your rental and let us assist you in identifying prospective tenants. Register your rental below and an agent will call you back."
            : "We help you present, market and sell your residential or commercial property with care, coordinating enquiries, viewings and negotiations throughout the process. Tell us about your property and request a free assessment — we’ll call you back, with no obligation."}
        </p>
        <ul className="mt-6 space-y-3 text-slate-700 max-w-xl">
          {["Professional presentation and thoughtful marketing of your property", "Enquiries, viewings and negotiations coordinated for you", "Clear, honest communication at every step", "A personal commitment from listing to handover"].map(t => (
            <li key={t} className="flex gap-2.5"><span className="mt-1 w-2 h-2 rounded-full bg-gold shrink-0" />{t}</li>
          ))}
        </ul>
        <p className="flex gap-2.5 mt-6 max-w-xl text-sm text-slate-500 bg-white border border-slate-200 rounded-xl p-4">
          <Info className="w-5 h-5 shrink-0 text-navy" />
          <span>A market price assessment is not a formal valuation. We provide straightforward guidance based on available property information.</span>
        </p>
        <p className="mt-6 text-sm text-slate-600">
          See who is actively looking first:{" "}
          <a href="/demand" className="font-bold text-gold hover:text-gold-dark underline underline-offset-4">Buyer &amp; tenant demand</a>
        </p>
        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-5 max-w-xl">
          <h2 className="font-bold text-navy">Prefer to talk first?</h2>
          <div className="flex flex-wrap gap-3 mt-3">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 btn-outline px-4 py-2.5 rounded-lg"><Phone className="w-4 h-4" /> {site.phone}</a>
            <a href={agencyWhatsapp("Hello, I'd like a free assessment for my property.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 btn-whatsapp font-bold px-4 py-2.5 rounded-lg"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6" aria-label="Request a property assessment">
        <h2 className="font-serif text-xl font-bold text-navy mb-4">Sell or Let Your Property</h2>
        <SellForm defaultIntent={intent} />
      </section>
    </div>
  );
}
