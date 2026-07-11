import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { banksByCategory, getCategory, formatINR, type LoanCategoryId } from "@/data/loans";
import { EMICalculator } from "@/components/site/EMICalculator";
import { ArrowRight, Building2, Percent, Wallet, CalendarClock, FileText, UserCheck } from "lucide-react";

export const Route = createFileRoute("/loans/$category")({
  loader: ({ params }) => {
    const cat = getCategory(params.category);
    if (!cat) throw notFound();
    return { category: cat };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.category.title ?? "Loans"} — Compare Banks | Raviteja Associates` },
      { name: "description", content: loaderData?.category.description ?? "Compare loan offers from top Indian banks." },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category: cat } = Route.useParams() as { category: LoanCategoryId };
  const category = getCategory(cat)!;
  const [sortBy, setSortBy] = useState<"rate" | "amount">("rate");
  const banks = useMemo(() => {
    const list = [...(banksByCategory[cat] ?? [])];
    if (sortBy === "rate") list.sort((a, b) => a.interestMin - b.interestMin);
    else list.sort((a, b) => b.loanMax - a.loanMax);
    return list;
  }, [cat, sortBy]);

  const Icon = category.icon;

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <nav className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-1">/</span> Loans <span className="mx-1">/</span>
            <span className="text-foreground">{category.title}</span>
          </nav>
          <div className="mt-4 flex items-start gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">{category.title}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">{category.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-navy">{banks.length} lenders available</h2>
              <div className="flex items-center gap-2 text-sm">
                <label className="text-muted-foreground">Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">
                  <option value="rate">Lowest interest rate</option>
                  <option value="amount">Highest loan amount</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              {banks.map((b) => (
                <div key={b.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="grid h-14 w-14 place-items-center rounded-xl bg-navy text-navy-foreground font-display text-xs font-bold">
                        {b.logoInitials}
                      </div>
                      <div>
                        <div className="font-display text-lg font-semibold text-navy">{b.name}</div>
                        <div className="mt-1 flex items-center gap-1.5 text-sm text-primary font-medium">
                          <Percent className="h-3.5 w-3.5" /> {b.interestMin.toFixed(2)}% – {b.interestMax.toFixed(2)}% p.a.
                        </div>
                      </div>
                    </div>
                    <Link to="/apply/$category/$bankId" params={{ category: cat, bankId: b.id }}
                      className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm md:grid-cols-4">
                    <Cell icon={Wallet} label="Loan amount" value={`${formatINR(b.loanMin)} – ${formatINR(b.loanMax)}`} />
                    <Cell icon={CalendarClock} label="Tenure" value={`${b.tenureMinMonths / 12}–${b.tenureMaxMonths / 12} yrs`} />
                    <Cell icon={FileText} label="Processing fee" value={b.processingFee} />
                    <Cell icon={UserCheck} label="Eligibility" value={`Age ${b.eligibility.ageMin}–${b.eligibility.ageMax}${b.eligibility.creditScore ? `, CIBIL ${b.eligibility.creditScore}+` : ""}`} />
                  </div>
                  <div className="mt-4 sm:hidden">
                    <Link to="/apply/$category/$bankId" params={{ category: cat, bankId: b.id }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <EMICalculator defaultAmount={Math.min(category.maxAmount, 2500000)} defaultRate={banks[0]?.interestMin ?? 9} defaultTenureMonths={cat === "home" ? 240 : 60} maxAmount={category.maxAmount} />
          </aside>
        </div>
      </section>
    </div>
  );
}

function Cell({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div className="mt-1 font-medium">{value}</div>
    </div>
  );
}
