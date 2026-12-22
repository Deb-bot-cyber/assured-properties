import type { Metadata } from "next";
import PropertyForm from "@/components/PropertyForm";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Add Property", robots: { index: false, follow: false } };

export default function NewPropertyPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy mb-1">Add Property</h1>
      <p className="text-slate-500 text-sm mb-6">Save as a draft first if you’re still waiting for photographs.</p>
      <PropertyForm agents={readStore().agents} />
    </div>
  );
}
