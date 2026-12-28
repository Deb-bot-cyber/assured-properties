import type { Metadata } from "next";
import { ManagementForm } from "@/components/LeadForms";
import { site, agencyWhatsapp } from "@/lib/site";
import { Phone, MessageCircle, Info } from "lucide-react";

export const metadata: Metadata = { title: "Property Management" };

/** Property Management copy from the Brand Guide (p.3). Publish confirmed services only. */
export default function ManagementPage() {
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16 grid lg:grid-cols-[minmax(0,1fr)_480px] gap-10 items-start">
      <div>
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">Property Management</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Owning property should be rewarding, not overwhelming.</h1>
        <p className="text-slate-600 mt-3 leading-relaxed max-w-xl">
          We help simplify the day-to-day responsibilities of property ownership through agreed management
          services, tenant communication, rental administration and maintenance coordination.
        </p>
        <ul className="mt-6 space-y-3 text-slate-700 max-w-xl">
          {["A single point of contact for you and your tenants", "Clear, agreed scope before we start — no surprises", "Tenant communication handled professionally", "Rental administration and maintenance coordination"].map(t => (
            <li key={t} className="flex gap-2.5"><span className="mt-1 w-2 h-2 rounded-full bg-gold shrink-0" />{t}</li>
          ))}
        </ul>
        <p className="flex gap-2.5 mt-6 max-w-xl text-sm text-slate-500 bg-white border border-slate-200 rounded-xl p-4">
          <Info className="w-5 h-5 shrink-0 text-navy" />
          <span>Services are provided under agreed terms. We’ll confirm exactly what is included for your property before any mandate is signed. We provide straightforward guidance based on available property information.</span>
        </p>
        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-5 max-w-xl">
          <h2 className="font-bold text-navy">Prefer to talk first?</h2>
          <div className="flex flex-wrap gap-3 mt-3">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 btn-outline px-4 py-2.5 rounded-lg"><Phone className="w-4 h-4" /> {site.phone}</a>
            <a href={agencyWhatsapp("Hello, I'd like to discuss property management for my property.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 btn-whatsapp font-bold px-4 py-2.5 rounded-lg"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
          </div>
        </div>
      </div>
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6" aria-label="Discuss property management">
        <h2 className="font-serif text-xl font-bold text-navy mb-4">Discuss Property Management</h2>
        <ManagementForm />
      </section>
    </div>
  );
}
