import { Download } from "lucide-react";

import { useState } from "react";

import { downloadText } from "@/lib/file-utils";

import { calculateLoanEmi } from "@/lib/release1-tools";



function LoanEmiWorkspace() {
  const [principal, setPrincipal] = useState(25000);
  const [annualRate, setAnnualRate] = useState(6.5);
  const [tenureMonths, setTenureMonths] = useState(36);

  const res = calculateLoanEmi({
    principal,
    annualRatePercent: annualRate,
    tenureMonths,
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
          <h2 className="text-base font-bold">Loan Parameters</h2>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Loan Principal Amount ($)
            </label>
            <input
              type="number"
              min={1}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm font-bold"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Annual Interest Rate (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step="0.1"
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Tenure (Months)
              </label>
              <input
                type="number"
                min={1}
                max={600}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold">Monthly EMI Summary</h3>
            {res.ok && (
              <button
                type="button"
                onClick={() => {
                  const lines = [
                    "Month,Payment,Principal,Interest,Remaining Balance",
                    ...res.schedule.map(
                      (r) =>
                        `${r.month},${r.payment},${r.principalPaid},${r.interestPaid},${r.remainingBalance}`,
                    ),
                  ];
                  downloadText(lines.join("\n"), "loan-amortization.csv", "text/csv;charset=utf-8");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" /> Export Schedule CSV
              </button>
            )}
          </div>
          {!res.ok ? (
            <p className="text-xs text-destructive">{res.error}</p>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
                <p className="text-[11px] font-bold uppercase">Monthly EMI</p>
                <p className="mt-1 font-mono text-xl font-extrabold">
                  ${res.monthlyEmi.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border bg-background p-4">
                <p className="text-[11px] font-semibold text-muted-foreground">Total Interest</p>
                <p className="mt-1 font-mono text-lg font-bold">
                  ${res.totalInterest.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl border bg-background p-4">
                <p className="text-[11px] font-semibold text-muted-foreground">Total Payable</p>
                <p className="mt-1 font-mono text-lg font-bold">
                  ${res.totalPayment.toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LoanEmiCalculatorWorkspace() {
  return <LoanEmiWorkspace />;
}
