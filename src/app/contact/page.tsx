import type { Metadata } from "next";
import Link from "next/link";
import { GeneralEnquiryForm } from "@/components/LeadForms";
import { site, agencyWhatsapp } from "@/lib/site";
import { Phone, MessageCircle, Mail, MapPin, Clock, CalendarClock } from "lucide-react";

export const metadata: Metadata = { title: "Contact Us" };

/** Contact copy from the Brand Guide (p.4). */
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-16 grid lg:grid-cols-[380px_1fr] gap-10 items-start">
      <div>
        <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs mb-2">Contact us</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">Great moves begin with a conversation.</h1>
        <p className="text-slate-600 mt-3">Thinking about selling, searching for your next home or exploring property opportunities? Whatever stage you’re at, we’d love to hear from you. Let’s talk property. Let’s talk possibilities.</p>
        <div className="flex flex-wrap gap-2 mt-6">
          <a href={site.phoneHref} className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-5 py-3 rounded-lg"><Phone className="w-4 h-4" /> Speak to an Agent</a>
          <Link href="/buy" className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-bold px-5 py-3 rounded-lg transition"><CalendarClock className="w-4 h-4" /> Browse Properties</Link>
        </div>
        <ul className="mt-8 space-y-4 text-slate-700">
          <li className="flex gap-3"><MapPin className="w-5 h-5 text-gold shrink-0" /> {site.address}</li>
          <li><a href={site.phoneHref} className="flex gap-3 hover:text-navy"><Phone className="w-5 h-5 text-gold shrink-0" /> {site.phone}</a></li>
          <li><a href={agencyWhatsapp("Hello, I'd like to enquire about a property.")} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-navy"><MessageCircle className="w-5 h-5 text-gold shrink-0" /> WhatsApp us</a></li>
          <li><a href={`mailto:${site.email}`} className="flex gap-3 hover:text-navy"><Mail className="w-5 h-5 text-gold shrink-0" /> {site.email}</a></li>
          <li className="flex gap-3"><Clock className="w-5 h-5 text-gold shrink-0" /> {site.hours}</li>
        </ul>
      </div>
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6" aria-label="Send us a message">
        <h2 className="font-serif text-xl font-bold text-navy mb-4">Send a Message</h2>
        <GeneralEnquiryForm />
      </section>
    </div>
  );
}
