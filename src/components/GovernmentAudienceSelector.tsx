"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { governmentAudiences } from "@/lib/governmentPage";

export function GovernmentAudienceSelector() {
  const [activeId, setActiveId] = useState<(typeof governmentAudiences)[number]["id"]>(
    governmentAudiences[0].id,
  );
  const active =
    governmentAudiences.find((audience) => audience.id === activeId) ??
    governmentAudiences[0];

  return (
    <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
      <div
        role="tablist"
        aria-label="Public-sector audiences"
        className="flex flex-col gap-2"
      >
        {governmentAudiences.map((audience) => {
          const selected = audience.id === active.id;
          return (
            <button
              key={audience.id}
              type="button"
              role="tab"
              id={`government-audience-${audience.id}`}
              aria-selected={selected}
              aria-controls="government-audience-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(audience.id)}
              onKeyDown={(event) => {
                const index = governmentAudiences.findIndex(
                  (item) => item.id === active.id,
                );
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  event.preventDefault();
                  const next =
                    governmentAudiences[(index + 1) % governmentAudiences.length];
                  setActiveId(next.id);
                  document
                    .getElementById(`government-audience-${next.id}`)
                    ?.focus();
                }
                if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next =
                    governmentAudiences[
                      (index - 1 + governmentAudiences.length) %
                        governmentAudiences.length
                    ];
                  setActiveId(next.id);
                  document
                    .getElementById(`government-audience-${next.id}`)
                    ?.focus();
                }
              }}
              className={`rounded-2xl px-5 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "bg-gold text-navy-deep"
                  : "bg-white/8 text-white ring-1 ring-white/15 hover:bg-white/12"
              }`}
            >
              <span className="block font-display text-lg">{audience.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="government-audience-panel"
        aria-labelledby={`government-audience-${active.id}`}
        className="overflow-hidden rounded-[1.75rem] bg-white text-navy-deep shadow-[0_18px_50px_rgba(2,24,72,0.18)]"
      >
        <div className="relative h-64 md:h-[22rem]">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`object-cover ${
              active.id === "federal" ? "object-[center_18%]" : "object-center"
            }`}
          />
        </div>
        <div className="p-6 md:p-8">
          <h3 className="type-heading">{active.label}</h3>
          <p className="mt-3 type-body text-muted">{active.body}</p>
          <ul className="mt-5 space-y-3">
            {active.useCases.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-navy"
                  aria-hidden
                  strokeWidth={2.2}
                />
                <span className="type-body-sm">{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about/contact"
            className="mt-6 inline-flex text-sm font-semibold text-navy"
          >
            Explore Partnership →
          </Link>
        </div>
      </div>
    </div>
  );
}
