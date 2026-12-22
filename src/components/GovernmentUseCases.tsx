"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { governmentUseCases } from "@/lib/governmentPage";

function UseCaseVisual({
  item,
}: {
  item: (typeof governmentUseCases)[number];
}) {
  if (item.kind === "phone") {
    return (
      <div className="flex justify-center bg-navy-soft py-8">
        <div className="w-40 overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep">
          <div className="relative aspect-[1206/2622] overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="160px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (item.kind === "brand") {
    return (
      <div className="flex min-h-[18rem] items-center justify-center bg-navy px-8 py-10 text-center">
        <div>
          <Image
            src={item.image}
            alt={item.alt}
            width={120}
            height={84}
            className="mx-auto h-16 w-auto"
          />
          <p className="mt-4 font-display text-2xl text-white">Osiris</p>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            Assistive technology for reflection and next steps. Osiris does not
            replace clinical care or emergency services.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={item.image}
      alt={item.alt}
      width={1100}
      height={680}
      className={`w-full object-cover ${
        item.kind === "product" ? "h-[18rem] object-top md:h-[22rem]" : "h-[18rem] md:h-[22rem]"
      }`}
    />
  );
}

export function GovernmentUseCases() {
  const [activeId, setActiveId] = useState<(typeof governmentUseCases)[number]["id"]>(
    governmentUseCases[0].id,
  );
  const active =
    governmentUseCases.find((item) => item.id === activeId) ??
    governmentUseCases[0];

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
      <div
        role="tablist"
        aria-label="Potential program applications"
        className="flex flex-col gap-2"
      >
        {governmentUseCases.map((item) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`government-usecase-${item.id}`}
              aria-selected={selected}
              aria-controls="government-usecase-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              className={`rounded-2xl px-5 py-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "bg-navy text-white"
                  : "bg-white text-navy-deep ring-1 ring-navy/10 hover:bg-[#f4f7fc]"
              }`}
            >
              <span className="block font-display text-lg">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="government-usecase-panel"
        aria-labelledby={`government-usecase-${active.id}`}
        className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04]"
      >
        <UseCaseVisual item={active} />
        <div className="p-6 md:p-8">
          <p className="type-eyebrow text-navy">Potential application</p>
          <h3 className="mt-2 type-heading text-navy-deep">{active.label}</h3>
          <p className="mt-3 type-body text-muted">{active.scenario}</p>
          <ul className="mt-5 space-y-3">
            {active.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-3">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-navy"
                  aria-hidden
                  strokeWidth={2.2}
                />
                <span className="type-body-sm text-navy-deep">{capability}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about/contact"
            className="mt-6 inline-flex text-sm font-semibold text-navy"
          >
            Discuss this use case →
          </Link>
        </div>
      </div>
    </div>
  );
}
