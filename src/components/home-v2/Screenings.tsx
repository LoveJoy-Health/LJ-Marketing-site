"use client";

import { useState } from "react";
import { screenings, sdohNeeds, type Screening } from "@/components/home-v2/data";
import { StatusDot, V2Section } from "@/components/home-v2/ui";

function TrendChart({ screening }: { screening: Screening }) {
  const series = screening.series ?? [];
  const scale = screening.scale ?? 1;
  const points = series.map((value, index) => {
    const x = 30 + index * 60;
    const y = 170 - (value / scale) * 150;
    return { x, y };
  });
  const polyline = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="type-card text-navy-deep">
          {screening.name} · {screening.descriptor}
        </h3>
        <span className="text-xs text-muted">90 days</span>
      </div>
      <svg
        viewBox="0 0 400 190"
        role="img"
        aria-label={`Illustrative ${screening.name} trend`}
        className="mt-4 w-full"
      >
        <g stroke="#d9deee">
          <line x1="30" y1="20" x2="390" y2="20" />
          <line x1="30" y1="95" x2="390" y2="95" />
          <line x1="30" y1="170" x2="390" y2="170" />
        </g>
        <polyline
          fill="none"
          stroke="#3f63e0"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
        {points.map((point) => (
          <circle
            key={`${point.x}-${point.y}`}
            cx={point.x}
            cy={point.y}
            r="5"
            fill="#fff"
            stroke="#3f63e0"
            strokeWidth="3"
          />
        ))}
        <g fill="#5b6b80" fontSize="11">
          <text x="30" y="186">
            Day 1
          </text>
          <text x="190" y="186">
            Day 45
          </text>
          <text x="352" y="186">
            Day 90
          </text>
        </g>
      </svg>
      <p className="mt-3 text-sm text-muted">
        Higher scores mean more symptoms. Illustrative trend, not LoveJoy clinical
        results.
      </p>
    </>
  );
}

export function Screenings() {
  const [selected, setSelected] = useState(screenings[0].id);
  const current = screenings.find((item) => item.id === selected) ?? screenings[0];

  return (
    <V2Section>
      <div className="grid items-start gap-10 min-[860px]:grid-cols-2">
        <div>
          <h2 className="type-section text-navy-deep">Clinical assessments.</h2>
          <p className="mt-3 font-display text-2xl text-navy md:text-3xl">
            Measure what matters in mental healthcare.
          </p>
          <p className="type-body mt-5 text-navy">
            Bring clinical insight into every stage of mental healthcare.
            LoveJoy combines validated assessments, wellbeing check-ins and
            social needs screenings to help care teams identify individual
            needs, monitor progress and support more informed clinical
            decisions.
          </p>
          <p className="mt-6 text-sm font-semibold text-navy">
            Explore our clinical assessments →
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Screenings">
            {screenings.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(item.id)}
                  className={`rounded-full px-4 py-2 text-left text-sm ${
                    active
                      ? "bg-navy text-white"
                      : "border border-border bg-white text-navy"
                  }`}
                >
                  <span className="font-semibold">{item.name}</span>
                  <span className={`ml-2 text-xs ${active ? "text-white/75" : "text-muted"}`}>
                    {item.descriptor}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="home-v2-swap min-h-[360px] rounded-[1.75rem] border border-border bg-white p-6"
        >
          {current.series ? (
            <TrendChart screening={current} />
          ) : current.id === "cssrs" ? (
            <>
              <h3 className="type-card text-navy-deep">C-SSRS · Safety screen</h3>
              <p className="mt-4 text-lg font-light text-navy-deep">
                When an answer shows someone needs a person, it goes to the top of
                the care team&apos;s list.
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5 text-sm">
                <StatusDot tone="amber" />
                <span className="font-medium text-navy-deep">
                  Safety screen needs a person
                </span>
                <span className="ml-auto text-xs text-muted">Shown first</span>
              </div>
              <p className="mt-3 text-sm text-muted">
                The patient sees crisis resources and a way to message the care
                team first. Illustrative.
              </p>
            </>
          ) : (
            <>
              <h3 className="type-card text-navy-deep">Social needs screening</h3>
              <p className="mt-4 text-lg font-light text-navy-deep">
                Find the everyday barriers that get in the way of care, so
                navigators can help with the real problem.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {sdohNeeds.map((need) => (
                  <li
                    key={need}
                    className="rounded-full bg-navy-soft px-3 py-1 text-xs font-medium text-navy"
                  >
                    {need}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">Illustrative.</p>
            </>
          )}
        </div>
      </div>
    </V2Section>
  );
}
