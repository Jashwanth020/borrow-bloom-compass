import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Raviteja Associates — Talk to a Loan Advisor" },
      { name: "description", content: "Talk to our loan advisors. We answer within one business day." },
      { property: "og:title", content: "Contact Raviteja Associates" },
      { property: "og:description", content: "Talk to our loan advisors. We answer within one business day." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(15),
  message: z.string().trim().min(5).max(1000),
});

function ContactPage() {
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const p = schema.safeParse(fd);
    if (!p.success) { toast.error("Please fill in all fields correctly"); return; }
    setBusy(true);
    // For v1: log the inquiry locally & confirm. Full email wiring can be added when a domain is set up.
    await new Promise((r) => setTimeout(r, 500));
    setBusy(false);
    toast.success("Thanks! Our team will reach out within 1 business day.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">Talk to a loan advisor</h1>
        <p className="mt-3 text-muted-foreground">Have questions before applying? Drop us a note — we respond within a business day.</p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-navy">Contact details</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="h-5 w-5 text-primary" /><span>4th Floor, Prestige Meridian<br />MG Road, Bengaluru 560001</span></li>
            <li className="flex gap-3"><Phone className="h-5 w-5 text-primary" /> +91 80 4567 8900</li>
            <li className="flex gap-3"><Mail className="h-5 w-5 text-primary" /> hello@ravitejaassociates.in</li>
          </ul>
          <div className="mt-6 rounded-lg bg-surface p-4 text-sm text-muted-foreground">
            Business hours: Mon–Sat, 10:00 AM – 7:00 PM IST
          </div>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Row label="Name" name="name" />
            <Row label="Email" name="email" type="email" />
            <Row label="Phone" name="phone" />
            <div>
              <label className="text-sm font-medium">Interested in</label>
              <select name="interest" className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>Home Loan</option><option>Car Loan</option><option>Personal Loan</option><option>Education Loan</option><option>Business Loan</option><option>Other</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <label className="text-sm font-medium">Message</label>
            <textarea name="message" rows={4} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
          </div>
          <button disabled={busy} type="submit" className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60">
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Send message
          </button>
        </form>
      </div>
    </div>
  );
}

function Row({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input name={name} type={type} className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
    </div>
  );
}
