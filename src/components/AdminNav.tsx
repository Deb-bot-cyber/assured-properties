"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Building2, Mail, CalendarClock, ChartColumn, Settings, LogOut, Lock, Menu, X,
} from "lucide-react";
import { logoutAction } from "@/lib/actions";
import { ConfirmProvider } from "@/components/ConfirmDialog";

/** Admin sidebar per Launch Brief Appendix 05: Overview · Listings · Ordinary enquiries · Viewing requests · Demand figures · Settings. */
const links = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard, exact: true, badgeKey: "" },
  { href: "/admin/properties", label: "Listings", Icon: Building2, exact: false, badgeKey: "" },
  { href: "/admin/enquiries", label: "Ordinary enquiries", Icon: Mail, exact: false, badgeKey: "enq" },
  { href: "/admin/viewings", label: "Viewing requests", Icon: CalendarClock, exact: false, badgeKey: "view" },
  { href: "/admin/demand", label: "Demand figures", Icon: ChartColumn, exact: false, badgeKey: "" },
  { href: "/admin/settings", label: "Settings", Icon: Settings, exact: false, badgeKey: "" },
];

export default function AdminNav({ newEnq = 0, newView = 0, email = "", children }: {
  newEnq?: number; newView?: number; email?: string; children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const badge = (key: string) => key === "enq" ? newEnq : key === "view" ? newView : 0;
  const initials = (email.split("@")[0].replace(/[^a-z]/gi, "").slice(0, 2) || "A").toUpperCase();
  const displayName = email.split("@")[0].replace(/[._-]+/g, " ").trim().replace(/\b\w/g, c => c.toUpperCase()) || "Admin";

  const NavLinks = () => (
    <nav className="space-y-1" aria-label="Admin">
      {links.map(({ href, label, Icon, exact, badgeKey }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        const count = badge(badgeKey);
        return (
          <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${active ? "bg-white/15 text-white shadow-inner" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>
            <Icon className="w-5 h-5 shrink-0" />
            <span className="flex-1">{label}</span>
            {count > 0 && <span className="bg-gold text-white text-[11px] font-bold px-2 py-0.5 rounded-full">{count}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const SidebarBody = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-5 pb-2">
        <span className="block bg-white rounded-xl px-4 py-3">
          <Image src="/logo.png" alt="Assured Properties — Quality Assured" width={1179} height={625} className="h-16 w-auto mx-auto" />
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <NavLinks />
      </div>
      <div className="px-4 pb-5 pt-3 border-t border-white/10">
        <p className="flex items-center gap-2 text-xs text-slate-400"><Lock className="w-3.5 h-3.5" /> Manager access only</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-navy-dark border-r border-white/10 z-40" aria-label="Admin sidebar">
        <SidebarBody />
      </aside>

      {/* Content column with blank top bar: avatar + logout only */}
      <div className="lg:pl-64 flex flex-col min-h-screen bg-white">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 h-16 flex items-center gap-3 px-4 sm:px-6">
          <button onClick={() => setOpen(true)} aria-label="Open admin menu" aria-expanded={open} className="lg:hidden p-2 -ml-2 text-navy">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1" aria-hidden="true" />
          <span className="grid place-items-center w-10 h-10 rounded-full bg-navy text-white text-sm font-bold ring-2 ring-gold/50 shrink-0" aria-hidden="true">{initials}</span>
          <span className="hidden sm:block leading-tight min-w-0">
            <span className="block text-sm font-bold text-navy truncate max-w-44">{displayName}</span>
            <span className="block text-xs text-slate-400 truncate max-w-44">{email}</span>
          </span>
          <form action={logoutAction}>
            <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border-2 border-slate-200 text-sm font-bold text-navy hover:border-navy/40 hover:text-navy-dark transition">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </form>
        </header>
        <main className="flex-1 w-full px-3 sm:px-5 lg:px-6 py-5 sm:py-6 pb-10">
          <ConfirmProvider>{children}</ConfirmProvider>
        </main>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Admin menu">
          <div className="flex-1 bg-black/60 min-w-8" onClick={() => setOpen(false)} />
          <aside className="w-72 max-w-[85vw] bg-navy-dark h-full relative">
            <button onClick={() => setOpen(false)} aria-label="Close admin menu" className="absolute top-3 right-3 p-2 text-slate-300 hover:text-white z-10">
              <X className="w-6 h-6" />
            </button>
            <SidebarBody />
          </aside>
        </div>
      )}
    </>
  );
}
