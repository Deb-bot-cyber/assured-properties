import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Analytics from "@/components/Analytics";

/** Public chrome (header/footer/floating actions) — full-width layout, no framed sheet. Admin routes do not inherit this. */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 pt-[72px] sm:pt-20">{children}</main>
      <Footer />
      <FloatingActions />
      <Analytics />
    </>
  );
}
