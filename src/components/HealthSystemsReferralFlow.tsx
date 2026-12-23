"use client";

import Image from "next/image";
import { useState } from "react";

const stages = [
  {
    title: "Referral intake",
    body: "A care team records a behavioral health referral and the reason for the next step.",
  },
  {
    title: "Referral status tracking",
    body: "Authorized teams can see where the referral stands and what still needs attention.",
  },
  {
    title: "Navigator assignment",
    body: "A navigator can be assigned so outreach and follow-up have a clear owner.",
  },
  {
    title: "Patient outreach",
    body: "Navigators coordinate contact, reminders, and practical next steps with the patient.",
  },
  {
    title: "Follow-up tasks",
    body: "Open tasks keep missed visits, unanswered outreach, and pending reviews visible.",
  },
  {
    title: "Appointment coordination",
    body: "Teams can coordinate an available behavioral health appointment when one can be scheduled.",
  },
  {
    title: "Practical and social needs coordination",
    body: "Navigators can record transportation, support, and other barriers that may affect follow-through.",
  },
  {
    title: "Referral closure",
    body: "A referral can be closed when the care team has completed the agreed next step or documented the outcome.",
  },
] as const;

export function HealthSystemsReferralFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = stages[activeIndex];

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
      <div className="overflow-hidden rounded-t-xl border-[3px] border-navy-deep bg-white shadow-[0_24px_60px_rgba(2,24,72,0.22)]">
        <div className="flex h-7 items-center gap-1.5 border-b border-border bg-[#F4F7FC] px-3">
          <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
          <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
          <span className="h-2 w-2 rounded-full bg-[#28C840]" />
          <span className="ml-3 flex-1 rounded bg-white px-2 py-0.5 text-[10px] text-muted ring-1 ring-border">
            navigators.lovejoy.health
          </span>
        </div>
        <Image
          src="/images/deck-navigator.png"
          alt="LoveJoy navigator workspace with demonstration data"
          width={1400}
          height={900}
          className="h-auto w-full"
        />
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-navy">
          Illustrative referral pathway
        </p>
        <ol className="relative mt-5 space-y-2">
          <span
            aria-hidden
            className="absolute bottom-4 left-[1.15rem] top-4 w-px bg-navy/15"
          />
          {stages.map((stage, index) => {
            const selected = index === activeIndex;
            return (
              <li key={stage.title} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={selected}
                  className={`flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    selected
                      ? "bg-navy text-white"
                      : "bg-[#f7f4ee] text-navy-deep hover:bg-[#eef2f8]"
                  }`}
                >
                  <span
                    className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      selected ? "bg-gold text-navy-deep" : "bg-white text-navy ring-1 ring-navy/15"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="type-body-sm font-medium">{stage.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-5 rounded-2xl bg-white p-5 shadow-[0_12px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04]">
          <p className="text-xs font-semibold tracking-[0.16em] text-navy">
            Stage {String(activeIndex + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-2xl text-navy-deep">{active.title}</h3>
          <p className="mt-2 type-body-sm text-muted">{active.body}</p>
        </div>
      </div>
    </div>
  );
}
