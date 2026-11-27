import { useState } from "react";

import { calculateSalaryBreakdown, type SalaryPayPeriod } from "@/lib/release1-tools";



export function SalaryCalculatorWorkspace() {
  const [amount, setAmount] = useState(95000);
  const [period, setPeriod] = useState<SalaryPayPeriod>("annual");
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [weeksPerYear, setWeeksPerYear] = useState(52);
  const [taxRatePercent, setTaxRatePercent] = useState(22);
  const [retirementPercent, setRetirementPercent] = useState(5);

  const res = calculateSalaryBreakdown({
    amount,
    period,
    hoursPerWeek,
    daysPerWeek,
    weeksPerYear,
    taxRatePercent,
    retirementPercent,
  });

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
          <h2 className="text-base font-bold">Gross Pay & Schedule Assumptions</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Pay Amount ($)
              </label>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Pay Frequency
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as SalaryPayPeriod)}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 text-xs font-semibold"
              >
                <option value="annual">Annual</option>
                <option value="monthly">Monthly</option>
                <option value="biweekly">Biweekly</option>
                <option value="weekly">Weekly</option>
                <option value="daily">Daily</option>
                <option value="hourly">Hourly</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground">
                Hours / Week
              </label>
              <input
                type="number"
                min={1}
                max={168}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground">
                Effect. Tax (%)
              </label>
              <input
                type="number"
                min={0}
                max={90}
                value={taxRatePercent}
                onChange={(e) => setTaxRatePercent(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground">
                Retirement (%)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={retirementPercent}
                onChange={(e) => setRetirementPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Assumes {daysPerWeek} workdays/week and {weeksPerYear} paid weeks/year with
            user-configured flat effective tax/deduction rates.
          </p>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-3 lg:col-span-6">
          <h3 className="text-base font-bold">Gross vs. Estimated Net Pay</h3>
          {res.ok && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="py-2">Period</th>
                    <th className="py-2 text-right">Gross Pay</th>
                    <th className="py-2 text-right">Est. Net Take-Home</th>
                  </tr>
                </thead>
                <tbody className="divide-y font-mono">
                  {(
                    [
                      ["annual", "Annual"],
                      ["monthly", "Monthly"],
                      ["biweekly", "Biweekly"],
                      ["weekly", "Weekly"],
                      ["daily", "Daily"],
                      ["hourly", "Hourly"],
                    ] as const
                  ).map(([k, label]) => (
                    <tr key={k}>
                      <td className="py-2 font-sans font-semibold">{label}</td>
                      <td className="py-2 text-right">${res.periods[k].gross.toLocaleString()}</td>
                      <td className="py-2 text-right font-bold text-foreground">
                        ${res.periods[k].net.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}