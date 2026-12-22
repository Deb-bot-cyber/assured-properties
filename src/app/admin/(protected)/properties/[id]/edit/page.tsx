import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyForm from "@/components/PropertyForm";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Edit Property", robots: { index: false, follow: false } };

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = readStore();
  const p = s.properties.find(x => x.id === id);
  if (!p) notFound();
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-navy mb-1">Edit Property</h1>
      <p className="text-slate-500 text-sm mb-6">Currently: {p.publication} · {p.status}. Publishing makes it visible on the public website.</p>
      <PropertyForm agents={s.agents} initial={p} />
    </div>
  );
}
