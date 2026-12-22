import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { site, agencyWhatsapp } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          {/* Brand Guide: navy logo belongs on white — shown in a white panel (no reversed version approved) */}
          <span className="inline-block bg-white rounded-lg px-4 py-3 mb-4">
            <Image src="/logo.png" alt="Assured Properties — Quality Assured" width={1179} height={625} className="h-16 w-auto" />
          </span>
          <p className="text-sm text-slate-400">A modern property brand. Proudly Namibian. Serious about service.</p>
          <p className="text-sm text-slate-400 mt-1">100% Namibian-owned estate agency.</p>
          <div className="flex gap-2 mt-4">
            {[{ Icon: Facebook, label: "Facebook" }, { Icon: Instagram, label: "Instagram" }, { Icon: Linkedin, label: "LinkedIn" }].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="grid place-items-center w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-white transition"><Icon className="w-4 h-4" /></a>
            ))}
          </div>
        </div>
        <nav aria-label="Properties">
          <h3 className="text-white font-bold mb-3 font-serif">Properties</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-gold-light" href="/buy">Buy</Link></li>
            <li><Link className="hover:text-gold-light" href="/rent">Rent</Link></li>
            <li><Link className="hover:text-gold-light" href="/sell">Sell Your Property</Link></li>
            <li><Link className="hover:text-gold-light" href="/management">Property Management</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="text-white font-bold mb-3 font-serif">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-gold-light" href="/about">About Us</Link></li>
            <li><Link className="hover:text-gold-light" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-gold-light" href="/privacy">Privacy Policy</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-white font-bold mb-3 font-serif">Get in touch</h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li className="flex gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold-light" /> {site.address}</li>
            <li><a className="flex gap-2 hover:text-gold-light" href={site.phoneHref}><Phone className="w-4 h-4 text-gold-light" /> {site.phone}</a></li>
            <li><a className="flex gap-2 hover:text-gold-light" href={agencyWhatsapp("Hello, I'd like to enquire about a property.")} target="_blank" rel="noreferrer"><MessageCircle className="w-4 h-4 text-gold-light" /> WhatsApp us</a></li>
            <li><a className="flex gap-2 hover:text-gold-light" href={`mailto:${site.email}`}><Mail className="w-4 h-4 text-gold-light" /> {site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 text-xs text-slate-400 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved. · {site.tagline}</span>
          <span>{site.hours}</span>
        </div>
      </div>
    </footer>
  );
}
