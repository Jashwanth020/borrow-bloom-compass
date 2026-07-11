import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Download, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Applications | Raviteja Associates" }, { name: "robots", content: "noindex" }] }),
  component: AdminDashboard,
});

const STATUSES = ["pending", "under_review", "approved", "rejected"] as const;

function AdminDashboard() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState<null | boolean>(null);
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [filterCat, setFilterCat] = useState<string>("");
  const [selected, setSelected] = useState<any | null>(null);

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { router.navigate({ to: "/auth" }); return; }
      const { data: role } = await supabase.from("user_roles").select("role").eq("role", "admin").maybeSingle();
      if (!role) { setAuthorized(false); return; }
      setAuthorized(true);
      const { data } = await supabase.from("loan_applications").select("*").order("created_at", { ascending: false });
      setRows(data ?? []);
      setLoading(false);
    })();
  }, [router]);

  const filtered = useMemo(() => rows.filter((r) => {
    if (filterStatus && r.status !== filterStatus) return false;
    if (filterCat && r.loan_category !== filterCat) return false;
    return true;
  }), [rows, filterStatus, filterCat]);

  const categories = useMemo(() => Array.from(new Set(rows.map((r) => r.loan_category))), [rows]);

  async function updateStatus(id: string, status: string, notes?: string) {
    const { error } = await supabase.from("loan_applications").update({ status: status as any, admin_notes: notes }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Updated");
    setRows((rs) => rs.map((r) => r.id === id ? { ...r, status, admin_notes: notes ?? r.admin_notes } : r));
    if (selected?.id === id) setSelected({ ...selected, status, admin_notes: notes ?? selected.admin_notes });
  }

  async function downloadDoc(path: string, name: string) {
    const { data, error } = await supabase.storage.from("loan-documents").createSignedUrl(path, 60);
    if (error) { toast.error("Cannot generate download link"); return; }
    const a = document.createElement("a");
    a.href = data.signedUrl; a.download = name; a.click();
  }

  function exportCsv() {
    const headers = ["reference_number", "created_at", "status", "loan_category", "bank_name", "full_name", "email", "phone", "loan_amount", "monthly_income", "employment_type"];
    const csv = [headers.join(",")].concat(filtered.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(","))).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `applications-${Date.now()}.csv`; a.click();
  }

  if (authorized === null) return <div className="p-12 text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" /></div>;
  if (!authorized) return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
      <h1 className="mt-4 font-display text-2xl font-bold text-navy">Admin access required</h1>
      <p className="mt-2 text-sm text-muted-foreground">Your account doesn't have admin privileges. Ask an existing admin to grant you access.</p>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">{rows.length} total applications</p>
        </div>
        <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"><Download className="h-4 w-4" /> Export CSV</button>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
        </select>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">
          <option value="">All loan types</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {loading ? (
        <div className="mt-10 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Ref</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Loan / Bank</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Status</th><th></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-surface/50">
                  <td className="px-4 py-3 font-mono text-xs">{r.reference_number}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{r.full_name}</div>
                    <div className="text-xs text-muted-foreground">{r.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>{r.loan_category}</div>
                    <div className="text-xs text-muted-foreground">{r.bank_name}</div>
                  </td>
                  <td className="px-4 py-3">₹{Number(r.loan_amount).toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-secondary px-2 py-0.5 text-xs">{r.status}</span></td>
                  <td className="px-4 py-3 text-right"><button onClick={() => setSelected(r)} className="text-primary text-xs font-semibold hover:underline">View</button></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">No applications match.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-card p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-muted-foreground">Ref {selected.reference_number}</div>
                <h2 className="font-display text-xl font-bold text-navy">{selected.full_name}</h2>
                <div className="text-sm text-muted-foreground">{selected.loan_category} — {selected.bank_name}</div>
              </div>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Info label="Email" v={selected.email} />
              <Info label="Phone" v={selected.phone} />
              <Info label="DOB" v={selected.date_of_birth} />
              <Info label="Employment" v={selected.employment_type} />
              <Info label="Monthly income" v={selected.monthly_income ? `₹${Number(selected.monthly_income).toLocaleString("en-IN")}` : "—"} />
              <Info label="Requested" v={`₹${Number(selected.loan_amount).toLocaleString("en-IN")}`} />
              <div className="col-span-2"><Info label="Purpose" v={selected.loan_purpose} /></div>
              <div className="col-span-2"><Info label="Address" v={selected.address} /></div>
            </div>
            <div className="mt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Documents</div>
              <div className="mt-2 space-y-2">
                {(selected.documents ?? []).map((d: any) => (
                  <div key={d.path} className="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2 text-sm">
                    <div><div className="font-medium">{d.label}</div><div className="text-xs text-muted-foreground">{d.name}</div></div>
                    <button onClick={() => downloadDoc(d.path, d.name)} className="rounded-md bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground hover:bg-primary-hover">Download</button>
                  </div>
                ))}
                {(!selected.documents || selected.documents.length === 0) && <div className="text-sm text-muted-foreground">No documents.</div>}
              </div>
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Update status</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button key={s} onClick={() => updateStatus(selected.id, s, selected.admin_notes)} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${selected.status === s ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:bg-secondary"}`}>
                    {s.replace("_", " ")}
                  </button>
                ))}
              </div>
              <textarea defaultValue={selected.admin_notes ?? ""} onBlur={(e) => { if (e.target.value !== (selected.admin_notes ?? "")) updateStatus(selected.id, selected.status, e.target.value); }} placeholder="Advisor note (visible to applicant)" className="mt-3 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" rows={3} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, v }: { label: string; v: any }) {
  return (
    <div className="rounded-md bg-surface px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-medium">{v ?? "—"}</div>
    </div>
  );
}
