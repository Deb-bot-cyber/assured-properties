import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, Mail, ArrowRight } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { readStore } from "@/lib/store";
import { whatsappLink, site } from "@/lib/site";

export async function generateStaticParams() {
  return readStore().agents.map(a => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = readStore().agents.find(x => x.id === id);
  if (!a) return { title: "Agent not found" };
  return {
    title: `${a.name} — ${a.title}`,
    description: a.bio ? a.bio.slice(0, 150) : `${a.name}, ${a.title} at Assured Properties Namibia.`,
    openGraph: a.photo ? { images: [{ url: a.photo, alt: a.name }] } : undefined,
  };
}

/** Individual shareable agent profile (Launch Brief 04). */
export default async function AgentProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = readStore();
  const agent = s.agents.find(a => a.id === id);
  if (!agent) notFound();
  const props = s.properties.filter(p => p.agentId === id && p.publication === "published" && p.status !== "sold" && p.status !== "rented");
  const isOfficeNumber = agent.phone.replace(/\s/g, "") === site.phoneHref.replace("tel:", "");
  const viewingImg = id === "agent-2" ? "/team/viewing-mandy.jpg" : id === "agent-3" ? "/team/viewing-jessica.jpg" : null;
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:text-navy">Home</Link> {" / "}
        <Link href="/about" className="hover:text-navy">About Us</Link> {" / "}
        <span className="text-navy font-medium">{agent.name}</span>
      </nav>
      <div className="grid md:grid-cols-[360px_1fr] gap-8 items-start">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 max-h-[520px] w-full">
          {agent.photo
            ? <Image src={agent.photo} alt={agent.name} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover object-top" priority />
            : <span className="grid place-items-center h-full font-serif text-6xl font-bold text-navy">{agent.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("")}</span>}
        </div>
        <div>
          <p className="text-gold font-bold tracking-[0.18em] uppercase text-xs">{agent.title}</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy mt-1">{agent.name}</h1>
          {agent.bio && <p className="text-slate-700 leading-relaxed mt-4 max-w-2xl">{agent.bio}</p>}
          {viewingImg && (
            <div className="relative aspect-[16/8] rounded-2xl overflow-hidden mt-6 max-w-2xl hidden md:block">
              <Image src={viewingImg} alt={`${agent.name.split(" ")[0]} showing clients a property`} fill sizes="700px" className="object-cover" />
            </div>
          )}
          <div className="flex flex-wrap gap-2 mt-6">
            <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-bold px-5 py-3 rounded-lg">
              <Phone className="w-4 h-4" /> {isOfficeNumber ? `Call office · ${agent.phone}` : `Call ${agent.phone}`}
            </a>
            <a href={whatsappLink(agent.whatsapp, `Hello ${agent.name.split(" ")[0]}, I'd like to enquire about a property.`)} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#178a44] hover:bg-[#12703a] text-white font-bold px-5 py-3 rounded-lg">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-2 border-2 border-navy text-navy font-bold px-5 py-3 rounded-lg hover:bg-navy hover:text-white transition">
              <Mail className="w-4 h-4" /> {agent.email}
            </a>
          </div>
          {isOfficeNumber && <p className="text-xs text-slate-400 mt-2">Office number — ask for {agent.name.split(" ")[0]}.</p>}
        </div>
      </div>

      <section className="mt-14" aria-labelledby="agent-listings">
        <h2 id="agent-listings" className="font-serif text-2xl font-bold text-navy">Active properties with {agent.name.split(" ")[0]}</h2>
        {props.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-5">
            {props.map(p => <PropertyCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 mt-5 text-center">
            <p className="text-slate-600">No active listings right now — new verified properties are added regularly.</p>
            <Link href="/requirements" className="inline-flex items-center gap-1.5 mt-3 font-bold text-gold hover:text-gold-dark">Tell us what you need <ArrowRight className="w-4 h-4" /></Link>
          </div>
        )}
      </section>
    </div>
  );
}
