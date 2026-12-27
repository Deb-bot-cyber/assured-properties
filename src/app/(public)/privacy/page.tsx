import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="w-full px-5 sm:px-[60px] lg:px-[80px] py-10 pb-16">
      <div className="max-w-3xl mx-auto">
      <h1 className="font-serif text-3xl font-bold text-navy">Privacy Policy</h1>
      <div className="mt-5 space-y-4 text-slate-700 leading-relaxed">
        <p>This policy explains what personal information {site.name} collects through this website and how we use it. We do not require an account to use this website.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Ordinary enquiries, viewing requests and owner forms</h2>
        <p>When you send a general enquiry, a property enquiry, a viewing request, a Sell Your Property assessment request, or a Property Management enquiry, we save the details you provide — your name, phone number, email address (where given), the property involved, and your message — so an agent can follow up. These records are visible only to authorised Assured Properties staff in our admin system. We may also send the assigned agent a notification email containing your enquiry.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Pre-approved buyer &amp; rental-seeker registrations (email-only)</h2>
        <p>Your details — and any uploaded pre-approval letter — are sent to Assured Properties by email for property matching and follow-up, and are <strong>not saved in our website database</strong>, admin dashboard or website file storage. Authorised staff handle the information under this policy. The email service provider may retain messages and attachments even if the website does not; access is restricted to designated staff. We do not ask for ID documents, bank statements or account details during initial registration — please redact ID numbers, account numbers and other details that are not needed from any uploaded letter. If you give permission to contact a previous landlord for a reference, we will use only the information needed for that check, follow up outside the website, and prepare any reference report privately — it records findings only and is not a guarantee of rent or conduct.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Property alerts and promotions</h2>
        <p>Sending ongoing property alerts or promotions is optional and requires your separate permission when you register. You can stop alerts at any time by replying to the message or contacting us at {site.email}.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Analytics</h2>
        <p>If analytics is enabled on this website, it records anonymous usage events only (for example, that an enquiry form was submitted or a WhatsApp/call button was tapped). Your name, phone number, email address and message content are never sent to analytics.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">How we use your information</h2>
        <p>We use your details solely to respond to your enquiry, arrange viewings, match properties to your requirements, and — for sellers and landlords — to prepare a property assessment or discuss management. We do not sell your personal information.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Your choices</h2>
        <p>Write to {site.email} to ask what information we hold about you, or to request its correction or deletion. We’ll respond within a reasonable time.</p>

        <h2 className="font-serif text-xl font-bold text-navy pt-3">Contact</h2>
        <p>{site.name}, {site.address}. {site.phone} · {site.email}</p>
      </div>
      </div>
    </div>
  );
}
