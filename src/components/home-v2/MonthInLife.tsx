"use client";

import { useState } from "react";
import { monthDays, monthLegend } from "@/components/home-v2/data";
import { StatusDot, V2Section } from "@/components/home-v2/ui";

export function MonthInLife() {
  const [selected, setSelected] = useState<number | null>(null);
  const caption =
    selected == null
      ? "Two visits. Twenty-six days in between."
      : `Day ${monthDays[selected].day}: ${monthDays[selected].text}`;

  return (
    <V2Section id="care-continues" tone="mist">
      <div className="grid items-start gap-10 min-[860px]:grid-cols-2">
        <div>
          <h2 className="type-section text-navy-deep">
            Life happens between appointments
          </h2>
          <p className="type-body mt-5 text-navy">
            Mental health is shaped by your relationships, your surroundings and
            the moments in between. Yet the systems built to support us rarely
            talk to each other. LoveJoy connects professional care with everyday
            support, so people and care teams can see how things are going.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-border bg-white p-5 shadow-sm md:p-6">
          <h3 className="type-card text-navy-deep">A month in someone&apos;s life</h3>
          <p className="mt-2 min-h-12 text-sm text-navy" aria-live="polite">
            {caption}
          </p>
          <div className="mt-4 grid grid-cols-7 gap-1">
            {monthDays.map((day, index) => {
              const visit = day.kind === "visit";
              const active = selected === index;
              return (
                <button
                  key={day.day}
                  type="button"
                  aria-label={day.label}
                  aria-pressed={active}
                  onClick={() => setSelected(index)}
                  className={`flex aspect-square min-h-10 items-center justify-center rounded-lg text-[10px] font-semibold motion-safe:transition motion-safe:hover:scale-[1.08] ${
                    visit
                      ? "bg-gold text-navy-deep"
                      : "bg-navy-soft text-navy"
                  } ${active ? "ring-2 ring-navy ring-offset-2" : ""}`}
                >
                  {visit ? (
                    "Visit"
                  ) : (
                    <span
                      aria-hidden
                      className={`h-2.5 w-2.5 rounded-full ${
                        day.tone === "blue"
                          ? "bg-[#3f63e0]"
                          : day.tone === "purple"
                            ? "bg-[#9a7bff]"
                            : day.tone === "green"
                              ? "bg-[#37c997]"
                              : "bg-[#ff9f43]"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {monthLegend.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-xs text-navy">
                {item.tone === "yellow" ? (
                  <span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-gold" />
                ) : (
                  <StatusDot tone={item.tone} className="" />
                )}
                {item.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Tap a day. Illustrative.</p>
        </div>
      </div>
    </V2Section>
  );
}
