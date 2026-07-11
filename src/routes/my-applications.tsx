import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, FileClock } from "lucide-react";

export const Route = createFileRoute("/my-applications")({
  head: () => ({ meta: [{ title: "My Applications | Raviteja Associates" }, { name: "robots", content: "noindex" }] }),
  component: MyApps,
});

const STATUS: Record<string, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning/15 text-warning-foreground" },
  under_review: { label: "Under Review", className: "bg-primary/10 text-primary" },
  approved: { label: "Approved", className: "bg-success/15 text-success" },
  rejected: { label: "Rejected", className: "bg-destructive/10 text-destructive" },
};

function MyApps() {
  const router = useRouter();
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { router.navigate({ to: "/auth" }); return; }
      const { data, error } = await supabase.from("loan_applications").select("*").order("created_at", { ascending: false });
      if (!error && data) setRows(data);
      setLoading(false);
    })();
  }, [router]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-navy">My Applications</h1>
      <p className="mt-2 text-muted-foreground">Track the status of every application you've submitted.</p>
      {loading ? (
        <div className="mt-10 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : rows.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <FileClock className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-3 text-muted-foreground">You haven't applied for a loan yet.</p>
          <Link to="/" className="mt-4 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Explore loans</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {rows.map((r) => {
            const st = STATUS[r.status] ?? STATUS.pending;
            return (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Ref {r.reference_number}</div>
                    <div className="mt-1 font-display text-lg font-semibold text-navy">{r.loan_category} — {r.bank_name}</div>
                    <div className="mt-1 text-sm text-muted-foreground">₹{Number(r.loan_amount).toLocaleString("en-IN")} • {new Date(r.created_at).toLocaleDateString()}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${st.className}`}>{st.label}</span>
                </div>
                {r.admin_notes && <div className="mt-3 rounded-md bg-surface p-3 text-sm"><span className="font-medium">Advisor note:</span> {r.admin_notes}</div>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
