import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { getBank, getCategory, formatINR, type LoanCategoryId } from "@/data/loans";
import { Upload, Loader2, FileText, X } from "lucide-react";

export const Route = createFileRoute("/apply/$category/$bankId")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    const bank = getBank(params.category, params.bankId);
    if (!category || !bank) throw notFound();
    return { category, bank };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `Apply for ${loaderData?.category.title} — ${loaderData?.bank.name} | Raviteja Associates` }],
  }),
  component: ApplyPage,
});

const REQUIRED_DOCS = [
  { key: "aadhaar", label: "Aadhaar Card", required: true },
  { key: "pan", label: "PAN Card", required: true },
  { key: "photo", label: "Passport-size Photo", required: true },
  { key: "income", label: "Salary slips (last 3 months) / ITR", required: true },
  { key: "bank_statement", label: "Bank statements (last 6 months)", required: true },
  { key: "address_proof", label: "Address Proof", required: true },
  { key: "extra", label: "Additional document (property papers / vehicle quotation / admission letter)", required: false },
];

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPT = ["application/pdf", "image/jpeg", "image/png"];

const schema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().regex(/^[+0-9\s-]{7,15}$/, "Enter a valid phone number"),
  date_of_birth: z.string().min(1, "Required"),
  address: z.string().trim().min(5, "Enter your address").max(500),
  loan_amount: z.coerce.number().min(10000, "Amount must be at least ₹10,000"),
  loan_purpose: z.string().trim().min(2, "Required").max(200),
  employment_type: z.string().min(1, "Select employment type"),
  monthly_income: z.coerce.number().min(0),
});

