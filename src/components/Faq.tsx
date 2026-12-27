"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "How can I search for properties on your website?",
    a: <>Tell us what you need, or browse available properties when listed. On Buy and Rent you can filter by location, property type, price range and bedrooms — every listing shows its price, suburb, status and key sizes upfront.</>,
  },
  {
    q: "How do I book a viewing?",
    a: <>Open the property page and use <strong className="text-navy">Request a Viewing</strong> with your name, phone/WhatsApp and preferred date/time. The assigned agent will call you to confirm — the request itself is not a confirmed booking.</>,
  },
  {
    q: "What does a property assessment cost?",
    a: <>Nothing. The **Request Property Assessment** on our Sell page is free and without obligation. Please note it is a market-related opinion, not a formal valuation.</>,
  },
  {
    q: "Do I need to create an account to enquire?",
    a: <>No account is needed. You can search, enquire, request a viewing or register your requirements without signing up — we only ask for the contact details needed to reply to you.</>,
  },
  {
    q: "How are pre-approved buyer details handled?",
    a: <>By email only. Your details and any uploaded pre-approval letter are sent directly to our office mailbox for matching and are <strong className="text-navy">not saved in our website database</strong>. See the <Link href="/privacy" className="underline font-semibold text-navy">Privacy Policy</Link> for details.</>,
  },
  {
    q: "I can't find what I'm looking for. Can you help?",
    a: <>Yes — use **Tell Us What You Need** and describe your budget, area and requirements. Pre-approved buyers and rental seekers can also register so we can match new listings to you first.</>,
  },
];

/** Clean minimal FAQ accordion (reference style): heading left, questions right. */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="faq-heading">
      <div>
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs flex items-center gap-2">
          <span className="inline-block w-8 h-[3px] rounded bg-gold" aria-hidden="true" /> Frequently asked
        </p>
        <h2 id="faq-heading" className="font-serif text-4xl font-semibold text-navy mt-2 leading-tight">Frequently<br />asked questions</h2>
        <p className="text-slate-600 mt-4 leading-relaxed max-w-sm">Got a question? Start here — or talk to an agent directly.</p>
        <Link href="/contact" className="btn-outline px-6 py-3 text-sm mt-6">Contact Us</Link>
      </div>
      <div className="border-t border-slate-200 self-start">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-slate-200">
              <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group">
                <span className={`font-bold text-[15px] transition sm:text-base ${isOpen ? "text-gold-dark" : "text-navy group-hover:text-gold"}`}>{f.q}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-gold" : ""}`} />
              </button>
              {isOpen && <p className="pb-6 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed animate-fade-up">{f.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
