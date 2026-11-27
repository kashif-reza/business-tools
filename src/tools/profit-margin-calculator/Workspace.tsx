import { useState } from "react";

import { calculateProfitMargin } from "@/lib/release1-tools";



// ============================================================================
// Group 1C: Business & Finance Workspaces
// ============================================================================

function ProfitMarginWorkspace() {
  const [cost, setCost] = useState(65);
  const [revenue, setRevenue] = useState(110);
  const [targetMargin, setTargetMargin] = useState(45);

  const res = calculateProfitMargin({
    cost,
    revenue,
    targetMarginPercent: targetMargin,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
        <h2 className="text-base font-bold">Cost & Selling Price Inputs</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Unit Cost ($)
            </label>
            <input
              type="number"
              min={0}
              step="any"
              value={cost}
              onChange={(e) => setCost(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2.5 font-mono text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Selling Price / Revenue ($)
            </label>
            <input
              type="number"
              min={0.01}
              step="any"
              value={revenue}
              onChange={(e) => setRevenue(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2.5 font-mono text-sm font-bold"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted-foreground">
            Target Profit Margin (%) — Price Finder
          </label>
          <input
            type="number"
            min={0}
            max={99}
            step="any"
            value={targetMargin}
            onChange={(e) => setTargetMargin(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
          />
        </div>
      </div>

      <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-6">
        <h3 className="text-base font-bold">Margin & Markup Breakdown</h3>
        {!res.ok ? (
          <p className="text-xs text-destructive">{res.error}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-primary p-4 text-primary-foreground">
              <p className="text-xs font-bold uppercase">Gross Profit</p>
              <p className="mt-1 font-mono text-2xl font-extrabold">
                ${res.grossProfit.toFixed(2)}
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <p className="text-xs font-semibold text-muted-foreground">Gross Margin (%)</p>
              <p className="mt-1 font-mono text-2xl font-bold">{res.profitMarginPercent}%</p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <p className="text-xs font-semibold text-muted-foreground">Markup on Cost (%)</p>
              <p className="mt-1 font-mono text-xl font-bold">{res.markupPercent}%</p>
            </div>
            <div className="rounded-2xl border bg-background p-4">
              <p className="text-xs font-semibold text-muted-foreground">
                Price for {targetMargin}% Margin
              </p>
              <p className="mt-1 font-mono text-xl font-bold">
                {res.priceForTargetMargin !== null
                  ? `$${res.priceForTargetMargin.toFixed(2)}`
                  : "-"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProfitMarginCalculatorWorkspace() {
  return <ProfitMarginWorkspace />;
}
