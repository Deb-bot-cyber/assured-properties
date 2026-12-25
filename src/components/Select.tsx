"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption { value: string; label: string }

interface Props {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: SelectOption[];
  variant?: "dark" | "light";
  buttonClassName?: string;
  ariaLabel?: string;
}

/**
 * Branded custom dropdown replacing native <select> popups.
 * - White rounded panel, shadow, check on the selected option, red hover/selected states
 * - Closes on outside click / Escape / selection; Arrow keys + Enter supported
 * - Controlled (value+onChange) or uncontrolled (name+defaultValue, submits via hidden input)
 */
export default function Select({ id, name, value, defaultValue = "", onChange, options, variant = "light", buttonClassName = "", ariaLabel }: Props) {
  const controlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = controlled ? value : internal;
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const selected = options.find(o => o.value === current);
  const selectedIndex = Math.max(0, options.findIndex(o => o.value === current));

  useEffect(() => {
    if (!open) return;
    setActive(selectedIndex);
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const choose = (v: string) => {
    if (!controlled) setInternal(v);
    onChange?.(v);
    setOpen(false);
    btnRef.current?.focus();
  };

  const openMenu = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    // Flip above the button when there isn't room for the panel below (max-h-64 = 256px + margins).
    setFlipped(!!rect && window.innerHeight - rect.bottom < 300);
    setOpen(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault(); openMenu(); return;
    }
    if (!open) return;
    if (e.key === "Escape") { setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive(i => Math.min(options.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(i => Math.max(0, i - 1)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const o = options[active]; if (o) choose(o.value); }
  };

  const base = variant === "dark"
    ? "text-white"
    : "text-ink";

  return (
    <div ref={rootRef} className="relative min-w-0 w-full">
      {name && <input type="hidden" name={name} value={current} />}
      <button ref={btnRef} type="button" id={id} aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel}
        onClick={() => (open ? setOpen(false) : openMenu())} onKeyDown={onKeyDown}
        className={`w-full flex items-center gap-1 ${base} focus:outline-none ${buttonClassName}`}>
        <span className="truncate flex-1 text-left">{selected?.label ?? current}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""} ${variant === "dark" ? "text-slate-300" : "text-slate-400"}`} />
      </button>
      {open && (
        <ul role="listbox" aria-labelledby={id} className={`absolute left-0 z-50 w-full min-w-44 max-w-72 max-h-64 overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-slate-900/25 ring-1 ring-slate-200 p-1.5 animate-menu-in ${flipped ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"}`}>
          {options.map((o, i) => {
            const isSel = o.value === current;
            const isActive = i === active;
            return (
              <li key={o.value || "__empty"}>
                <button type="button" role="option" aria-selected={isSel}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(o.value)}
                  className={`w-full flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition ${isSel ? "bg-red-50 font-bold text-gold-dark" : isActive ? "bg-sand text-navy" : "text-slate-700"}`}>
                  <span className="flex-1 truncate">{o.label}</span>
                  {isSel && <Check className="w-4 h-4 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