function ApplyPage() {
  const router = useRouter();
  const { category: catId, bankId } = Route.useParams() as { category: LoanCategoryId; bankId: string };
  const category = getCategory(catId)!;
  const bank = getBank(catId, bankId)!;
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserId(data.session?.user.id ?? null);
      setUserEmail(data.session?.user.email ?? "");
    });
  }, []);

  const onFileChange = (key: string, f: File | null) => {
    if (f) {
      if (!ACCEPT.includes(f.type)) { toast.error(`${f.name}: only PDF, JPG, PNG allowed`); return; }
      if (f.size > MAX_SIZE) { toast.error(`${f.name}: max 5 MB`); return; }
    }
    setFiles((s) => ({ ...s, [key]: f }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const err: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { err[i.path[0] as string] = i.message; });
      setErrors(err);
      toast.error("Please fix the highlighted fields");
      return;
    }
    for (const d of REQUIRED_DOCS) {
      if (d.required && !files[d.key]) {
        toast.error(`Please upload: ${d.label}`);
        return;
      }
    }
    setSubmitting(true);
    try {
      const appId = crypto.randomUUID();
      const uploaded: { key: string; label: string; path: string; name: string }[] = [];
      for (const d of REQUIRED_DOCS) {
        const f = files[d.key];
        if (!f) continue;
        const ext = f.name.split(".").pop();
        const path = `${appId}/${d.key}-${Date.now()}.${ext}`;
        const { error: upErr } = await supabase.storage.from("loan-documents").upload(path, f, { upsert: false });
        if (upErr) throw upErr;
        uploaded.push({ key: d.key, label: d.label, path, name: f.name });
      }
      const { data, error } = await supabase.from("loan_applications").insert({
        id: appId,
        user_id: userId,
        loan_category: category.title,
        bank_id: bank.id,
        bank_name: bank.name,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        date_of_birth: parsed.data.date_of_birth,
        address: parsed.data.address,
        loan_amount: parsed.data.loan_amount,
        loan_purpose: parsed.data.loan_purpose,
        employment_type: parsed.data.employment_type,
        monthly_income: parsed.data.monthly_income,
        documents: uploaded,
      }).select("reference_number").single();
      if (error) throw error;
      toast.success("Application submitted!");
      router.navigate({ to: "/application-success/$ref", params: { ref: data.reference_number } });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message ?? "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center gap-4 border-b border-border pb-6">
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-navy text-navy-foreground font-display text-xs font-bold">{bank.logoInitials}</div>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{category.title} application</div>
            <div className="font-display text-xl font-semibold text-navy">{bank.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">
              {bank.interestMin.toFixed(2)}%–{bank.interestMax.toFixed(2)}% • up to {formatINR(bank.loanMax)}
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-8">
          <section>
            <h3 className="font-display text-lg font-semibold text-navy">Personal details</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="full_name" error={errors.full_name} />
              <Field label="Email" name="email" type="email" defaultValue={userEmail} error={errors.email} />
              <Field label="Phone number" name="phone" error={errors.phone} />
              <Field label="Date of birth" name="date_of_birth" type="date" error={errors.date_of_birth} />
              <div className="sm:col-span-2">
                <Field label="Address" name="address" error={errors.address} textarea />
              </div>
            </div>
          </section>

          <section>
            <h3 className="font-display text-lg font-semibold text-navy">Loan details</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label={`Loan amount required (${formatINR(bank.loanMin)}–${formatINR(bank.loanMax)})`} name="loan_amount" type="number" error={errors.loan_amount} />
              <Field label="Purpose of loan" name="loan_purpose" error={errors.loan_purpose} />
              <div>
                <label className="text-sm font-medium">Employment type</label>
                <select name="employment_type" className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="Salaried">Salaried</option>
                  <option value="Self-employed">Self-employed</option>
                  <option value="Business owner">Business owner</option>
                  <option value="Student">Student</option>
                  <option value="Other">Other</option>
                </select>
                {errors.employment_type && <p className="mt-1 text-xs text-destructive">{errors.employment_type}</p>}
              </div>
              <Field label="Monthly income (₹)" name="monthly_income" type="number" error={errors.monthly_income} />
            </div>
          </section>

          <section>
            <h3 className="font-display text-lg font-semibold text-navy">Documents</h3>
            <p className="mt-1 text-sm text-muted-foreground">Upload PDF, JPG or PNG files. Max 5 MB per file. Documents are stored securely and accessed only by our verified team.</p>
            <div className="mt-4 space-y-3">
              {REQUIRED_DOCS.map((d) => (
                <FileRow key={d.key} label={d.label} required={d.required} file={files[d.key] ?? null} onChange={(f) => onFileChange(d.key, f)} />
              ))}
            </div>
          </section>

          <div className="border-t border-border pt-6">
            <button disabled={submitting} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60 sm:w-auto">
              {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</> : "Submit application"}
            </button>
            <p className="mt-3 text-xs text-muted-foreground">By submitting, you consent to Raviteja Associates and the selected lender contacting you to process this application.</p>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", error, textarea, defaultValue }: { label: string; name: string; type?: string; error?: string; textarea?: boolean; defaultValue?: string }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      {textarea ? (
        <textarea name={name} rows={3} defaultValue={defaultValue} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
      ) : (
        <input name={name} type={type} defaultValue={defaultValue} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
      )}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function FileRow({ label, required, file, onChange }: { label: string; required: boolean; file: File | null; onChange: (f: File | null) => void }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm">
          <div className="font-medium">{label} {required && <span className="text-destructive">*</span>}</div>
          {file && <div className="mt-1 text-xs text-muted-foreground flex items-center gap-1"><FileText className="h-3 w-3" /> {file.name} ({(file.size / 1024).toFixed(0)} KB)</div>}
        </div>
        <div className="flex items-center gap-2">
          {file && <button type="button" onClick={() => onChange(null)} className="rounded p-1 text-muted-foreground hover:text-destructive" aria-label="Remove"><X className="h-4 w-4" /></button>}
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium hover:bg-secondary">
            <Upload className="h-3.5 w-3.5" /> {file ? "Change" : "Upload"}
            <input type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" onChange={(e) => onChange(e.target.files?.[0] ?? null)} />
          </label>
        </div>
      </div>
    </div>
  );
}
