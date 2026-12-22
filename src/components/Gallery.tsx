"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PropertyImage } from "@/lib/types";

export default function Gallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const valid = images.filter(i => i.url);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  if (!valid.length) return <div className="aspect-[16/10] bg-slate-200 grid place-items-center text-slate-500 rounded-2xl">No photographs yet</div>;
  const go = (d: number) => setIndex(i => (i + d + valid.length) % valid.length);
  return (
    <div>
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 select-none"
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}>
        <Image key={valid[index].url} src={valid[index].url} alt={valid[index].alt || title} fill priority sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />
        {valid.length > 1 && <>
          <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronRight className="w-6 h-6" /></button>
          <span className="absolute bottom-3 right-3 bg-black/55 text-white text-xs font-medium px-2.5 py-1 rounded-full">{index + 1} / {valid.length}</span>
        </>}
      </div>
      {valid.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          {valid.map((im, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`} aria-current={i === index}
              className={`relative w-20 h-14 sm:w-24 sm:h-16 shrink-0 rounded-lg overflow-hidden ring-2 ${i === index ? "ring-gold" : "ring-transparent opacity-70 hover:opacity-100"}`}>
              <Image src={im.url} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
