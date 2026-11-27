import { AlertCircle } from "lucide-react";

import { useState } from "react";

import { calculateDiscountBreakdown, calculatePercentageChange, CURRENCY_OPTIONS, formatMoney, roundCurrency, type CurrencyCode, type DiscountMode } from "@/lib/business-tools";



export function DiscountCalculatorWorkspace() {
  const [originalPrice, setOriginalPrice] = useState<number>(240);
  const [primaryDiscountMode, setPrimaryDiscountMode] = useState<DiscountMode>("percent");
  const [primaryDiscountValue, setPrimaryDiscountValue] = useState<number>(20);
  const [extraDiscountPercent, setExtraDiscountPercent] = useState<number>(10);
  const [salesTaxPercent, setSalesTaxPercent] = useState<number>(8.5);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  // Quick Percentage Utility state
  const [pctX, setPctX] = useState<number>(15);
  const [pctY, setPctY] = useState<number>(360);
  const [changeFrom, setChangeFrom] = useState<number>(120);
  const [changeTo, setChangeTo] = useState<number>(150);

  const result = calculateDiscountBreakdown({
    originalPrice,
    primaryDiscountMode,
    primaryDiscountValue,
    extraDiscountPercent,
    salesTaxPercent,
    currency,
  });

  const pctOfValue =
    Number.isFinite(pctX) && Number.isFinite(pctY) ? roundCurrency((pctX / 100) * pctY, 4) : 0;
  const pctChangeRes = calculatePercentageChange(changeFrom, changeTo);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Discount Form */}
        <div className="space-y-5 rounded-3xl border bg-card p-6 shadow-card lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-foreground">
              Sale & Stacked Discount Calculator
            </h2>
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-xl border bg-background px-3 py-1.5 text-xs font-semibold"
            >
              {CURRENCY_OPTIONS.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="disc-orig-price"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Original Price
              </label>
              <input
                id="disc-orig-price"
                type="number"
                min={0}
                step="any"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-4 py-2.5 font-mono text-base font-semibold"
              />
            </div>

            <div>
              <label
                htmlFor="disc-primary-val"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Primary Discount
              </label>
              <div className="mt-1 flex gap-1.5">
                <select
                  aria-label="Primary discount mode"
                  value={primaryDiscountMode}
                  onChange={(e) =>
                    setPrimaryDiscountMode(e.target.value === "fixed" ? "fixed" : "percent")
                  }
                  className="rounded-xl border bg-background px-3 py-2.5 text-xs font-semibold"
                >
                  <option value="percent">% Off</option>
                  <option value="fixed">Fixed</option>
                </select>
                <input
                  id="disc-primary-val"
                  type="number"
                  min={0}
                  step="any"
                  value={primaryDiscountValue}
                  onChange={(e) => setPrimaryDiscountValue(Number(e.target.value))}
                  className="w-full rounded-xl border bg-background px-4 py-2.5 font-mono text-base font-semibold"
                />
              </div>
            </div>
          </div>

          {primaryDiscountMode === "percent" && (
            <div>
              <span className="block text-xs font-semibold text-muted-foreground">
                Quick Sale Presets:
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {[5, 10, 15, 20, 25, 30, 40, 50].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setPrimaryDiscountValue(pct)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                      primaryDiscountValue === pct
                        ? "border-foreground bg-foreground text-background"
                        : "bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    {pct}% Off
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="disc-extra-pct"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Additional Stacked Discount (%)
              </label>
              <input
                id="disc-extra-pct"
                type="number"
                min={0}
                max={100}
                step="any"
                value={extraDiscountPercent}
                onChange={(e) => setExtraDiscountPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="disc-tax-pct"
                className="block text-xs font-semibold text-muted-foreground"
              >
                Sales Tax on Discounted Price (%)
              </label>
              <input
                id="disc-tax-pct"
                type="number"
                min={0}
                max={100}
                step="any"
                value={salesTaxPercent}
                onChange={(e) => setSalesTaxPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
          </div>
        </div>

        {/* Discount Breakdown Card */}
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-5">
          <h3 className="border-b pb-3 text-base font-bold text-foreground">
            Savings & Final Total
          </h3>

          {!result.ok ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{result.error}</span>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border bg-background p-3.5">
                  <p className="text-xs font-semibold text-muted-foreground">Total You Save</p>
                  <p className="mt-1 font-mono text-xl font-bold text-foreground">
                    {formatMoney(result.totalSavings, currency)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Effective {result.effectiveDiscountPercent}% off
                  </p>
                </div>

                <div className="rounded-2xl border bg-background p-3.5">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Subtotal After Discounts
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-foreground">
                    {formatMoney(result.subtotalAfterDiscounts, currency)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Tax: +{formatMoney(result.taxAmount, currency)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
                <p className="text-xs font-bold uppercase tracking-wider opacity-85">
                  Final Payable Total (Incl. Tax)
                </p>
                <p className="mt-1 font-mono text-3xl font-extrabold">
                  {formatMoney(result.finalPayable, currency)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Percentage Calculators */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4">
          <h3 className="text-base font-bold text-foreground">
            Percentage of a Number (What is X% of Y?)
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Percentage (X%)
              </label>
              <input
                type="number"
                step="any"
                value={pctX}
                onChange={(e) => setPctX(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Base Value (Y)
              </label>
              <input
                type="number"
                step="any"
                value={pctY}
                onChange={(e) => setPctY(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-muted/50 p-4">
            <span className="text-xs text-muted-foreground">
              {pctX}% of {pctY} equals:
            </span>
            <p className="font-mono text-2xl font-bold text-foreground">{pctOfValue}</p>
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4">
          <h3 className="text-base font-bold text-foreground">Percentage Change (From A to B)</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                Starting Value (A)
              </label>
              <input
                type="number"
                step="any"
                value={changeFrom}
                onChange={(e) => setChangeFrom(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground">
                New Value (B)
              </label>
              <input
                type="number"
                step="any"
                value={changeTo}
                onChange={(e) => setChangeTo(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 font-mono text-sm"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-muted/50 p-4">
            {!pctChangeRes.ok ? (
              <p className="text-xs text-destructive">{pctChangeRes.error}</p>
            ) : (
              <>
                <span className="text-xs text-muted-foreground">
                  Change from {changeFrom} to {changeTo}:
                </span>
                <p className="font-mono text-2xl font-bold text-foreground">
                  {pctChangeRes.direction === "increase"
                    ? `+${pctChangeRes.percentChange}% increase`
                    : pctChangeRes.direction === "decrease"
                      ? `-${pctChangeRes.percentChange}% decrease`
                      : "0% (unchanged)"}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    (diff:{" "}
                    {pctChangeRes.difference > 0
                      ? `+${pctChangeRes.difference}`
                      : pctChangeRes.difference}
                    )
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}