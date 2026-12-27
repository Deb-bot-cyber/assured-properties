import type { Metadata } from "next";
import { BuyerRegistrationForm } from "@/components/RegistrationForms";

export const metadata: Metadata = { title: "Already Pre-Approved? Register Your Requirements" };

export default function BuyerRegistrationPage() {
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Already pre-approved?</h1>
      <p className="text-slate-600 mt-2 max-w-2xl">
        Already pre-approved for a home loan? Tell us your budget and preferred area. Our team will help you identify
        suitable properties. Share your pre-approval details and, if comfortable, upload a copy of the letter. No account is required.
        Not pre-approved yet? You can still register your requirements below — or <a href="/requirements" className="font-bold text-gold-dark underline underline-offset-4">tell us what you need</a> without pre-approval.
      </p>
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-7 mt-6" aria-label="Buyer registration form">
        <div className="flex items-baseline justify-between border-b border-slate-200 pb-3 mb-5">
          <h2 className="font-serif text-xl font-bold text-navy">Buyer registration</h2>
          <span className="text-sm text-slate-400">* Required</span>
        </div>
        <BuyerRegistrationForm />
        <p className="text-xs text-slate-500 mt-5 border-t border-slate-100 pt-4">
          Your details and any uploaded pre-approval letter are sent to Assured Properties by email for property matching and follow-up.
          They will not be saved in our website database. Authorised staff will handle the information under our{" "}
          <a href="/privacy" className="underline">Privacy Policy</a>. Property alerts are optional.
          Pre-approval is subject to the lender’s terms and is not final finance approval.
        </p>
      </section>
    </div>
  );
}
