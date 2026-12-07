"use client";

import { useEffect, useRef, useState } from "react";
import { journey } from "@/components/home-v2/data";
import { PhoneMock, Stage, StatusDot, V2Section } from "@/components/home-v2/ui";

const others = [
  { name: "J. Ortiz", status: "Visit tomorrow", tone: "blue" as const },
  { name: "D. Price", status: "Check-in done", tone: "green" as const },
];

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

  const fill = (step / (journey.length - 1)) * 100;

  return (
    <V2Section tone="mist">
      <h2 className="type-section text-navy-deep">
        One person&apos;s first month. A whole team behind her.
      </h2>
      <p className="type-body mt-4 max-w-3xl text-navy">
        Getting referred isn&apos;t the same as getting care. Visits get missed,
        rides fall through, and a hard week can turn into silence. Drag through
        Maria&apos;s first month to see how LoveJoy helps her team follow up.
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

          <div className="mt-4">
            <div className="mb-2 flex gap-2 overflow-x-auto px-12 pb-1">
              {journey.map((item, index) => (
                <button
                  key={item.day}
                  type="button"
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => go(index)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    index === step ? "bg-white text-navy-deep" : "text-white/75"
                  }`}
                >
                  {item.day}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous day"
                disabled={step === 0}
                onClick={() => go(step - 1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-lg disabled:opacity-35"
              >
                ‹
              </button>
              <label htmlFor="maria-month" className="sr-only">
                Maria&apos;s first month, currently {current.day}
              </label>
              <input
                id="maria-month"
                type="range"
                min={0}
                max={journey.length - 1}
                step={1}
                value={step}
                aria-valuetext={current.day}
                onChange={(event) => go(Number(event.target.value))}
                className="home-v2-range min-w-0 flex-1"
                style={{
                  background: `linear-gradient(to right, var(--gold) ${fill}%, rgba(255,255,255,0.22) ${fill}%)`,
                }}
              />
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

          <p className="mt-8 min-h-24 max-w-3xl text-xl font-light leading-snug text-white/90 md:min-h-20">
            {current.caption}
          </p>
          <p className="mt-4 text-xs text-white/65">
            Fictional patient and illustrative screens.
          </p>
        </Stage>
      </div>
    </V2Section>
  );
}
