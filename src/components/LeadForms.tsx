"use client";
import { useState } from "react";
import { CheckCircle2, Send, CalendarClock, ClipboardCheck } from "lucide-react";
import { submitEnquiry, submitViewing, submitSell, submitManagement, submitGeneralEnquiry, type FormResult } from "@/lib/actions";
import { trackEvent } from "@/components/Analytics";
import Select from "@/components/Select";
import { PROPERTY_TYPES } from "@/lib/site";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white";
const label = "block text-sm font-semibold text-navy mb-1.5";

/** Anti-spam honeypot (must stay empty; checked server-side). */
function Honeypot() {
  return (
    <div aria-hidden="true" className="hidden">
      <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

function Shell({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-900/5 p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-navy mb-4">{icon}{title}</h2>
      {children}
    </section>
  );
}

function useSubmit(action: (fd: FormData) => Promise<FormResult>, eventName = "lead_submit") {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setState("sending");
    const r = await action(new FormData(e.currentTarget));
    if (r.ok) { setState("done"); trackEvent(eventName); } else { setState("error"); setError(r.error); }
  };
  return { state, error, onSubmit };
}

const doneBox = (msg: string) => (
  <div className="flex gap-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 text-sm" role="status">
    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" /><p>{msg}</p>
  </div>
);
const errBox = (error: string) => <p className="rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm" role="alert">{error}</p>;

export function ViewingForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const { state, error, onSubmit } = useSubmit(fd => submitViewing(propertyId, propertyTitle, fd), "viewing_request");
  return (
    <Shell title="Request a Viewing" icon={<CalendarClock className="w-5 h-5 text-gold-dark" />}>
      {state === "done" ? doneBox("Thank you — your viewing request has been sent. The agent will call you to confirm a time.") : (
        <form onSubmit={onSubmit} className="space-y-3">
          <Honeypot />
          <p className="text-sm text-slate-500">This sends a request — your viewing is confirmed once the agent calls you back.</p>
          {state === "error" && errBox(error)}
          <div><label htmlFor="v-name" className={label}>Your name *</label><input id="v-name" name="name" required autoComplete="name" className={input} /></div>
          <div><label htmlFor="v-phone" className={label}>Phone / WhatsApp *</label><input id="v-phone" name="phone" required type="tel" autoComplete="tel" className={input} /></div>
          <div><label htmlFor="v-email" className={label}>Email (optional)</label><input id="v-email" name="email" type="email" autoComplete="email" className={input} /></div>
          <div><label htmlFor="v-date" className={label}>Preferred date &amp; time *</label><input id="v-date" name="dateTime" required type="datetime-local" className={input} /></div>
          <div><label htmlFor="v-msg" className={label}>Message</label><textarea id="v-msg" name="message" rows={3} className={input} placeholder="Anything the agent should know?" /></div>
          <button disabled={state === "sending"} className="w-full btn-primary font-bold py-3 rounded-lg disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Request Viewing"}
          </button>
        </form>
      )}
    </Shell>
  );
}

export function EnquiryForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const { state, error, onSubmit } = useSubmit(fd => submitEnquiry(propertyId, propertyTitle, fd), "property_enquiry");
  return (
    <Shell title="Send an Enquiry" icon={<Send className="w-5 h-5 text-gold-dark" />}>
      {state === "done" ? doneBox("Thank you — your enquiry has been sent. We’ll be in touch shortly.") : (
        <form onSubmit={onSubmit} className="space-y-3">
          <Honeypot />
          {state === "error" && errBox(error)}
          <div><label htmlFor="e-name" className={label}>Your name *</label><input id="e-name" name="name" required autoComplete="name" className={input} /></div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div><label htmlFor="e-phone" className={label}>Phone *</label><input id="e-phone" name="phone" required type="tel" autoComplete="tel" className={input} /></div>
            <div><label htmlFor="e-email" className={label}>Email</label><input id="e-email" name="email" type="email" autoComplete="email" className={input} /></div>
          </div>
          <div><label htmlFor="e-msg" className={label}>Message *</label><textarea id="e-msg" name="message" required rows={4} className={input} defaultValue={`Hello, I'm interested in ${propertyTitle}. Please contact me.`} /></div>
          <button disabled={state === "sending"} className="w-full btn-outline font-bold py-3 rounded-lg transition disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Send Enquiry"}
          </button>
        </form>
      )}
    </Shell>
  );
}

