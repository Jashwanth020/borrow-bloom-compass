import { createFileRoute, Link } from "@tanstack/react-router";
import { loanCategories, formatINR } from "@/data/loans";
import { EMICalculator } from "@/components/site/EMICalculator";
import { ArrowRight, ShieldCheck, Zap, BadgeCheck, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/")({ component: Landing });

function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-surface via-background to-accent/40" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> RBI-registered lender network
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl lg:text-6xl">
              Find the Right Loan<br />for Your Needs.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Compare interest rates from India's top banks and NBFCs. Apply online in minutes with paperless document upload — we handle the rest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/loans/$category" params={{ category: "home" }} className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover transition-colors">
                Explore loans <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#calculator" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary transition-colors">
                Calculate EMI
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6">
              <Stat label="Partner banks" value="20+" />
              <Stat label="Loans disbursed" value="₹450 Cr" />
              <Stat label="Happy customers" value="12,000+" />
            </div>
          </div>
          <div id="calculator" className="lg:pl-8">
            <EMICalculator />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Loan categories</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">Choose the loan that fits you</h2>
          <p className="mt-3 text-muted-foreground">Handpicked lender options across five loan types — with transparent rates and eligibility.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loanCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy">{cat.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{cat.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                    {formatINR(cat.minAmount)} – {formatINR(cat.maxAmount)}
                  </span>
                </div>
                <Link to="/loans/$category" params={{ category: cat.id }} className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors">
                  Explore Banks <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Why Raviteja Associates</h2>
            <p className="mt-3 text-muted-foreground">A consultancy that puts your interests first — from comparison to disbursal.</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Feature icon={TrendingUp} title="Best rates" text="We negotiate on your behalf across 20+ partner banks and NBFCs." />
            <Feature icon={Zap} title="Fast approvals" text="Digital paperwork, real-time status updates, and quick disbursals." />
            <Feature icon={ShieldCheck} title="Secure & private" text="Bank-grade encryption for your sensitive KYC documents." />
            <Feature icon={BadgeCheck} title="Zero hidden fees" text="No consultancy charge for standard applications. Ever." />
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-navy">{value}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function Feature({ icon: Icon, title, text }: { icon: any; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <h3 className="mt-4 font-display font-semibold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
