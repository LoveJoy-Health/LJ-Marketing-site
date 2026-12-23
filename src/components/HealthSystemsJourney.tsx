"use client";

import Image from "next/image";
import { useState } from "react";
import { healthSystemsJourney } from "@/lib/healthSystemsPage";

function JourneyVisual({
  item,
}: {
  item: (typeof healthSystemsJourney)[number];
}) {
  if (item.kind === "phone") {
    return (
      <div className="flex justify-center bg-navy-soft py-8">
        <div className="w-44 overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.28)]">
          <div className="relative aspect-[1206/2622] overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="176px"
              className="object-cover object-top"
            />
          </div>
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

export function HealthSystemsJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = healthSystemsJourney[activeIndex];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Illustrative patient journey"
        className="hidden items-stretch gap-2 lg:flex"
      >
        {healthSystemsJourney.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <div key={item.step} className="flex min-w-0 flex-1 items-center gap-2">
              <button
                type="button"
                role="tab"
                id={`health-systems-journey-${item.step}`}
                aria-selected={selected}
                aria-controls="health-systems-journey-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    const next = (index + 1) % healthSystemsJourney.length;
                    setActiveIndex(next);
                    document
                      .getElementById(
                        `health-systems-journey-${healthSystemsJourney[next].step}`,
                      )
                      ?.focus();
                  }
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    const next =
                      (index - 1 + healthSystemsJourney.length) %
                      healthSystemsJourney.length;
                    setActiveIndex(next);
                    document
                      .getElementById(
                        `health-systems-journey-${healthSystemsJourney[next].step}`,
                      )
                      ?.focus();
                  }
                }}
                className={`min-h-[5.5rem] w-full rounded-2xl px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  selected
                    ? "bg-navy text-white"
                    : "bg-white text-navy-deep ring-1 ring-navy/10 hover:bg-[#f4f7fc]"
                }`}
              >
                <span className="block text-[11px] font-semibold tracking-[0.16em]">
                  {item.step}
                </span>
                <span className="mt-1 block text-sm font-semibold leading-5">
                  {item.title}
                </span>
              </button>
              {index < healthSystemsJourney.length - 1 ? (
                <span aria-hidden className="hidden text-gold xl:inline">
                  →
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="health-systems-journey-panel"
        aria-labelledby={`health-systems-journey-${active.step}`}
        className="mt-6 hidden overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04] lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      >
        <JourneyVisual item={active} />
        <div className="flex flex-col justify-center p-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-navy">
            Illustrative step {active.step}
          </p>
          <h3 className="mt-2 type-heading text-navy-deep">{active.title}</h3>
          <p className="mt-3 type-body text-muted">{active.body}</p>
        </div>
      </div>

      <ol className="relative space-y-6 lg:hidden">
        <span
          aria-hidden
          className="absolute bottom-8 left-4 top-8 w-px bg-navy/15"
        />
        {healthSystemsJourney.map((item) => (
          <li
            key={item.step}
            className="relative overflow-hidden rounded-[1.5rem] bg-white shadow-[0_12px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04]"
          >
            <JourneyVisual item={item} />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                Illustrative step {item.step}
              </p>
              <h3 className="mt-2 font-display text-2xl text-navy-deep">
                {item.title}
              </h3>
              <p className="mt-3 type-body-sm text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
