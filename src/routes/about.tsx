import { createFileRoute, Link } from "@tanstack/react-router";
import { Landmark, HeartHandshake, ShieldCheck, Target } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Raviteja Associates — India's Trusted Loan Consultancy" },
      { name: "description", content: "Raviteja Associates connects borrowers with 20+ RBI-registered banks and NBFCs across five loan categories." },
      { property: "og:title", content: "About Raviteja Associates" },
      { property: "og:description", content: "India's trusted loan consultancy connecting borrowers with 20+ banks and NBFCs." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"><Landmark className="h-3.5 w-3.5" /> Est. 2019</div>
        <h1 className="mt-4 font-display text-4xl font-bold text-navy">A consultancy built on trust and transparency.</h1>
        <p className="mt-4 text-muted-foreground">Raviteja Associates started with a simple goal: help Indians access the right loan without the paperwork nightmare. Today, we work with 20+ RBI-registered banks and NBFCs to help thousands of borrowers every year — from first-time homebuyers to growing MSMEs.</p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <Card icon={Target} title="Our mission" text="Match every borrower with the best-fit lender — quickly, transparently, and without hidden fees." />
        <Card icon={HeartHandshake} title="What we do" text="From EMI planning to document assembly and follow-up with the bank, we handle every step for you." />
        <Card icon={ShieldCheck} title="Compliance first" text="All applicant data is stored using bank-grade encryption and shared only with your chosen lender." />
      </div>
      <div className="mt-14 rounded-2xl bg-navy p-8 text-navy-foreground">
        <h2 className="font-display text-2xl font-bold">Ready to compare offers?</h2>
        <p className="mt-2 text-white/70">Browse loan categories and check indicative rates from top Indian lenders.</p>
        <Link to="/" className="mt-5 inline-flex rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Explore loans</Link>
      </div>
    </div>
  );
}

function Card({ icon: Icon, title, text }: { icon: any; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <h3 className="mt-4 font-display font-semibold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
