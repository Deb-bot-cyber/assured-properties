import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneralEnquiryForm } from "@/components/LeadForms";

export const metadata: Metadata = { title: "Tell Us What You Need" };

/**
 * General property-requirements form for no-results searches (Launch Brief 02/03).
 * Ordinary enquiries are stored in the admin panel like other leads.
 * Pre-approved buyers / rental seekers have dedicated email-only registrations.
 */
export default function RequirementsPage() {
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16 grid lg:grid-cols-[380px_minmax(0,1fr)] gap-10 items-start">
      <div>
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">Tell us what you need</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Can’t find it? Tell us what you’re looking for.</h1>
        <p className="text-slate-600 mt-3">Describe the property, area and budget you have in mind — an agent will come back to you if something suitable comes up.</p>
        <div className="space-y-3 mt-7">
          <Link href="/buyer-registration" className="block bg-navy text-white rounded-2xl p-5 hover:bg-navy-light transition">
            <span className="font-serif font-bold text-lg">Already pre-approved?</span>
            <span className="block text-sm text-slate-200 mt-1">Register your budget and preferred area so we can identify suitable properties.</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-sm mt-3 text-gold-light">Register buyer requirements <ArrowRight className="w-4 h-4" /></span>
          </Link>
          <Link href="/renter-registration" className="block btn-primary rounded-2xl p-5 hover:bg-gold-dark transition">
            <span className="font-serif font-bold text-lg">Looking for a rental?</span>
            <span className="block text-sm text-red-50 mt-1">Tell us your monthly budget and preferred area.</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-sm mt-3">Find my next home <ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </div>
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6" aria-label="Property requirements form">
        <h2 className="font-serif text-xl font-bold text-navy mb-1">Property requirements</h2>
        <p className="text-sm text-slate-500 mb-4">Buying, renting, or letting a property — tell us what you need.</p>
        <GeneralEnquiryForm source="/requirements" />
      </section>
    </div>
  );
}
