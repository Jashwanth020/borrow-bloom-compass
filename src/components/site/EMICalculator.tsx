import { useMemo, useState } from "react";
import { calculateEMI } from "@/data/loans";

interface Props {
  defaultAmount?: number;
  defaultRate?: number;
  defaultTenureMonths?: number;
  maxAmount?: number;
}

export function EMICalculator({ defaultAmount = 2500000, defaultRate = 9, defaultTenureMonths = 240, maxAmount = 100000000 }: Props) {
  const [amount, setAmount] = useState(defaultAmount);
  const [rate, setRate] = useState(defaultRate);
  const [months, setMonths] = useState(defaultTenureMonths);

  const { emi, total, interest } = useMemo(() => {
    const emiVal = calculateEMI(amount, rate, months);
    const totalVal = emiVal * months;
    return { emi: emiVal, total: totalVal, interest: totalVal - amount };
  }, [amount, rate, months]);

  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-display text-lg font-semibold text-navy">EMI Calculator</h3>
      <p className="mt-1 text-sm text-muted-foreground">Estimate your monthly payment instantly.</p>
      <div className="mt-6 grid gap-5">
        <div>
          <div className="flex justify-between text-sm">
            <label className="font-medium">Loan amount</label>
            <span className="font-semibold text-primary">{fmt(amount)}</span>
          </div>
          <input type="range" min={50000} max={maxAmount} step={50000} value={amount} onChange={(e) => setAmount(+e.target.value)} className="mt-2 w-full accent-[color:var(--primary)]" />
        </div>
        <div>
          <div className="flex justify-between text-sm">
            <label className="font-medium">Interest rate (p.a.)</label>
            <span className="font-semibold text-primary">{rate.toFixed(2)}%</span>
          </div>
          <input type="range" min={6} max={30} step={0.05} value={rate} onChange={(e) => setRate(+e.target.value)} className="mt-2 w-full accent-[color:var(--primary)]" />
        </div>
        <div>
          <div className="flex justify-between text-sm">
            <label className="font-medium">Tenure</label>
            <span className="font-semibold text-primary">{months} months ({(months / 12).toFixed(1)} yrs)</span>
          </div>
          <input type="range" min={6} max={360} step={6} value={months} onChange={(e) => setMonths(+e.target.value)} className="mt-2 w-full accent-[color:var(--primary)]" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl bg-surface p-4 text-center">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Monthly EMI</div>
          <div className="mt-1 font-display text-lg font-bold text-navy">{fmt(emi)}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total interest</div>
          <div className="mt-1 font-display text-lg font-bold text-navy">{fmt(interest)}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total payable</div>
          <div className="mt-1 font-display text-lg font-bold text-navy">{fmt(total)}</div>
        </div>
      </div>
    </div>
  );
}
