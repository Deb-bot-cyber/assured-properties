import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Analytics from "@/components/Analytics";

/**
 * Public chrome on a centred white "sheet" over a warm-grey backdrop
 * (clean minimal reference direction). Admin routes keep their own shell.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#e8e8e6]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1152px] flex-col border-x border-slate-200 bg-white shadow-[0_0_50px_rgba(15,23,42,0.08)]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <FloatingActions />
      <Analytics />
    </div>
  );
}
