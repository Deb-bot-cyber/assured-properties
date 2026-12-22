import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 pb-16">
      <h1 className="font-serif text-3xl font-bold text-navy">Privacy Policy</h1>
      <div className="mt-5 space-y-4 text-slate-700 leading-relaxed">
        <p>This policy explains what personal information {site.name} collects through this website and how we use it.</p>
        <h2 className="font-serif text-xl font-bold text-navy pt-3">What we collect</h2>
        <p>When you send an enquiry, request a viewing, or ask for a property assessment, we collect the details you provide: your name, phone number, email address (where given), the property you’re interested in, and your message. We do not require an account to use this website.</p>
        <h2 className="font-serif text-xl font-bold text-navy pt-3">How we use it</h2>
        <p>We use your details solely to respond to your enquiry, arrange viewings, and — for sellers and landlords — to prepare a property assessment. We do not sell your personal information.</p>
        <h2 className="font-serif text-xl font-bold text-navy pt-3">Your choices</h2>
        <p>Write to {site.email} to ask what information we hold about you, or to request its correction or deletion. We’ll respond within a reasonable time.</p>
        <h2 className="font-serif text-xl font-bold text-navy pt-3">Contact</h2>
        <p>{site.name}, {site.address}. {site.phone} · {site.email}</p>
      </div>
    </div>
  );
}
