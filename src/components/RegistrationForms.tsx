"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send, Check, ChevronDown, Search } from "lucide-react";
import { submitBuyerRegistration, submitRenterRegistration, type FormResult } from "@/lib/actions";
import { PROPERTY_TYPES, REGISTRATION_LOCATIONS, NON_RESIDENTIAL_TYPES } from "@/lib/site";
import { trackEvent } from "@/components/Analytics";
import Select from "@/components/Select";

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
        <button type="button" onClick={retry} className="btn-primary font-bold px-5 py-2.5 rounded-lg">Try again</button>
        <Link href="/contact" className="inline-block btn-outline px-5 py-2.5 rounded-lg bg-white">Contact us</Link>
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

const groupLegend = "font-serif text-lg font-bold text-navy";

/** Searchable multi-select town/suburb dropdown (Launch Brief 09) — submits repeated hidden "locations" inputs. */
function LocationPicker() {
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);
  const filtered = REGISTRATION_LOCATIONS.filter(l => l.toLowerCase().includes(q.toLowerCase()));
  const toggle = (v: string) => setSelected(s => s.includes(v) ? s.filter(x => x !== v) : [...s, v]);
  return (
    <fieldset>
      <legend className={label}>Preferred towns / suburbs *</legend>
      <div ref={ref} className="relative">
        {selected.map(v => <input key={v} type="hidden" name="locations" value={v} />)}
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="listbox"
          className={`${input} flex items-center justify-between gap-2 text-left`}>
          <span className={`truncate ${selected.length ? "text-navy font-semibold" : "text-slate-400"}`}>
            {selected.length ? `${selected[0]}${selected.length > 1 ? ` +${selected.length - 1} more` : ""}` : "Select one or more locations"}
          </span>
          <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 p-2 animate-menu-in origin-top">
            <div className="relative mb-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search towns or suburbs…" aria-label="Search locations"
                className="w-full rounded-full border border-slate-300 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
            </div>
            <ul className="max-h-56 overflow-y-auto space-y-0.5" role="listbox" aria-multiselectable="true">
              {filtered.map(loc => {
                const on = selected.includes(loc);
                return (
                  <li key={loc}>
                    <button type="button" role="option" aria-selected={on} onClick={() => toggle(loc)}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition ${on ? "bg-red-50 font-bold text-gold-dark" : "text-slate-700 hover:bg-sand"}`}>
                      <span className={`grid place-items-center w-5 h-5 rounded-md border shrink-0 ${on ? "bg-gold border-gold text-white" : "border-slate-300 bg-white"}`}>
                        {on && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className="flex-1 truncate">{loc}</span>
                    </button>
                  </li>
                );
              })}
              {!filtered.length && <li className="px-3 py-3 text-sm text-slate-400">No matches — try “Other / flexible” below.</li>}
            </ul>
            <div className="flex items-center justify-between border-t border-slate-100 mt-2 pt-2 px-1">
              <span className="text-xs text-slate-400">{selected.length} selected</span>
              <button type="button" onClick={() => setOpen(false)} className="text-sm font-bold text-gold hover:text-gold-dark">Done</button>
            </div>
          </div>
        )}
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
        <Select id={`${prefix}-pref`} name="preferredContact" defaultValue="" buttonClassName={input}
          options={[{ value: "", label: "Select phone / WhatsApp / email" }, { value: "WhatsApp", label: "WhatsApp" }, { value: "Phone call", label: "Phone call" }, { value: "Email", label: "Email" }]} />
      </div>
    </>
  );
}

export function BuyerRegistrationForm() {
  const { phase, error, onSubmit, retry } = useRegistration(submitBuyerRegistration, "buyer_registration");
  const [ptype, setPtype] = useState("");
  const [notPre, setNotPre] = useState(false);
  if (phase === "done") return <Feedback phase={phase} error="" retry={retry} successText="Thank you. Your enquiry has been sent to Assured Properties. An agent will be in touch." />;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {phase === "error" && <Feedback phase={phase} error={error} retry={retry} successText="" />}
      <fieldset>
        <legend className={groupLegend}>Contact details</legend>
        <div className="grid sm:grid-cols-2 gap-4 mt-3">
          <ContactFields prefix="b" />
        </div>
      </fieldset>
      <label className="flex items-start gap-2.5 rounded-2xl bg-sand border border-slate-200 px-4 py-3.5 text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" name="notPreApproved" checked={notPre} onChange={e => setNotPre(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#c90000]" />
        <span><strong className="text-navy">I don’t have a pre-approval letter yet</strong> — register my requirements anyway and an agent will help with next steps.</span>
      </label>
      {!notPre && (
        <fieldset>
          <legend className={groupLegend}>Pre-approval details</legend>
          <div className="grid sm:grid-cols-2 gap-4 mt-3">
            <div><label htmlFor="b-amount" className={label}>Pre-approved amount (N$) *</label><input id="b-amount" name="amount" required type="number" min="1" inputMode="numeric" placeholder="e.g. 1,500,000" className={input} /></div>
            <div><label htmlFor="b-lender" className={label}>Issuing lender (optional)</label><input id="b-lender" name="lender" placeholder="Select or enter lender" className={input} /></div>
            <div><label htmlFor="b-issue" className={label}>Date issued *</label><input id="b-issue" name="issueDate" required type="date" className={input} /></div>
            <div><label htmlFor="b-expiry" className={label}>Expiry date *</label><input id="b-expiry" name="expiryDate" required type="date" className={input} /></div>
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className={groupLegend}>Property requirements</legend>
      <div className="mt-3">
      <LocationPicker />
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mt-4">
        <div><label htmlFor="b-type" className={label}>Property type *</label>
          <Select id="b-type" name="propertyType" value={ptype} onChange={setPtype} buttonClassName={input} ariaLabel="Property type"
            options={[{ value: "", label: "Select property type" }, ...PROPERTY_TYPES.map(t => ({ value: t, label: t }))]} /></div>
        {!NON_RESIDENTIAL_TYPES.includes(ptype) && (
        <div><label htmlFor="b-beds" className={label}>Bedrooms (if applicable)</label>
          <Select id="b-beds" name="bedrooms" defaultValue="" buttonClassName={input} ariaLabel="Bedrooms"
            options={[{ value: "", label: "Select" }, { value: "Studio", label: "Studio" }, ...[1, 2, 3, 4].map(n => ({ value: String(n), label: String(n) })), { value: "5+", label: "5+" }]} />
        </div>
        )}
        <div><label htmlFor="b-max" className={label}>Maximum desired purchase price (N$) *</label><input id="b-max" name="maxPrice" required type="number" min="1" inputMode="numeric" placeholder="e.g. 1,600,000" className={input} /></div>
        <div><label htmlFor="b-min" className={label}>Minimum price (optional)</label><input id="b-min" name="minPrice" type="number" min="0" inputMode="numeric" placeholder="No minimum" className={input} /></div>
        <div className="sm:col-span-2"><label htmlFor="b-timeline" className={label}>Buying timeline (optional)</label>
          <Select id="b-timeline" name="timeline" defaultValue="" buttonClassName={input} ariaLabel="Buying timeline"
            options={[{ value: "", label: "Select timeline" }, { value: "As soon as possible", label: "As soon as possible" }, { value: "1–3 months", label: "1–3 months" }, { value: "3–6 months", label: "3–6 months" }, { value: "6–12 months", label: "6–12 months" }, { value: "Still looking", label: "Still looking" }]} /></div>
      </div>
      </fieldset>
      <fieldset>
        <legend className={groupLegend}>Additional information</legend>
      <div className="mt-3">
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
      </fieldset>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-t border-slate-200 pt-4">
        <p className="text-xs text-slate-500 flex-1">At least one contact required. No website database storage. Pre-approval is not final financing.</p>
        <button disabled={phase === "sending"} className="inline-flex justify-center items-center gap-2 btn-primary font-bold px-6 py-3.5 rounded-lg disabled:opacity-60">
          <Send className="w-4 h-4" /> {phase === "sending" ? "Sending…" : "Register My Requirements"}
        </button>
      </div>
    </form>
  );
}

export function RenterRegistrationForm() {
  const { phase, error, onSubmit, retry } = useRegistration(submitRenterRegistration, "renter_registration");
  const [ptype, setPtype] = useState("");
  if (phase === "done") return <Feedback phase={phase} error="" retry={retry} successText="Your enquiry has been sent to Assured Properties. An agent will contact you." />;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {phase === "error" && <Feedback phase={phase} error={error} retry={retry} successText="" />}
      <fieldset>
        <legend className={groupLegend}>Contact details</legend>
        <div className="grid sm:grid-cols-2 gap-4 mt-3">
          <ContactFields prefix="r" />
        </div>
      </fieldset>
      <fieldset>
        <legend className={groupLegend}>Property requirements</legend>
      <div className="mt-3">
      <LocationPicker />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="r-budget" className={label}>Maximum monthly rent (N$) *</label><input id="r-budget" name="budget" required type="number" min="1" inputMode="numeric" placeholder="e.g. 8,000" className={input} /><p className="text-xs text-slate-400 mt-1">Excludes deposit and utilities.</p></div>
        <div><label htmlFor="r-type" className={label}>Property type *</label>
          <Select id="r-type" name="propertyType" value={ptype} onChange={setPtype} buttonClassName={input} ariaLabel="Property type"
            options={[{ value: "", label: "Select property type" }, ...PROPERTY_TYPES.map(t => ({ value: t, label: t }))]} /></div>
        {!NON_RESIDENTIAL_TYPES.includes(ptype) && (
        <div><label htmlFor="r-beds" className={label}>Bedrooms (if applicable)</label>
          <Select id="r-beds" name="bedrooms" defaultValue="" buttonClassName={input} ariaLabel="Bedrooms"
            options={[{ value: "", label: "Select" }, { value: "Studio", label: "Studio" }, ...[1, 2, 3, 4].map(n => ({ value: String(n), label: String(n) })), { value: "5+", label: "5+" }]} />
        </div>
        )}
        <div><label htmlFor="r-movein" className={label}>Preferred move-in date</label><input id="r-movein" name="moveInDate" type="date" className={input} />
          <label className="flex items-center gap-2 text-sm text-slate-700 mt-2 cursor-pointer"><input type="checkbox" name="flexible" className="w-4 h-4 accent-[#c90000]" /> I'm flexible *</label></div>
        <div><label htmlFor="r-deposit" className={label}>Deposit readiness</label>
          <Select id="r-deposit" name="deposit" defaultValue="" buttonClassName={input} ariaLabel="Deposit readiness"
            options={[{ value: "", label: "Ready / arranging / unsure" }, { value: "Ready", label: "Ready" }, { value: "Arranging", label: "Arranging" }, { value: "Unsure", label: "Unsure" }]} /></div>
        <div><label htmlFor="r-history" className={label}>Previous rental history</label>
          <Select id="r-history" name="history" defaultValue="" buttonClassName={input} ariaLabel="Previous rental history"
            options={[{ value: "", label: "Rented before / first-time tenant / prefer to discuss" }, { value: "Rented before", label: "Rented before" }, { value: "First-time tenant", label: "First-time tenant" }, { value: "Prefer to discuss with agent", label: "Prefer to discuss with agent" }]} /></div>
        <div className="sm:col-span-2"><label htmlFor="r-req" className={label}>Pets / other requirements (optional)</label><input id="r-req" name="requirements" placeholder="Optional details" className={input} /></div>
      </div>
      </fieldset>
      <fieldset className="border-t border-slate-200 pt-4">
        <legend className={groupLegend}>Additional information</legend>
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
        <button disabled={phase === "sending"} className="inline-flex justify-center items-center gap-2 btn-primary font-bold px-6 py-3.5 rounded-lg disabled:opacity-60">
          <Send className="w-4 h-4" /> {phase === "sending" ? "Sending…" : "Register Rental Requirements"}
        </button>
      </div>
    </form>
  );
}
