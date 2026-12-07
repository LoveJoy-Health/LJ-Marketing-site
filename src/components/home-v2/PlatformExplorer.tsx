"use client";

import { useId, useState } from "react";
import { platform } from "@/components/home-v2/data";
import { MockList, SampleBars, V2Section } from "@/components/home-v2/ui";

export function PlatformExplorer() {
  const [selected, setSelected] = useState<(typeof platform)[number]["id"]>(
    "patients",
  );
  const baseId = useId();
  const current = platform.find((item) => item.id === selected) ?? platform[0];

  function move(delta: number) {
    const index = platform.findIndex((item) => item.id === current.id);
    const next = (index + delta + platform.length) % platform.length;
    setSelected(platform[next].id);
  }

  return (
    <V2Section id="visits">
      <h2 className="type-section text-navy-deep">
        One connected platform. Four experiences.
      </h2>
      <p className="type-body mt-4 max-w-2xl text-navy">
        Software built for each person involved in care, working from the same
        picture.
      </p>

      <div className="mt-10 grid gap-6 min-[860px]:grid-cols-[240px_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label="Platform experiences"
          className="flex flex-wrap gap-2 min-[860px]:flex-col min-[860px]:gap-1"
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
            if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
          }}
        >
          {platform.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                id={`${baseId}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${baseId}-panel`}
                onClick={() => setSelected(item.id)}
                className={`rounded-xl border-l-4 px-4 py-3 text-left text-sm font-semibold ${
                  active
                    ? "border-gold bg-white text-navy-deep"
                    : "border-transparent text-navy hover:bg-white"
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-${current.id}`}
          aria-live="polite"
          className="home-v2-swap min-h-[320px] rounded-[1.75rem] border border-border bg-white p-6 md:p-8"
        >
          <div className="grid items-start gap-8 min-[860px]:grid-cols-2">
            <div>
              <h3 className="type-card text-navy-deep">{current.title}</h3>
              <p className="type-body mt-3 text-navy">{current.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {current.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full bg-navy-soft px-3 py-1 text-xs font-medium text-navy"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {"funnel" in current ? (
                <SampleBars bars={current.funnel} />
              ) : (
                <MockList rows={current.rows} />
              )}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">
        Illustrative interfaces and sample data. Sharing of information follows
        consent, authorization and privacy requirements.
      </p>
    </V2Section>
  );
}
