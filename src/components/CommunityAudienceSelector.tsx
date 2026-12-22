"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { communityAudiences } from "@/lib/communityHealthPage";

export function CommunityAudienceSelector() {
  const [activeId, setActiveId] = useState<(typeof communityAudiences)[number]["id"]>(
    communityAudiences[0].id,
  );
  const active =
    communityAudiences.find((audience) => audience.id === activeId) ??
    communityAudiences[0];

  return (
    <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
      <div
        role="tablist"
        aria-label="Community health audiences"
        className="flex flex-col gap-2"
      >
        {communityAudiences.map((audience) => {
          const selected = audience.id === active.id;
          return (
            <button
              key={audience.id}
              type="button"
              role="tab"
              id={`community-audience-${audience.id}`}
              aria-selected={selected}
              aria-controls="community-audience-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(audience.id)}
              onKeyDown={(event) => {
                const index = communityAudiences.findIndex(
                  (item) => item.id === active.id,
                );
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  event.preventDefault();
                  const next =
                    communityAudiences[(index + 1) % communityAudiences.length];
                  setActiveId(next.id);
                  document
                    .getElementById(`community-audience-${next.id}`)
                    ?.focus();
                }
                if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next =
                    communityAudiences[
                      (index - 1 + communityAudiences.length) %
                        communityAudiences.length
                    ];
                  setActiveId(next.id);
                  document
                    .getElementById(`community-audience-${next.id}`)
                    ?.focus();
                }
              }}
              className={`rounded-2xl px-5 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "bg-navy text-white shadow-[0_16px_40px_rgba(2,24,72,0.18)]"
                  : "bg-white text-navy-deep ring-1 ring-navy/10 hover:bg-[#f4f7fc]"
              }`}
            >
              <span className="block font-display text-lg">{audience.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="community-audience-panel"
        aria-labelledby={`community-audience-${active.id}`}
        className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04]"
      >
        <div className="relative h-64 md:h-[22rem]">
          <Image
            src={active.image}
            alt={active.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 md:p-8">
          <h3 className="type-heading text-navy-deep">{active.label}</h3>
          <p className="mt-3 type-body text-muted">{active.body}</p>
          <ul className="mt-5 space-y-3">
            {active.capabilities.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-navy"
                  aria-hidden
                  strokeWidth={2.2}
                />
                <span className="type-body-sm text-navy-deep">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href={active.href}
              className="inline-flex text-sm font-semibold text-navy"
            >
              {active.linkLabel} →
            </Link>
            <Link
              href="/about/contact"
              className="inline-flex text-sm font-semibold text-navy"
            >
              Partner with LoveJoy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