export function SellForm({ defaultIntent = "selling" }: { defaultIntent?: "selling" | "letting" }) {
  const { state, error, onSubmit } = useSubmit(submitSell, "property_assessment");
  const [intent, setIntent] = useState<"selling" | "letting">(defaultIntent);
  if (state === "done") return doneBox("Thank you — your request has been received. An agent will call you to arrange a free property assessment.");
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      <div>
        <h3 className="font-serif text-xl font-bold text-navy">{intent === "selling" ? "Looking to sell?" : "Looking for a tenant?"}</h3>
        <p className="text-sm text-slate-500 mt-1">{intent === "selling" ? "Receive professional guidance on presenting and marketing your property." : "Tell us about your rental and let us assist you in identifying prospective tenants."}</p>
      </div>
      {state === "error" && errBox(error)}
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="s-name" className={label}>Name *</label><input id="s-name" name="name" required autoComplete="name" className={input} /></div>
        <div><label htmlFor="s-phone" className={label}>Phone *</label><input id="s-phone" name="phone" required type="tel" autoComplete="tel" className={input} /></div>
      </div>
      <div><label htmlFor="s-email" className={label}>Email</label><input id="s-email" name="email" type="email" autoComplete="email" className={input} /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="s-loc" className={label}>Property location *</label><input id="s-loc" name="location" required placeholder="e.g. Eros, Windhoek" className={input} /></div>
        <div><label htmlFor="s-type" className={label}>Property type</label>
          <Select id="s-type" name="propertyType" defaultValue="House" buttonClassName={input}
            options={PROPERTY_TYPES.map(t => ({ value: t, label: t }))} />
        </div>
      </div>
      <fieldset>
        <legend className={label}>Selling or letting?</legend>
        <div className="flex gap-2">
          {(["selling", "letting"] as const).map(v => (
            <label key={v} className="flex-1">
              <input type="radio" name="intent" value={v} checked={intent === v} onChange={() => setIntent(v)} className="peer sr-only" />
              <span className="block text-center rounded-lg border border-slate-300 py-2.5 text-sm font-semibold capitalize peer-checked:bg-navy peer-checked:text-white peer-checked:border-navy cursor-pointer">{v}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div><label htmlFor="s-price" className={label}>{intent === "letting" ? "Expected monthly rental (optional)" : "Approximate asking price (optional)"}</label><input id="s-price" name="askingPrice" inputMode="decimal" placeholder="N$" className={input} /></div>
      <div><label htmlFor="s-msg" className={label}>Message</label><textarea id="s-msg" name="message" rows={4} className={input} placeholder="Tell us about the property…" /></div>
      <button disabled={state === "sending"} className="w-full inline-flex justify-center items-center gap-2 btn-primary font-bold py-3.5 rounded-lg disabled:opacity-60">
        <ClipboardCheck className="w-5 h-5" /> {state === "sending" ? "Sending…" : intent === "letting" ? "Register Your Rental" : "Request Property Assessment"}
      </button>
      <p className="text-xs text-slate-500">We’ll only use your details to contact you about this property. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
    </form>
  );
}

export function ManagementForm() {
  const { state, error, onSubmit } = useSubmit(submitManagement, "management_enquiry");
  if (state === "done") return doneBox("Thank you — your management enquiry has been received. We’ll call you to discuss how we can help.");
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {state === "error" && errBox(error)}
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="m-name" className={label}>Name *</label><input id="m-name" name="name" required autoComplete="name" className={input} /></div>
        <div><label htmlFor="m-phone" className={label}>Phone *</label><input id="m-phone" name="phone" required type="tel" autoComplete="tel" className={input} /></div>
      </div>
      <div><label htmlFor="m-email" className={label}>Email</label><input id="m-email" name="email" type="email" autoComplete="email" className={input} /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="m-loc" className={label}>Property location *</label><input id="m-loc" name="location" required placeholder="e.g. Eros, Windhoek" className={input} /></div>
        <div><label htmlFor="m-type" className={label}>Property type</label>
          <Select id="m-type" name="propertyType" defaultValue="House" buttonClassName={input}
            options={PROPERTY_TYPES.map(t => ({ value: t, label: t }))} />
        </div>
      </div>
      <div><label htmlFor="m-units" className={label}>Number of units</label><input id="m-units" name="units" inputMode="numeric" placeholder="e.g. 1 house, 4 flats, 6 units" className={input} /></div>
      <fieldset>
        <legend className={label}>Management services you need</legend>
        <div className="space-y-2">
          {["Tenant communication", "Rental administration", "Maintenance coordination"].map(svc => (
            <label key={svc} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" name="services" value={svc} className="w-4 h-4 accent-[#c90000]" /> {svc}
            </label>
          ))}
        </div>
      </fieldset>
      <div><label htmlFor="m-msg" className={label}>Message</label><textarea id="m-msg" name="message" rows={4} className={input} placeholder="Tell us about the property and what you need help with…" /></div>
      <button disabled={state === "sending"} className="w-full btn-primary font-bold py-3.5 rounded-lg disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Discuss Property Management"}
      </button>
      <p className="text-xs text-slate-500">We’ll only use your details to contact you about this enquiry. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
    </form>
  );
}

export function GeneralEnquiryForm({ source = "/contact" }: { source?: string }) {
  const { state, error, onSubmit } = useSubmit(fd => submitGeneralEnquiry(fd, source), "general_enquiry");
  if (state === "done") return doneBox("Thank you — your message has been sent. We’ll reply shortly.");
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Honeypot />
      {state === "error" && errBox(error)}
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="c-name" className={label}>Name *</label><input id="c-name" name="name" required className={input} /></div>
        <div><label htmlFor="c-phone" className={label}>Phone *</label><input id="c-phone" name="phone" required type="tel" className={input} /></div>
      </div>
      <div><label htmlFor="c-email" className={label}>Email</label><input id="c-email" name="email" type="email" className={input} /></div>
      <div><label htmlFor="c-msg" className={label}>Message *</label><textarea id="c-msg" name="message" required rows={5} className={input} /></div>
      <button disabled={state === "sending"} className="btn-primary font-bold px-8 py-3 rounded-lg disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
