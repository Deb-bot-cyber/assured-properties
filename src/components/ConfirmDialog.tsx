"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AlertTriangle, Megaphone } from "lucide-react";

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Red destructive styling for irreversible actions (delete). */
  destructive?: boolean;
}

type ConfirmFn = (opts: ConfirmOptions) => Promise<boolean>;
const Ctx = createContext<ConfirmFn>(async () => false);
export const useConfirm = () => useContext(Ctx);

/**
 * Branded confirmation modal replacing native confirm() popups.
 * Usage: const ask = useConfirm(); if (await ask({ title, message, destructive: true })) ...
 * Safe defaults: focus starts on Cancel, Escape/backdrop cancels.
 */
export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ opts: ConfirmOptions; resolve: (v: boolean) => void } | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const ask = useCallback<ConfirmFn>((opts) => new Promise(resolve => setState({ opts, resolve })), []);
  const close = useCallback((v: boolean) => {
    setState(s => { s?.resolve(v); return null; });
  }, []);

  useEffect(() => {
    if (!state) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, close]);

  const opts = state?.opts;
  return (
    <Ctx.Provider value={ask}>
      {children}
      {opts && (
        <div className="fixed inset-0 z-[80] bg-navy-dark/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={e => { if (e.target === e.currentTarget) close(false); }}>
          <div className="animate-fade-up bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby={opts.message ? "confirm-message" : undefined}>
            <div className="flex items-start gap-4">
              <span className={`grid place-items-center w-12 h-12 rounded-full shrink-0 ${opts.destructive ? "bg-red-50 text-gold" : "bg-sand text-navy"}`}>
                {opts.destructive ? <AlertTriangle className="w-6 h-6" /> : <Megaphone className="w-6 h-6" />}
              </span>
              <div className="min-w-0">
                <h2 id="confirm-title" className="font-serif text-xl font-bold text-navy">{opts.title}</h2>
                {opts.message && <p id="confirm-message" className="text-sm text-slate-600 mt-1.5 leading-relaxed">{opts.message}</p>}
              </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 mt-6">
              <button ref={cancelRef} type="button" onClick={() => close(false)}
                className="px-5 py-2.5 rounded-lg border-2 border-slate-200 text-sm font-bold text-slate-700 hover:border-navy hover:text-navy transition">
                {opts.cancelLabel ?? "Cancel"}
              </button>
              <button type="button" onClick={() => close(true)}
                className="px-5 py-2.5 rounded-lg text-sm font-bold text-white shadow-sm transition bg-gold hover:bg-gold-dark">
                {opts.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
