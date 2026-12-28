"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";

/** Navbar: Buy · Rent · Sell · Property Management · About Us · [Contact Us button] */
const links = [
  { href: "/", label: "Home" },
  { href: "/buy", label: "Buy" },
  { href: "/rent", label: "Rent" },
  { href: "/sell", label: "Sell or Let" },
  { href: "/management", label: "Property Management" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Transparent over the homepage hero; solid white once scrolled (and on inner pages / mobile menu open).
  const transparent = pathname === "/" && !scrolled && !open;
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${transparent ? "bg-transparent border-b border-transparent" : "bg-white/95 backdrop-blur border-b border-slate-200 shadow-[0_6px_24px_rgba(8,18,43,0.08)]"}`}>
      <div className={`w-full px-5 sm:px-[60px] lg:px-[80px] flex items-center justify-between transition-all duration-300 ${scrolled ? "h-[72px] sm:h-20" : "h-[104px] sm:h-[128px]"}`}>
        <Link href="/" className="shrink-0" aria-label={`${site.name} — home`}>
          <Image src="/logo.png" alt="Assured Properties — Quality Assured" width={1179} height={625} priority
            className={`${scrolled ? "h-12 sm:h-14" : "h-[84px] sm:h-[104px]"} w-auto transition-all duration-300`} />
        </Link>
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
          {links.map(l => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={`px-2.5 xl:px-3 py-2 text-xs font-medium transition whitespace-nowrap ${active(l.href) ? "text-navy font-bold" : transparent ? "text-navy/70 hover:text-navy" : "text-slate-500 hover:text-navy"}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact"
            className={`ml-4 px-5 py-2.5 rounded-full text-sm font-bold text-white transition hover:-translate-y-px whitespace-nowrap ${pathname.startsWith("/contact") ? "bg-gold-dark" : "bg-navy hover:bg-navy-light"}`}>
            Contact Us
          </Link>
        </nav>
        <button className={`lg:hidden p-2 -mr-2 ${transparent ? "text-navy" : "text-navy"}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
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
