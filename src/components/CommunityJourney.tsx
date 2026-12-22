"use client";

import Image from "next/image";
import { useState } from "react";
import { communityJourney } from "@/lib/communityHealthPage";

function JourneyVisual({
  item,
}: {
  item: (typeof communityJourney)[number];
}) {
  if (item.kind === "phone") {
    return (
      <div className="flex justify-center bg-navy-soft py-8">
        <div className="w-40 overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.28)]">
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
      <div className="flex min-h-[18rem] items-center justify-center bg-navy px-8 py-10">
        <div className="text-center">
          <Image
            src={item.image}
            alt={item.alt}
            width={120}
            height={84}
            className="mx-auto h-16 w-auto"
          />
          <p className="mt-4 font-display text-2xl text-white">Osiris</p>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            A wellbeing companion between visits. Osiris does not replace a
            clinician or emergency services.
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

export function CommunityJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = communityJourney[activeIndex];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Illustrative referral journey"
        className="hidden gap-2 overflow-x-auto pb-2 lg:flex"
      >
        {communityJourney.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              id={`community-journey-${item.step}`}
              aria-selected={selected}
              aria-controls="community-journey-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  const next = (index + 1) % communityJourney.length;
                  setActiveIndex(next);
                  document
                    .getElementById(`community-journey-${communityJourney[next].step}`)
                    ?.focus();
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  const next =
                    (index - 1 + communityJourney.length) % communityJourney.length;
                  setActiveIndex(next);
                  document
                    .getElementById(`community-journey-${communityJourney[next].step}`)
                    ?.focus();
                }
              }}
              className={`min-w-[9.5rem] flex-1 rounded-2xl px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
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
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="community-journey-panel"
        aria-labelledby={`community-journey-${active.step}`}
        className="mt-6 hidden overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04] lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      >
        <JourneyVisual item={active} />
        <div className="flex flex-col justify-center p-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-navy">
            Step {active.step}
          </p>
          <h3 className="mt-2 type-heading text-navy-deep">{active.title}</h3>
          <p className="mt-3 type-body text-muted">{active.body}</p>
        </div>
      </div>

      <ol className="space-y-6 lg:hidden">
        {communityJourney.map((item) => (
          <li
            key={item.step}
            className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_12px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04]"
          >
            <JourneyVisual item={item} />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                {item.step}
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
