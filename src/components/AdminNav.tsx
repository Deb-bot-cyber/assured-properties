"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Building2, Mail, CalendarClock, ChartColumn, LogOut } from "lucide-react";
import { logoutAction } from "@/lib/actions";

const links = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { href: "/admin/properties", label: "Properties", Icon: Building2, exact: false },
  { href: "/admin/enquiries", label: "Enquiries & Sell Leads", Icon: Mail, exact: false },
  { href: "/admin/viewings", label: "Viewing Requests", Icon: CalendarClock, exact: false },
  { href: "/admin/demand", label: "Demand Figures", Icon: ChartColumn, exact: false },
];

export default function AdminNav({ newEnq = 0, newView = 0 }: { newEnq?: number; newView?: number }) {
  const pathname = usePathname();
  const badge = (href: string) => href.includes("enquiries") ? newEnq : href.includes("viewings") ? newView : 0;
  return (
    <div className="bg-navy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center gap-1 overflow-x-auto py-2">
        {links.map(({ href, label, Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          const count = badge(href);
          return (
            <Link key={href} href={href} className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition ${active ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>
              <Icon className="w-4 h-4" /> {label}
              {count > 0 && <span className="bg-gold text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full">{count}</span>}
            </Link>
          );
        })}
        <form action={logoutAction} className="ml-auto shrink-0">
          <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white">
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
