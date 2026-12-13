"use client";

import { useEffect, useRef, useState } from "react";
import { journey } from "@/components/home-v2/data";
import { PhoneMock, Stage, StatusDot, V2Section } from "@/components/home-v2/ui";

const others = [
  { name: "J. Ortiz", status: "Visit tomorrow", tone: "blue" as const },
  { name: "D. Price", status: "Check-in done", tone: "green" as const },
];

const MONTH_DAYS = 30;

function dayNumber(label: string) {
  return Number(label.replace(/\D/g, ""));
}

/** Where a calendar day sits on a 30-day track. Day 1 is the start, Day 30 is the end. */
function dayPosition(day: number) {
  return ((day - 1) / (MONTH_DAYS - 1)) * 100;
}

function nearestStep(day: number) {
  let best = 0;
  let bestDistance = Infinity;
  journey.forEach((item, index) => {
    const distance = Math.abs(dayNumber(item.day) - day);
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

export function PatientJourney() {
  const [step, setStep] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const current = journey[step];

  function go(next: number, fromUser = true) {
    if (fromUser) interacted.current = true;
    setStep(Math.max(0, Math.min(journey.length - 1, next)));
  }

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = stageRef.current;
    if (reduce || !node) return;

    let timer = 0;
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started || interacted.current) return;
        started = true;
        let next = 0;
        timer = window.setInterval(() => {
          if (interacted.current) {
            window.clearInterval(timer);
            return;
          }
          next += 1;
          setStep(next);
          if (next >= 2) window.clearInterval(timer);
        }, 1900);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const currentDay = dayNumber(current.day);
  const fill = dayPosition(currentDay);

  return (
    <V2Section id="care-team" tone="mist">
      <h2 className="type-section text-navy-deep">
        Better-connected care makes a difference.
      </h2>
      <p className="type-body mt-4 max-w-3xl text-navy">
        From the first referral to ongoing clinical care and everyday
        wellbeing, discover how LoveJoy brings people, healthcare professionals
        and technology together to support a more connected care experience.
      </p>
      <h3 className="type-heading mt-8 text-navy-deep">
        Meet Maria. One person. A whole team behind her.
      </h3>
      <p className="type-body mt-3 max-w-3xl text-navy">
        Explore her first month with LoveJoy.
      </p>

      <div ref={stageRef} className="mt-10">
        <Stage>
          <div className="min-h-8">
            {step === 0 ? (
              <span className="inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy-deep">
                In many systems, tracking stops here
              </span>
            ) : null}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous day"
              disabled={step === 0}
              onClick={() => go(step - 1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-lg disabled:opacity-35"
            >
              ‹
            </button>
            <div className="min-w-0 flex-1">
              <div className="relative mb-2 h-7">
                {journey.map((item, index) => {
                  const active = index === step;
                  const align =
                    index === 0
                      ? "translateX(0)"
                      : index === journey.length - 1
                        ? "translateX(-100%)"
                        : "translateX(-50%)";
                  return (
                    <button
                      key={item.day}
                      type="button"
                      aria-current={active ? "step" : undefined}
                      onClick={() => go(index)}
                      className={`absolute top-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                        active ? "z-10 bg-white text-navy-deep" : "text-white/75"
                      }`}
                      style={{
                        left: `${dayPosition(dayNumber(item.day))}%`,
                        transform: align,
                      }}
                    >
                      {active ? item.day : dayNumber(item.day)}
                    </button>
                  );
                })}
              </div>
              <div className="relative h-[22px]">
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/20"
                />
                <div
                  aria-hidden
                  className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-gold"
                  style={{ width: `${fill}%` }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy-deep bg-gold shadow-[0_0_0_6px_rgba(255,230,18,0.35)]"
                  style={{ left: `${fill}%` }}
                />
                <label htmlFor="maria-month" className="sr-only">
                  Maria&apos;s first month, currently {current.day}
                </label>
                <input
                  id="maria-month"
                  type="range"
                  min={1}
                  max={MONTH_DAYS}
                  step={1}
                  value={currentDay}
                  aria-valuetext={current.day}
                  onChange={(event) => go(nearestStep(Number(event.target.value)))}
                  className="absolute inset-0 z-20 w-full cursor-pointer opacity-0"
                />
              </div>
            </div>
            <button
              type="button"
              aria-label="Next day"
              disabled={step === journey.length - 1}
              onClick={() => go(step + 1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-lg disabled:opacity-35"
            >
              ›
            </button>
          </div>
          <p className="mt-3 text-sm text-white/75">
            Drag the slider or use the arrows to move through her month.
          </p>

          <div
            aria-live="polite"
            className="home-v2-swap mt-8 grid items-start gap-6 min-[860px]:grid-cols-[300px_minmax(0,1fr)]"
          >
            <PhoneMock>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Maria&apos;s app
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy-deep">
                {current.phoneText}
              </p>
              <div aria-hidden className="mt-4 flex flex-wrap gap-2">
                {current.phoneButtons.map((label, index) => (
                  <span
                    key={label}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      index === 0
                        ? "bg-navy text-white"
                        : "border border-navy/20 text-navy"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </PhoneMock>

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md">
                <h3 className="text-sm font-semibold">Care navigator queue</h3>
                <ul className="mt-3 space-y-2">
                  <li
                    className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm ${
                      current.tone === "amber"
                        ? "bg-[#ff9f43]/15 shadow-[inset_0_0_0_1px_#ff9f43]"
                        : ""
                    }`}
                  >
                    <StatusDot tone={current.tone} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">Maria L.</span>
                      <span className="block text-white/80">{current.navStatus}</span>
                    </span>
                    <span className="shrink-0 text-xs text-white/70">
                      {current.navAction}
                    </span>
                  </li>
                  {others.map((person) => (
                    <li
                      key={person.name}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm"
                    >
                      <StatusDot tone={person.tone} />
                      <span className="min-w-0 flex-1 font-semibold">{person.name}</span>
                      <span className="shrink-0 text-xs text-white/70">
                        {person.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md">
                <h3 className="text-sm font-semibold">
                  Provider chart, since last visit
                </h3>
                <p className="mt-2 text-sm text-white/85">{current.providerLine}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-white/60">
                  Organization reporting
                </p>
                <p className="mt-1 text-sm text-white/85">{current.orgLine}</p>
              </div>
            </div>
          </div>

          <p className="mt-8 font-display text-2xl text-white">{current.headline}</p>
          <p className="mt-3 min-h-24 max-w-3xl text-xl font-light leading-snug text-white/90 md:min-h-20">
            {current.caption}
          </p>
        </Stage>
        <p className="type-body mt-8 max-w-3xl text-navy">
          Every connection matters. From the first step to ongoing support.
        </p>
      </div>
    </V2Section>
  );
}
