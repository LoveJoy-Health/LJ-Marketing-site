"use client";

import { useState } from "react";
import { governmentProcurement } from "@/lib/governmentPage";

const rows = [
  { label: "Legal company name", value: governmentProcurement.legalName },
  { label: "CAGE Code", value: governmentProcurement.cage },
  { label: "UEI", value: governmentProcurement.uei },
  { label: "Organizational NPI", value: governmentProcurement.npi },
  {
    label: "Primary NAICS",
    value: `${governmentProcurement.primaryNaics} · ${governmentProcurement.primaryNaicsLabel}`,
  },
] as const;

export function GovernmentProcurement() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyValue(label: string, value: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error("clipboard-unavailable");
      }
      setCopied(label);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(field);
      setCopied(copied ? label : null);
      if (copied) window.setTimeout(() => setCopied(null), 1800);
    }
  }

  return (
    <dl className="divide-y divide-navy/10 rounded-[1.5rem] bg-white ring-1 ring-navy/10">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
              {row.label}
            </dt>
            <dd className="mt-1 font-medium text-navy-deep">{row.value}</dd>
          </div>
          <button
            type="button"
            onClick={() => copyValue(row.label, row.value)}
            className="self-start rounded-full border border-navy/15 px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-navy/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {copied === row.label ? "Copied" : "Copy"}
          </button>
        </div>
      ))}
    </dl>
  );
}
