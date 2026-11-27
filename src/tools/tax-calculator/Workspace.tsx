import { AlertCircle, Check, Copy, ShieldAlert } from "lucide-react";

import { useState } from "react";

import { calculateTaxBreakdown, CURRENCY_OPTIONS, formatMoney, type CurrencyCode, type TaxCalculationMode } from "@/lib/business-tools";



export function TaxCalculatorWorkspace() {
  const [mode, setMode] = useState<TaxCalculationMode>("exclusive");
  const [amount, setAmount] = useState<number>(1000);
  const [taxRatePercent, setTaxRatePercent] = useState<number>(15);
  const [taxLabel, setTaxLabel] = useState("VAT / GST");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [copied, setCopied] = useState(false);

  const result = calculateTaxBreakdown({
    amount,
    taxRatePercent,
    mode,
    currency,
  });

  const presetRates = [0, 5, 7.5, 10, 15, 18, 20, 25];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border bg-card p-6 shadow-card lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-foreground">Tax Configuration</h2>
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

          <div role="group" aria-label="Tax calculation mode" className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("exclusive")}
              className={`rounded-2xl border p-4 text-left transition ${
                mode === "exclusive"
                  ? "border-foreground bg-primary/25 text-foreground shadow-sm"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              <p className="text-sm font-bold text-foreground">Add Tax (Tax Exclusive)</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Start with Net price and add {taxLabel} on top.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setMode("inclusive")}
              className={`rounded-2xl border p-4 text-left transition ${
                mode === "inclusive"
                  ? "border-foreground bg-primary/25 text-foreground shadow-sm"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              <p className="text-sm font-bold text-foreground">Extract Tax (Tax Inclusive)</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Reverse-calculate Net price & tax from a Gross total.
              </p>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="tax-amount-input"
                className="block text-xs font-semibold text-muted-foreground"
              >
                {mode === "exclusive" ? "Net Amount (Before Tax)" : "Gross Amount (Including Tax)"}
              </label>
              <input
                id="tax-amount-input"
                type="number"
                min={0}
                step="any"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-4 py-2.5 font-mono text-base font-semibold"
              />
            </div>

            <div>
              <label
                htmlFor="tax-rate-input"
                className="block text-xs font-semibold text-muted-foreground"
              >
                {taxLabel} Rate (%)
              </label>
              <input
                id="tax-rate-input"
                type="number"
                min={0}
                max={100}
                step="any"
                value={taxRatePercent}
                onChange={(e) => setTaxRatePercent(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-4 py-2.5 font-mono text-base font-semibold"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-muted-foreground">
              Quick Tax Rate Presets:
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {presetRates.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTaxRatePercent(preset)}
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                    taxRatePercent === preset
                      ? "border-foreground bg-foreground text-background"
                      : "bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="tax-name-input"
              className="block text-xs font-semibold text-muted-foreground"
            >
              Custom Tax Label
            </label>
            <input
              id="tax-name-input"
              type="text"
              value={taxLabel}
              onChange={(e) => setTaxLabel(e.target.value)}
              className="mt-1 w-full rounded-xl border bg-background px-3.5 py-2 text-xs"
            />
          </div>
        </div>

        {/* Breakdown Output */}
        <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-card lg:col-span-5">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="text-base font-bold text-foreground">Tax Breakdown</h3>
            <button
              type="button"
              disabled={!result.ok}
              onClick={() => {
                if (!result.ok) return;
                const text = `Net Amount: ${formatMoney(result.netAmount, currency)}\n${taxLabel} (${taxRatePercent}%): ${formatMoney(result.taxAmount, currency)}\nGross Total: ${formatMoney(result.grossAmount, currency)}`;
                void navigator.clipboard?.writeText(text);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-muted disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden /> Copy Summary
                </>
              )}
            </button>
          </div>

          {!result.ok ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-xs text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{result.error}</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border bg-background p-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  Net Amount (Excl. {taxLabel})
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                  {formatMoney(result.netAmount, currency)}
                </p>
              </div>

              <div className="rounded-2xl border bg-background p-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  {taxLabel} ({taxRatePercent}%)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                  {formatMoney(result.taxAmount, currency)}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Represents {result.effectiveTaxSharePercent}% of the gross total
                </p>
              </div>

              <div className="rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider opacity-85">
                  Gross Total (Incl. {taxLabel})
                </p>
                <p className="mt-1 font-mono text-3xl font-extrabold">
                  {formatMoney(result.grossAmount, currency)}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-2xl bg-muted/60 p-3.5 text-[11px] text-muted-foreground">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              <strong>Estimation Notice:</strong> Results are mathematical estimates for general
              planning and do not constitute formal tax, accounting, or legal advice. Currency
              selection formats symbols only (not live FX rates).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}