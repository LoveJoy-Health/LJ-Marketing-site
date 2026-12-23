"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { healthSystemsAudiences } from "@/lib/healthSystemsPage";

export function HealthSystemsAudienceSelector() {
  const [activeId, setActiveId] = useState<(typeof healthSystemsAudiences)[number]["id"]>(
    healthSystemsAudiences[0].id,
  );
  const active =
    healthSystemsAudiences.find((audience) => audience.id === activeId) ??
    healthSystemsAudiences[0];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Health system and clinic audiences"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"
      >
        {healthSystemsAudiences.map((audience) => {
          const selected = audience.id === active.id;
          return (
            <button
              key={audience.id}
              type="button"
              role="tab"
              id={`health-systems-audience-${audience.id}`}
              aria-selected={selected}
              aria-controls="health-systems-audience-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(audience.id)}
              onKeyDown={(event) => {
                const index = healthSystemsAudiences.findIndex(
                  (item) => item.id === active.id,
                );
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  event.preventDefault();
                  const next =
                    healthSystemsAudiences[
                      (index + 1) % healthSystemsAudiences.length
                    ];
                  setActiveId(next.id);
                  document
                    .getElementById(`health-systems-audience-${next.id}`)
                    ?.focus();
                }
                if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next =
                    healthSystemsAudiences[
                      (index - 1 + healthSystemsAudiences.length) %
                        healthSystemsAudiences.length
                    ];
                  setActiveId(next.id);
                  document
                    .getElementById(`health-systems-audience-${next.id}`)
                    ?.focus();
                }
              }}
              className={`overflow-hidden rounded-[1.35rem] text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "ring-2 ring-navy shadow-[0_16px_36px_rgba(2,24,72,0.14)]"
                  : "ring-1 ring-navy/10 hover:ring-navy/25"
              }`}
            >
              <span className="relative block h-36">
                <Image
                  src={audience.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 18vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </span>
              <span
                className={`block px-4 py-3 font-display text-base ${
                  selected ? "bg-navy text-white" : "bg-white text-navy-deep"
                }`}
              >
                {audience.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="health-systems-audience-panel"
        aria-labelledby={`health-systems-audience-${active.id}`}
        className="mt-6 grid overflow-hidden rounded-[1.75rem] bg-white text-navy-deep shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
      >
        <div className="relative min-h-[18rem] lg:min-h-[24rem]">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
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
            Partner with LoveJoy →
          </Link>
        </div>
      </div>
    </div>
  );
}
