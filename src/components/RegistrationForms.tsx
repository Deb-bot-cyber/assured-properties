"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { submitBuyerRegistration, submitRenterRegistration, type FormResult } from "@/lib/actions";
import { PROPERTY_TYPES, REGISTRATION_LOCATIONS } from "@/lib/site";
import { trackEvent } from "@/components/Analytics";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold";
const label = "block text-sm font-semibold text-navy mb-1.5";

type Phase = "idle" | "sending" | "done" | "error";

function useRegistration(action: (fd: FormData) => Promise<FormResult>, event: string) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setPhase("sending");
    const r = await action(new FormData(e.currentTarget));
    if (r.ok) { setPhase("done"); trackEvent(event); }
    else { setPhase("error"); setError(r.error); }
  };
  return { phase, error, onSubmit, retry: () => setPhase("idle") };
}

function Feedback({ phase, error, retry, successText }: { phase: Phase; error: string; retry: () => void; successText: string }) {
  if (phase === "done") return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6" role="status">
      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
      <h3 className="font-serif text-xl font-bold text-navy mt-2">Enquiry sent</h3>
      <p className="text-slate-700 mt-1">{successText}</p>
      <Link href="/buy" className="inline-block mt-4 bg-navy text-white font-bold px-5 py-2.5 rounded-lg">Back to properties</Link>
    </div>
  );
  if (phase !== "error") return null;
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-6" role="alert">
      <AlertCircle className="w-8 h-8 text-gold" />
      <h3 className="font-serif text-xl font-bold text-navy mt-2">Could not send</h3>
      <p className="text-red-800 mt-1 text-sm">{error}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        <button type="button" onClick={retry} className="bg-gold hover:bg-gold-dark text-white font-bold px-5 py-2.5 rounded-lg">Try again</button>
        <Link href="/contact" className="inline-block border-2 border-navy text-navy font-bold px-5 py-2.5 rounded-lg bg-white">Contact us</Link>
      </div>
    </div>
  );
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="hidden">
      <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

