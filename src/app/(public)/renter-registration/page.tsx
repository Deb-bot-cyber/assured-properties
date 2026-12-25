import type { Metadata } from "next";
import { RenterRegistrationForm } from "@/components/RegistrationForms";

export const metadata: Metadata = { title: "Find My Next Home — Rental Registration" };

export default function RenterRegistrationPage() {
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Find my next home</h1>
      <p className="text-slate-600 mt-2 max-w-2xl">Tell us what rental you need. An agent will contact you about suitable options. No customer account is needed.</p>
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-7 mt-6" aria-label="Rental-seeker registration form">
        <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-5">
          <h2 className="font-serif text-xl font-bold text-navy">Rental-seeker registration</h2>
          <span className="text-sm text-slate-400">* Required</span>
        </div>
        <RenterRegistrationForm />
        <p className="text-xs text-slate-500 mt-5 border-t border-slate-100 pt-4">
          Your details will be sent to Assured Properties by email for rental matching and follow-up and will not be saved in our
          website database. A landlord reference check and property alerts are optional. See our{" "}
          <a href="/privacy" className="underline">Privacy Policy</a>.
        </p>
      </section>
    </div>
  );
}
