import { Hash, Home, Lock, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { HashRouter, Link, Route, Routes, useParams } from "react-router-dom";
import { InvoiceGeneratorWorkspace } from "./tools/invoice-generator/Workspace";
import { QuotationGeneratorWorkspace } from "./tools/quotation-generator/Workspace";
import { TaxCalculatorWorkspace } from "./tools/tax-calculator/Workspace";
import { DiscountCalculatorWorkspace } from "./tools/discount-calculator/Workspace";
import { ProfitMarginCalculatorWorkspace } from "./tools/profit-margin-calculator/Workspace";
import { LoanEmiCalculatorWorkspace } from "./tools/loan-emi-calculator/Workspace";
import { SalaryCalculatorWorkspace } from "./tools/salary-calculator/Workspace";

interface ToolDef {
  path: string;
  name: string;
  desc: string;
  icon: string;
  component: () => JSX.Element;
}

const TOOLS: ToolDef[] = [
  { path: "invoice-generator", name: "Invoice Generator", desc: "Fill in business and customer details, line items, tax, and export a PDF invoice.", icon: "ReceiptText", component: InvoiceGeneratorWorkspace },
  { path: "quotation-generator", name: "Quotation Generator", desc: "Prepare itemized price quotes with validity dates, terms, and PDF download.", icon: "FileSignature", component: QuotationGeneratorWorkspace },
  { path: "tax-calculator", name: "Tax Calculator", desc: "Calculate configurable VAT, GST, or sales tax (inclusive or exclusive).", icon: "Percent", component: TaxCalculatorWorkspace },
  { path: "discount-calculator", name: "Percentage & Discount Calculator", desc: "Compute discounts, sale savings, percentage changes, and final totals.", icon: "Sigma", component: DiscountCalculatorWorkspace },
  { path: "profit-margin-calculator", name: "Profit Margin Calculator", desc: "Calculate gross profit, profit margin %, markup %, and target selling price from cost.", icon: "TrendingUp", component: ProfitMarginCalculatorWorkspace },
  { path: "loan-emi-calculator", name: "Loan EMI Calculator", desc: "Compute monthly loan EMI, total interest, and full amortization schedule with CSV export.", icon: "Landmark", component: LoanEmiCalculatorWorkspace },
  { path: "salary-calculator", name: "Salary Calculator", desc: "Convert gross pay across annual, monthly, biweekly, weekly, and hourly rates with configurable tax & deductions.", icon: "BadgeDollarSign", component: SalaryCalculatorWorkspace },
];

function findTool(slug: string): ToolDef | undefined {
  return TOOLS.find((t) => t.path === slug);
}

function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? findTool(slug) : undefined;
  if (!tool) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Tool not found</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline">← Back to all tools</Link>
      </div>
    );
  }
  const Comp = tool.component;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <Home className="h-3 w-3" /> All Business Tools
      </Link>
      <section className="rounded-[1.75rem] border bg-card p-5 shadow-card sm:p-8">
        <div className="border-b pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Business Tools</span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{tool.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{tool.desc}</p>
        </div>
        <div className="mt-6"><Comp /></div>
      </section>
    </div>
  );
}

function HomePage() {
  const [q, setQ] = useState("");
  const filtered = q.trim()
    ? TOOLS.filter((t) =>
        t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.desc.toLowerCase().includes(q.toLowerCase())
      )
    : TOOLS;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Business Tools</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">{"7 browser-based business utilities — invoices, quotations, tax, discount, profit, EMI and salary calculators."}</p>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tools…"
          className="mx-auto mt-4 block w-full max-w-sm rounded-full border bg-card px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-foreground/20"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <Link
            key={tool.path}
            to={`/tool/${tool.path}`}
            className="flex flex-col gap-2 rounded-2xl border bg-card p-5 transition hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground text-xs">
                <Hash className="h-4 w-4" />
              </span>
              <h2 className="text-sm font-bold leading-snug">{tool.name}</h2>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{tool.desc}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-sm text-muted-foreground">
            No tools match "{q}"
          </div>
        )}
      </div>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-primary-foreground text-xs">
              <Hash className="h-4 w-4" />
            </span>
            Business Tools
          </Link>
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><ShieldCheck className="h-3 w-3" />Browser-Based</span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><Lock className="h-3 w-3" />No Uploads</span>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        {TOOLS.length} browser-only utilities — everything runs privately in your browser.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tool/:slug" element={<ToolPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
