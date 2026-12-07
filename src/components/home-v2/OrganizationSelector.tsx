"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  GraduationCap,
  Landmark,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { organizations } from "@/components/home-v2/data";
import { MockList, SampleBars, Stage, V2Section } from "@/components/home-v2/ui";

const orgIcons: Record<(typeof organizations)[number]["id"], LucideIcon> = {
  systems: Building2,
  campus: GraduationCap,
  plans: Shield,
  gov: Landmark,
  community: Users,
  employers: Briefcase,
};

export function OrganizationSelector() {
  const [selected, setSelected] = useState(organizations[0].id);
  const baseId = useId();
  const current = organizations.find((item) => item.id === selected) ?? organizations[0];

  function move(delta: number) {
    const index = organizations.findIndex((item) => item.id === current.id);
    const next = (index + delta + organizations.length) % organizations.length;
    setSelected(organizations[next].id);
  }

  return (
    <V2Section>
      <h2 className="type-section max-w-3xl text-navy-deep">
        Made for the teams responsible for people&apos;s mental health.
      </h2>
      <p className="type-body mt-4 max-w-2xl text-navy">
        Choose your organization to see what LoveJoy looks like from where you sit.
      </p>
      <div
        role="tablist"
        aria-label="Organization types"
        className="mt-8 flex flex-wrap border-b border-navy/15"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {organizations.map((org) => {
          const active = org.id === current.id;
          const Icon = orgIcons[org.id];
          return (
            <button
              key={org.id}
              id={`${baseId}-${org.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              onClick={() => setSelected(org.id)}
              className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold ${
                active
                  ? "border-navy text-navy-deep"
                  : "border-transparent text-muted hover:text-navy"
              }`}
            >
              <Icon aria-hidden className="h-4 w-4" strokeWidth={2} />
              {org.pill}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <Stage>
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-${current.id}`}
            aria-live="polite"
            className="home-v2-swap grid items-start gap-8 min-[860px]:grid-cols-2"
          >
            <div>
              <h3 className="type-heading text-white">{current.title}</h3>
              <ul className="mt-5 space-y-3">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm text-white/85">
                    <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <Link
                href={current.href}
                className="type-button mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-navy-deep"
              >
                {current.cta}
              </Link>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md">
              {current.view.kind === "rows" ? (
                <MockList rows={current.view.rows} surface="dark" />
              ) : (
                <div className="space-y-4">
                  <SampleBars bars={current.view.bars} surface="dark" />
                  <MockList rows={[current.view.row]} surface="dark" />
                </div>
              )}
            </div>
          </div>
          <p className="mt-6 text-xs text-white/65">
            Illustrative views and sample data.
          </p>
        </Stage>
      </div>
    </V2Section>
  );
}