function LocationPicker() {
  return (
    <fieldset>
      <legend className={label}>Preferred towns / suburbs *</legend>
      <div className="rounded-lg border border-slate-300 bg-white p-3 grid grid-cols-2 gap-x-3 gap-y-2 max-h-44 overflow-y-auto">
        {REGISTRATION_LOCATIONS.map(loc => (
          <label key={loc} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" name="locations" value={loc} className="w-4 h-4 accent-[#c90000] shrink-0" /> {loc}
          </label>
        ))}
      </div>
      <input name="otherLocation" placeholder="Other area (optional)" className={`${input} mt-2`} aria-label="Other location" />
    </fieldset>
  );
}

function ContactFields({ prefix }: { prefix: string }) {
  return (
    <>
      <div><label htmlFor={`${prefix}-name`} className={label}>Full name and surname *</label><input id={`${prefix}-name`} name="name" required autoComplete="name" placeholder="Enter your full name" className={input} /></div>
      <div><label htmlFor={`${prefix}-phone`} className={label}>Phone / WhatsApp</label><input id={`${prefix}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+264 …" className={input} /></div>
      <div><label htmlFor={`${prefix}-email`} className={label}>Email address</label><input id={`${prefix}-email`} name="email" type="email" autoComplete="email" placeholder="name@example.com" className={input} /></div>
      <div><label htmlFor={`${prefix}-pref`} className={label}>Preferred contact</label>
        <select id={`${prefix}-pref`} name="preferredContact" className={input} defaultValue="">
          <option value="">Select phone / WhatsApp / email</option>
          <option>WhatsApp</option><option>Phone call</option><option>Email</option>
        </select>
      </div>
    </>
  );
}

export function BuyerRegistrationForm() {
  const { phase, error, onSubmit, retry } = useRegistration(submitBuyerRegistration, "buyer_registration");
  if (phase === "done") return <Feedback phase={phase} error="" retry={retry} successText="Thank you. Your enquiry has been sent to Assured Properties. An agent will be in touch." />;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {phase === "error" && <Feedback phase={phase} error={error} retry={retry} successText="" />}
      <div className="grid sm:grid-cols-2 gap-4">
        <ContactFields prefix="b" />
        <div><label htmlFor="b-amount" className={label}>Pre-approved amount (N$) *</label><input id="b-amount" name="amount" required type="number" min="1" inputMode="numeric" placeholder="e.g. 1,500,000" className={input} /></div>
        <div><label htmlFor="b-lender" className={label}>Issuing lender (optional)</label><input id="b-lender" name="lender" placeholder="Select or enter lender" className={input} /></div>
        <div><label htmlFor="b-issue" className={label}>Date issued *</label><input id="b-issue" name="issueDate" required type="date" className={input} /></div>
        <div><label htmlFor="b-expiry" className={label}>Expiry date *</label><input id="b-expiry" name="expiryDate" required type="date" className={input} /></div>
      </div>
      <LocationPicker />
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="b-type" className={label}>Property type *</label>
          <select id="b-type" name="propertyType" required defaultValue="" className={input}>
            <option value="" disabled>Select property type</option>
            {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select></div>
        <div><label htmlFor="b-beds" className={label}>Bedrooms (if applicable)</label>
          <select id="b-beds" name="bedrooms" className={input} defaultValue="">
            <option value="">Select</option><option>Studio</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option>
          </select></div>
        <div><label htmlFor="b-max" className={label}>Maximum desired purchase price (N$) *</label><input id="b-max" name="maxPrice" required type="number" min="1" inputMode="numeric" placeholder="e.g. 1,600,000" className={input} /></div>
        <div><label htmlFor="b-min" className={label}>Minimum price (optional)</label><input id="b-min" name="minPrice" type="number" min="0" inputMode="numeric" placeholder="No minimum" className={input} /></div>
        <div className="sm:col-span-2"><label htmlFor="b-timeline" className={label}>Buying timeline (optional)</label>
          <select id="b-timeline" name="timeline" className={input} defaultValue="">
            <option value="">Select timeline</option><option>As soon as possible</option><option>1–3 months</option><option>3–6 months</option><option>6–12 months</option><option>Still looking</option>
          </select></div>
      </div>
      <div>
        <label htmlFor="b-letter" className={label}>Pre-approval letter (optional)</label>
        <div className="rounded-lg border border-slate-300 bg-sand px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-52">
            <p className="text-sm font-bold text-navy">PDF, JPG or PNG · one file · 2 MB max</p>
            <p className="text-xs text-slate-500">Please redact ID numbers, account numbers and other details that are not needed.</p>
          </div>
          <input id="b-letter" name="letter" type="file" accept=".pdf,.jpg,.jpeg,.png" className="text-sm max-w-full" />
        </div>
      </div>
      <div><label htmlFor="b-comments" className={label}>Comments (optional)</label><textarea id="b-comments" name="comments" rows={3} className={input} placeholder="Anything else we should know about what you're looking for?" /></div>
      <div className="space-y-2.5">
        <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" name="privacyAck" required className="mt-0.5 w-4 h-4 accent-[#c90000]" />
          <span>I acknowledge the <a href="/privacy" className="underline" target="_blank" rel="noreferrer">Privacy Policy</a> and email-only handling of my registration. *</span>
        </label>
        <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" name="marketing" className="mt-0.5 w-4 h-4 accent-[#c90000]" />
          <span>I would like to receive property alerts (optional).</span>
        </label>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-slate-200 pt-4">
        <p className="text-xs text-slate-500 flex-1">At least one contact required. No website database storage. Pre-approval is not final financing.</p>
        <button disabled={phase === "sending"} className="inline-flex justify-center items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-6 py-3.5 rounded-lg disabled:opacity-60">
          <Send className="w-4 h-4" /> {phase === "sending" ? "Sending…" : "Register My Requirements"}
        </button>
      </div>
    </form>
  );
}

export function RenterRegistrationForm() {
  const { phase, error, onSubmit, retry } = useRegistration(submitRenterRegistration, "renter_registration");
  if (phase === "done") return <Feedback phase={phase} error="" retry={retry} successText="Your enquiry has been sent to Assured Properties. An agent will contact you." />;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {phase === "error" && <Feedback phase={phase} error={error} retry={retry} successText="" />}
      <div className="grid sm:grid-cols-2 gap-4">
        <ContactFields prefix="r" />
      </div>
      <LocationPicker />
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="r-budget" className={label}>Maximum monthly rent (N$) *</label><input id="r-budget" name="budget" required type="number" min="1" inputMode="numeric" placeholder="e.g. 8,000" className={input} /><p className="text-xs text-slate-400 mt-1">Excludes deposit and utilities.</p></div>
        <div><label htmlFor="r-type" className={label}>Property type *</label>
          <select id="r-type" name="propertyType" required defaultValue="" className={input}>
            <option value="" disabled>Select property type</option>
            {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
          </select></div>
        <div><label htmlFor="r-beds" className={label}>Bedrooms (if applicable)</label>
          <select id="r-beds" name="bedrooms" className={input} defaultValue="">
            <option value="">Select</option><option>Studio</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option>
          </select></div>
        <div><label htmlFor="r-movein" className={label}>Preferred move-in date</label><input id="r-movein" name="moveInDate" type="date" className={input} />
          <label className="flex items-center gap-2 text-sm text-slate-700 mt-2 cursor-pointer"><input type="checkbox" name="flexible" className="w-4 h-4 accent-[#c90000]" /> I'm flexible *</label></div>
        <div><label htmlFor="r-deposit" className={label}>Deposit readiness</label>
          <select id="r-deposit" name="deposit" className={input} defaultValue="">
            <option value="">Ready / arranging / unsure</option><option>Ready</option><option>Arranging</option><option>Unsure</option>
          </select></div>
        <div><label htmlFor="r-history" className={label}>Previous rental history</label>
          <select id="r-history" name="history" className={input} defaultValue="">
            <option value="">Rented before / first-time tenant / prefer to discuss</option><option>Rented before</option><option>First-time tenant</option><option>Prefer to discuss with agent</option>
          </select></div>
        <div className="sm:col-span-2"><label htmlFor="r-req" className={label}>Pets / other requirements (optional)</label><input id="r-req" name="requirements" placeholder="Optional details" className={input} /></div>
      </div>
      <fieldset className="border-t border-slate-200 pt-4">
        <legend className="font-serif text-lg font-bold text-navy">References and permissions</legend>
        <div className="space-y-2.5 mt-3">
          <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" name="referencePermission" className="mt-0.5 w-4 h-4 accent-[#c90000]" />
            <span>I permit Assured Properties to contact a previous landlord (optional).</span>
          </label>
          <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" name="privacyAck" required className="mt-0.5 w-4 h-4 accent-[#c90000]" />
            <span>I acknowledge the <a href="/privacy" className="underline" target="_blank" rel="noreferrer">Privacy Policy</a> and email-only handling of my registration. *</span>
          </label>
          <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" name="marketing" className="mt-0.5 w-4 h-4 accent-[#c90000]" />
            <span>I would like to receive property alerts (optional).</span>
          </label>
        </div>
        <p className="text-xs text-slate-500 mt-3">An agent follows up privately if you consent. First-time tenants are welcome. At least one reliable contact is required.</p>
      </fieldset>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-slate-200 pt-4">
        <p className="text-xs text-slate-500 flex-1">No tenant approval or lease is guaranteed.</p>
        <button disabled={phase === "sending"} className="inline-flex justify-center items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-6 py-3.5 rounded-lg disabled:opacity-60">
          <Send className="w-4 h-4" /> {phase === "sending" ? "Sending…" : "Register Rental Requirements"}
        </button>
      </div>
    </form>
  );
}
