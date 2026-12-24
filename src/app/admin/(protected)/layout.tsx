import { requireAdmin, getSessionEmail } from "@/lib/auth";
import { readStore } from "@/lib/store";
import AdminNav from "@/components/AdminNav";

/** Authenticated admin shell: navy sidebar + blank top bar (avatar + logout only), no public header/footer. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = readStore();
  const email = await getSessionEmail();
  return (
    <AdminNav
      email={email}
      newEnq={s.enquiries.filter(e => e.status === "new").length}
      newView={s.viewings.filter(v => v.status === "new").length}
    >
      {children}
    </AdminNav>
  );
}
