import { requireAdmin } from "@/lib/auth";
import { readStore } from "@/lib/store";
import AdminNav from "@/components/AdminNav";

/** Authenticated admin shell. The login page lives outside this group so it never loops. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = readStore();
  return (
    <div>
      <AdminNav
        newEnq={s.enquiries.filter(e => e.status === "new").length}
        newView={s.viewings.filter(v => v.status === "new").length}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-16">{children}</div>
    </div>
  );
}
