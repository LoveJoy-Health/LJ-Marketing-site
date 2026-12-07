import type { ReactNode } from "react";
import type { FunnelBar, MockRow, StatusTone } from "@/components/home-v2/data";

const toneClass: Record<StatusTone, string> = {
  blue: "bg-[#3f63e0]",
  amber: "bg-[#ff9f43]",
  green: "bg-[#37c997]",
  yellow: "bg-gold",
  purple: "bg-[#9a7bff]",
};

export function StatusDot({
  tone,
  className = "mt-1.5",
}: {
  tone: StatusTone;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${toneClass[tone]} ${className}`}
    />
  );
}

export function V2Section({
  id,
  tone = "page",
  children,
  className = "",
}: {
  id?: string;
  tone?: "page" | "mist";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 px-3 py-[72px] md:px-4 md:py-[120px] ${
        tone === "mist" ? "bg-navy-soft" : "bg-background"
      } ${className}`}
    >
      <div className="site-container">{children}</div>
    </section>
  );
}

export function PhoneMock({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[34px] border-[6px] border-navy bg-white p-4 text-navy shadow-[0_16px_40px_rgba(2,24,72,0.18)]">
      {children}
    </div>
  );
}

export function MockList({
  rows,
  surface = "light",
}: {
  rows: readonly MockRow[];
  surface?: "light" | "dark";
}) {
  const dark = surface === "dark";
  return (
    <ul className="space-y-2">
      {rows.map((row) => (
        <li
          key={`${row.title}-${row.meta}`}
          className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm ${
            dark
              ? "border border-white/15 bg-white/[0.07]"
              : "border border-border bg-background"
          }`}
        >
          <StatusDot tone={row.tone} />
          <span className={`min-w-0 flex-1 font-medium ${dark ? "text-white" : "text-navy-deep"}`}>
            {row.title}
          </span>
          <span className={`shrink-0 text-xs ${dark ? "text-white/70" : "text-muted"}`}>
            {row.meta}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SampleBars({
  bars,
  surface = "light",
}: {
  bars: readonly FunnelBar[];
  surface?: "light" | "dark";
}) {
  const dark = surface === "dark";
  return (
    <div className="space-y-3">
      {bars.map((bar) => (
        <div key={bar.label}>
          <div
            className={`mb-1 flex justify-between text-xs font-medium ${
              dark ? "text-white/80" : "text-navy"
            }`}
          >
            <span>{bar.label}</span>
            <span>{bar.width}%</span>
          </div>
          <div
            className={`h-2 overflow-hidden rounded-full ${
              dark ? "bg-white/15" : "bg-navy-soft"
            }`}
          >
            <div
              className="h-full rounded-full bg-gold"
              style={{ width: `${bar.width}%` }}
            />
          </div>
        </div>
      ))}
      <p className={`text-xs ${dark ? "text-white/70" : "text-muted"}`}>
        Sample data
      </p>
    </div>
  );
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="bg-navy-atmosphere relative overflow-hidden rounded-[2.5rem] px-5 py-8 text-white md:px-10 md:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#3f63e0]/35 blur-3xl"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
