import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import AdminNav from "@/components/AdminNav";

/** Authenticated admin shell — navy sidebar (desktop) / drawer (mobile) per Launch Brief Appendix 05. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = readStore();
  return (
    <div className="lg:min-h-screen lg:bg-sand">
      <AdminNav
        newEnq={s.enquiries.filter(e => e.status === "new").length}
        newView={s.viewings.filter(v => v.status === "new").length}
      />
      <div className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 pb-16">{children}</div>
      </div>
    </div>
  );
}
