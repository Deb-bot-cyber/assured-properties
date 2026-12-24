import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { loginAction } from "@/lib/actions";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Admin Sign In", robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-md px-4 py-16 pb-24">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
        <span className="grid place-items-center w-12 h-12 rounded-full bg-navy text-gold mb-4"><LockKeyhole className="w-6 h-6" /></span>
        <h1 className="font-serif text-2xl font-bold text-navy">Admin Sign In</h1>
        <p className="text-sm text-slate-500 mt-1">{site.name} management access.</p>
        {error && <p className="mt-4 rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm" role="alert">Those sign-in details weren’t recognised. Please check and try again.</p>}
        <form action={loginAction} className="space-y-4 mt-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1.5">Email</label>
            <input id="email" name="email" type="text" inputMode="email" required autoComplete="username" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-navy mb-1.5">Password</label>
            <input id="password" name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <button className="w-full bg-navy hover:bg-navy-light text-white font-bold py-3 rounded-lg">Sign In</button>
        </form>
        <p className="text-xs text-slate-400 mt-4">Authorised staff only. Access is logged and protected.</p>
        <p className="mt-3"><a href="/" className="text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-dark">← Back to website</a></p>
      </div>
    </div>
  );
}
