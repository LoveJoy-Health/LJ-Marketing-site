"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { InsightsLaptop } from "@/components/InsightsLaptop";
import { insightsShowcase } from "@/lib/insightsPage";

export function InsightsShowcase() {
  const [activeId, setActiveId] = useState<(typeof insightsShowcase)[number]["id"]>(
    "overview",
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active =
    insightsShowcase.find((item) => item.id === activeId) ?? insightsShowcase[0];

  function selectTab(index: number) {
    const next = insightsShowcase[index];
    if (!next) return;
    setActiveId(next.id);
    tabRefs.current[index]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Reporting views"
        className="flex flex-wrap gap-2"
      >
        {insightsShowcase.map((item, index) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              id={`insights-tab-${item.id}`}
              aria-controls="insights-panel"
              tabIndex={selected ? 0 : -1}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "bg-navy text-white"
                  : "bg-white text-navy ring-1 ring-navy/15 hover:ring-navy/40"
              }`}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  selectTab((index + 1) % insightsShowcase.length);
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  selectTab(
                    (index - 1 + insightsShowcase.length) %
                      insightsShowcase.length,
                  );
                } else if (event.key === "Home") {
                  event.preventDefault();
                  selectTab(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  selectTab(insightsShowcase.length - 1);
                }
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        id="insights-panel"
        role="tabpanel"
        aria-labelledby={`insights-tab-${active.id}`}
        className="mt-8"
      >
        <div className="relative mx-auto max-w-6xl pb-10 lg:min-h-[34rem] lg:pb-20">
          <InsightsLaptop
            src={active.image}
            alt={active.alt}
            className="relative z-10 mx-auto w-full max-w-3xl lg:ml-0 lg:mr-auto"
          />
          <div className="absolute -right-1 top-10 z-20 hidden w-[34%] max-w-[18rem] overflow-hidden rounded-[1.1rem] border border-white/80 bg-white shadow-[0_18px_40px_rgba(2,24,72,0.18)] lg:block">
            <Image
              src="/images/insights/insights-org-outcomes.png"
              alt="LoveJoy outcomes and assessment averages with Houston Clinic demonstration data"
              width={2880}
              height={1800}
              className="h-auto w-full"
            />
          </div>
          <div className="absolute -left-1 bottom-4 z-20 hidden w-[30%] max-w-[16rem] overflow-hidden rounded-[1.1rem] border border-white/80 bg-white shadow-[0_18px_40px_rgba(2,24,72,0.18)] lg:block">
            <Image
              src="/images/insights/insights-org-reports.png"
              alt="LoveJoy appointment utilization with Houston Clinic demonstration data"
              width={2880}
              height={1800}
              className="h-auto w-full"
            />
          </div>
          <div className="absolute bottom-0 right-10 z-20 hidden w-[28%] max-w-[15rem] overflow-hidden rounded-[1.1rem] border border-white/80 bg-white shadow-[0_18px_40px_rgba(2,24,72,0.18)] xl:block">
            <Image
              src="/images/insights/insights-org-programs.png"
              alt="LoveJoy program participation with Houston Clinic demonstration data"
              width={2880}
              height={1800}
              className="h-auto w-full"
            />
          </div>
        </div>
        <p className="mt-4 max-w-2xl type-body-sm text-muted">
          {active.title} · demonstration data. {active.body}
        </p>
      </div>
    </div>
  );
}
