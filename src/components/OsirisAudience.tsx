"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { InsightsLaptop } from "@/components/InsightsLaptop";
import { OsirisPhone } from "@/components/OsirisPhone";
import { osirisAudiences } from "@/lib/osirisPage";

export function OsirisAudience() {
  const [activeId, setActiveId] = useState<(typeof osirisAudiences)[number]["id"]>(
    "individuals",
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active =
    osirisAudiences.find((item) => item.id === activeId) ?? osirisAudiences[0];

  function selectTab(index: number) {
    const next = osirisAudiences[index];
    if (!next) return;
    setActiveId(next.id);
    tabRefs.current[index]?.focus();
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div>
        <div
          role="tablist"
          aria-label="Osiris audiences"
          className="flex flex-wrap gap-2"
        >
          {osirisAudiences.map((item, index) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`osiris-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`osiris-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selected
                    ? "bg-navy text-white"
                    : "bg-white text-navy ring-1 ring-[#d9e3f4] hover:bg-[#eef3ff]"
                }`}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    event.preventDefault();
                    selectTab((index + 1) % osirisAudiences.length);
                  }
                  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                    event.preventDefault();
                    selectTab(
                      (index - 1 + osirisAudiences.length) % osirisAudiences.length,
                    );
                  }
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`osiris-panel-${active.id}`}
          aria-labelledby={`osiris-tab-${active.id}`}
          className="mt-8"
        >
          <p className="type-eyebrow text-[#557BFF]">{active.eyebrow}</p>
          <h3 className="mt-3 type-section text-navy-deep">{active.title}</h3>
          <p className="mt-4 max-w-lg type-body text-muted">{active.body}</p>
          <Link
            href={active.cta.href}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
          >
            {active.cta.label}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <div className="relative min-h-[28rem] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(85,123,255,0.28),transparent_42%),radial-gradient(circle_at_80%_70%,rgba(146,117,237,0.28),transparent_40%),linear-gradient(160deg,#071632_0%,#102D78_100%)] p-6 md:p-10">
        <Image
          src="/images/osiris/osiris-glass-orb.png"
          alt=""
          width={280}
          height={280}
          className="osiris-orb pointer-events-none absolute -right-6 -top-8 w-36 opacity-90 md:w-48"
        />
        {active.frame === "phone" ? (
          <OsirisPhone
            src={active.image}
            alt={active.alt}
            className="relative mx-auto w-[min(100%,17rem)]"
          />
        ) : null}
        {active.frame === "laptop" ? (
          <InsightsLaptop src={active.image} alt={active.alt} className="relative" />
        ) : null}
        {active.frame === "photo" ? (
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <Image
              src={active.image}
              alt={active.alt}
              width={900}
              height={1200}
              className="h-[28rem] w-full object-cover object-[center_20%]"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
