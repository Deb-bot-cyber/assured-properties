import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Instagram, Linkedin } from "lucide-react";
import { site, agencyWhatsapp } from "@/lib/site";

/** Light editorial footer (clean modern direction): link columns, contact block, giant watermark wordmark. */
export default function Footer() {
  const col = "text-sm text-slate-500 hover:text-gold transition";
  return (
    <footer className="bg-white border-t border-slate-200 overflow-hidden">
      <div className="w-full px-5 sm:px-[60px] lg:px-[80px] pt-12 grid gap-10 md:grid-cols-4">
        <div>
          <Image src="/logo.png" alt="Assured Properties — Quality Assured" width={1179} height={625} className="h-16 w-auto" />
          <p className="text-sm text-slate-500 mt-4 leading-relaxed">A modern property brand. Proudly Namibian. Serious about service.</p>
          <p className="text-sm text-slate-500 mt-1">100% Namibian-owned estate agency.</p>
          <div className="flex gap-2 mt-4">
            {[
              { Icon: Instagram, label: "Assured Properties on Instagram", href: site.social.instagram },
              { Icon: Linkedin, label: "Assured Properties on LinkedIn", href: site.social.linkedin },
            ].map(({ Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid place-items-center w-9 h-9 rounded-full border border-slate-300 text-navy transition hover:bg-navy hover:text-white hover:border-navy">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Properties">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy mb-4">Properties</h3>
          <ul className="space-y-2.5">
            <li><Link className={col} href="/buy">Buy a Home</Link></li>
            <li><Link className={col} href="/rent">Rent a Home</Link></li>
            <li><Link className={col} href="/sell">Sell Your Property</Link></li>
            <li><Link className={col} href="/management">Property Management</Link></li>
            <li><Link className={col} href="/demand">Buyer &amp; Tenant Demand</Link></li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy mb-4">Company</h3>
          <ul className="space-y-2.5">
            <li><Link className={col} href="/about">About Us</Link></li>
            <li><Link className={col} href="/about">Our Agents</Link></li>
            <li><Link className={col} href="/contact">Contact Us</Link></li>
            <li><Link className={col} href="/privacy">Privacy Policy</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-navy mb-4">Get in touch</h3>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li className="flex gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gold" /> {site.address}</li>
            <li><a className="flex gap-2 hover:text-gold transition" href={site.phoneHref}><Phone className="w-4 h-4 text-gold shrink-0" /> {site.phone}</a></li>
            <li><a className="flex gap-2 hover:text-gold transition" href={agencyWhatsapp("Hello, I'd like to enquire about a property.")} target="_blank" rel="noreferrer"><MessageCircle className="w-4 h-4 text-gold shrink-0" /> WhatsApp us</a></li>
            <li><a className="flex gap-2 hover:text-gold transition" href={`mailto:${site.email}`}><Mail className="w-4 h-4 text-gold shrink-0" /> {site.email}</a></li>
          </ul>
          <p className="text-xs text-slate-400 mt-4">{site.hours}</p>
        </div>
      </div>
      <div className="w-full px-5 sm:px-[60px] lg:px-[80px] mt-10 select-none overflow-hidden" aria-hidden="true">
        <p className="font-serif font-bold text-[19vw] lg:text-[11rem] leading-[0.85] text-navy/[0.06] text-center tracking-tight -mb-[0.23em]">ASSURED</p>
      </div>
      <div className="border-t border-slate-200">
        <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-4 text-xs text-slate-400 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved. · {site.tagline}</span>
          <span className="flex items-center gap-2">
            <Link href="/privacy" className="hover:text-gold transition">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/contact" className="hover:text-gold transition">Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
