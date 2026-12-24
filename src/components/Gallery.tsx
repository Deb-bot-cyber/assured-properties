"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { PropertyImage } from "@/lib/types";

export default function Gallery({ images, title, wide = false }: { images: PropertyImage[]; title: string; wide?: boolean }) {
  const valid = images.filter(i => i.url);
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const touchX = useRef<number | null>(null);
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") setIndex(i => (i + 1 + valid.length) % valid.length);
      if (e.key === "ArrowLeft") setIndex(i => (i - 1 + valid.length) % valid.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullscreen, valid.length]);
  if (!valid.length) return <div className="aspect-[16/10] bg-slate-200 grid place-items-center text-slate-500 rounded-2xl">No photographs yet</div>;
  const go = (d: number) => setIndex(i => (i + d + valid.length) % valid.length);
  const cur = valid[index];
  return (
    <div>
      <div className={`relative overflow-hidden bg-slate-100 select-none shadow-xl ring-1 ring-black/5 ${wide ? "rounded-3xl aspect-[16/10] lg:aspect-[21/9]" : "rounded-2xl aspect-[16/10]"}`}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}>
        <Image key={cur.url} src={cur.url} alt={cur.alt || title} fill priority sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />
        {valid.length > 1 && <>
          <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronRight className="w-6 h-6" /></button>
        </>}
        <span className="absolute bottom-3 right-14 bg-black/55 text-white text-xs font-medium px-2.5 py-1 rounded-full">{index + 1} / {valid.length}</span>
        <button onClick={() => setFullscreen(true)} aria-label="View photos full screen"
          className="absolute bottom-3 right-3 grid place-items-center w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75"><Expand className="w-4 h-4" /></button>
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
      {fullscreen && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center" role="dialog" aria-modal="true" aria-label={`${title} photo gallery`}
          onClick={() => setFullscreen(false)}>
          <button aria-label="Close gallery" className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/30 z-10"><X className="w-6 h-6" /></button>
          <div className="relative w-full h-full max-w-6xl max-h-[86vh] mx-4" onClick={e => e.stopPropagation()}>
            <Image key={cur.url} src={cur.url} alt={cur.alt || title} fill sizes="100vw" className="object-contain" />
          </div>
          {valid.length > 1 && <>
            <button aria-label="Previous photo" onClick={e => { e.stopPropagation(); go(-1); }} className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/30"><ChevronLeft className="w-6 h-6" /></button>
            <button aria-label="Next photo" onClick={e => { e.stopPropagation(); go(1); }} className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/30"><ChevronRight className="w-6 h-6" /></button>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/15 text-white text-sm px-3 py-1.5 rounded-full">{index + 1} / {valid.length}</span>
          </>}
        </div>
      )}
    </div>
  );
}
