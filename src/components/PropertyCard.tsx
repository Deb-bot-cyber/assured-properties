import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, Ruler, MapPin, ArrowRight } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatPrice, publicStatusLabel } from "@/lib/format";
import { NON_RESIDENTIAL_TYPES } from "@/lib/site";

/** Brand Guide: red for key actions and status labels; navy for structure. */
const badge: Record<string, string> = {
  available: "bg-gold", "under-offer": "bg-navy", sold: "bg-slate-700", rented: "bg-slate-700",
};

export default function PropertyCard({ p, variant = "button" }: { p: Property; variant?: "button" | "link" }) {
  const cover = p.images.find(i => i.url)?.url ?? "";
  const residential = !NON_RESIDENTIAL_TYPES.includes(p.type);
  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition duration-300 flex flex-col">
      <Link href={`/properties/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100" aria-label={`View ${p.title}`}>
        {cover ? (
          <Image src={cover} alt={p.images[0]?.alt || p.title} fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover group-hover:scale-105 transition duration-500" />
        ) : (
          <span className="grid place-items-center h-full text-slate-400 text-sm">No photograph yet</span>
        )}
        <span className={`absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full ${badge[p.status]}`}>
          {publicStatusLabel(p.status, p.listingType)}
        </span>
        <span className="absolute top-3 right-3 bg-white/92 text-navy text-xs font-bold px-2.5 py-1 rounded-full">
          {p.listingType === "buy" ? "For Sale" : "To Rent"}
        </span>
      </Link>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="font-serif font-bold text-navy leading-snug line-clamp-2">
          <Link href={`/properties/${p.slug}`} className="after:absolute after:inset-0 hover:text-gold transition">
            {p.title}
          </Link>
        </h3>
        <p className="font-serif text-2xl font-bold text-navy">
          {formatPrice(p.price)}{p.listingType === "rent" && <span className="text-sm font-sans font-medium text-slate-500"> /month</span>}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-slate-600"><MapPin className="w-4 h-4 shrink-0 text-gold" /> {p.location} · {p.type}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 pt-1">
          {residential && p.bedrooms > 0 && <span className="inline-flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-navy" /> {p.bedrooms}</span>}
          {p.bathrooms > 0 && <span className="inline-flex items-center gap-1.5"><Bath className="w-4 h-4 text-navy" /> {p.bathrooms}</span>}
          {p.floorSize > 0 && <span className="inline-flex items-center gap-1.5"><Ruler className="w-4 h-4 text-navy" /> {p.floorSize} m²</span>}
        </div>
        {variant === "link" ? (
          <span className="relative z-10 mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-bold text-navy transition group-hover:text-gold group-hover:gap-2.5 pointer-events-none">
            View property <ArrowRight className="w-4 h-4" />
          </span>
        ) : (
          <Link href={`/properties/${p.slug}`} className="relative z-10 mt-auto pt-3">
            <span className="w-full btn-primary py-2.5">View Property</span>
          </Link>
        )}
      </div>
    </article>
  );
}
