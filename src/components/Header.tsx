"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";

/** Navbar: Buy · Rent · Sell · Property Management · About Us · [Contact Us button] */
const links = [
  { href: "/buy", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/sell", label: "Sell" },
  { href: "/management", label: "Property Management" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => pathname.startsWith(href);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-navy shadow-[0_2px_0_0_#c90000,0_6px_24px_rgba(8,18,43,0.08)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between h-[84px]">
        <Link href="/" className="shrink-0" aria-label={`${site.name} — home`}>
          <Image src="/logo.png" alt="Assured Properties — Quality Assured" width={1179} height={625} priority
            className="h-14 sm:h-[68px] w-auto" />
        </Link>
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
          {links.map(l => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={`px-2.5 xl:px-3 py-2 text-sm font-semibold transition whitespace-nowrap ${active(l.href) ? "text-gold underline decoration-gold decoration-2 underline-offset-8" : "text-navy hover:text-gold"}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact"
            className={`ml-3 px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-md shadow-red-900/20 transition hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap ${pathname.startsWith("/contact") ? "bg-gold-dark" : "bg-gradient-to-r from-[#e00000] to-gold-dark hover:brightness-110"}`}>
            Contact Us
          </Link>
        </nav>
        <button className="lg:hidden p-2 -mr-2 text-navy" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1" aria-label="Mobile">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`block px-3 py-2.5 rounded-md font-semibold ${active(l.href) ? "bg-sand text-gold" : "text-navy"}`}>
              {l.label}
            </Link>
          ))}
          <div className="pt-2 pb-1">
            <Link href="/contact" onClick={() => setOpen(false)}
              className="w-full btn-primary py-3">
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
