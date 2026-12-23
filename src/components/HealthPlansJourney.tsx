"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BarChart3,
  ClipboardList,
  HeartHandshake,
  Search,
  Users,
} from "lucide-react";
import { healthPlansJourney } from "@/lib/healthPlansPage";

const journeyIcons = [Search, Users, HeartHandshake, ClipboardList, BarChart3] as const;

function JourneyVisual({
  item,
}: {
  item: (typeof healthPlansJourney)[number];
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

export function HealthPlansJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = healthPlansJourney[activeIndex];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Illustrative member journey"
        className="relative hidden lg:block"
      >
        <span
          aria-hidden
          className="absolute left-[8%] right-[8%] top-7 h-px bg-gold/70"
        />
        <div className="relative grid grid-cols-5 gap-4">
          {healthPlansJourney.map((item, index) => {
            const selected = index === activeIndex;
            const Icon = journeyIcons[index];
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                id={`health-plans-journey-${item.step}`}
                aria-selected={selected}
                aria-controls="health-plans-journey-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    const next = (index + 1) % healthPlansJourney.length;
                    setActiveIndex(next);
                    document
                      .getElementById(
                        `health-plans-journey-${healthPlansJourney[next].step}`,
                      )
                      ?.focus();
                  }
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    const next =
                      (index - 1 + healthPlansJourney.length) %
                      healthPlansJourney.length;
                    setActiveIndex(next);
                    document
                      .getElementById(
                        `health-plans-journey-${healthPlansJourney[next].step}`,
                      )
                      ?.focus();
                  }
                }}
                className="flex flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border transition ${
                    selected
                      ? "border-gold bg-gold text-navy-deep"
                      : "border-gold/70 bg-navy-deep text-gold hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-gold">
                  {item.step}
                </span>
                <span className="mt-1 text-sm font-semibold text-white">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id="health-plans-journey-panel"
        aria-labelledby={`health-plans-journey-${active.step}`}
        className="mt-8 hidden overflow-hidden rounded-[1.75rem] bg-white text-navy-deep shadow-[0_18px_50px_rgba(2,24,72,0.18)] lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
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
          className="absolute bottom-6 left-[1.15rem] top-6 w-px bg-gold/50"
        />
        {healthPlansJourney.map((item, index) => {
          const Icon = journeyIcons[index];
          return (
            <li
              key={item.step}
              className="relative overflow-hidden rounded-[1.5rem] bg-white text-navy-deep shadow-[0_12px_32px_rgba(2,24,72,0.12)]"
            >
              <div className="flex items-center gap-3 px-5 pt-5">
                <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy-deep">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                  Illustrative step {item.step}
                </p>
              </div>
              <JourneyVisual item={item} />
              <div className="p-5">
                <h3 className="font-display text-2xl text-navy-deep">
                  {item.title}
                </h3>
                <p className="mt-3 type-body-sm text-muted">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
