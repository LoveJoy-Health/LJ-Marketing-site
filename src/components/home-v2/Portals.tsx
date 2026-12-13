"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Building2, Compass, Stethoscope, User, type LucideIcon } from "lucide-react";
import { StoreBadges } from "@/components/StoreBadges";
import { portals } from "@/components/home-v2/data";
import { V2Section } from "@/components/home-v2/ui";

const portalIcons: Record<(typeof portals)[number]["id"], LucideIcon> = {
  patients: User,
  providers: Stethoscope,
  navigators: Compass,
  organizations: Building2,
};

export function Portals() {
  const [selected, setSelected] = useState<(typeof portals)[number]["id"]>(
    "patients",
  );
  const baseId = useId();
  const current = portals.find((item) => item.id === selected) ?? portals[0];

  function move(delta: number) {
    const index = portals.findIndex((item) => item.id === current.id);
    const next = (index + delta + portals.length) % portals.length;
    setSelected(portals[next].id);
  }

  return (
    <V2Section tone="mist">
      <h2 className="type-section text-navy-deep">
        Mental healthcare without boundaries.
      </h2>
      <p className="type-body mt-4 max-w-3xl text-navy">
        Dedicated digital experiences for every part of care. Access professional
        support, deliver clinical services, coordinate care and manage behavioral
        health programs through LoveJoy&apos;s connected web and mobile platforms.
      </p>

      <div
        role="tablist"
        aria-label="Portals and apps"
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
        {portals.map((portal) => {
          const active = portal.id === current.id;
          const Icon = portalIcons[portal.id];
          return (
            <button
              key={portal.id}
              id={`${baseId}-${portal.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel`}
              onClick={() => setSelected(portal.id)}
              className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold ${
                active
                  ? "border-navy text-navy-deep"
                  : "border-transparent text-muted hover:text-navy"
              }`}
            >
              <Icon aria-hidden className="h-4 w-4" strokeWidth={2} />
              {portal.title}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-${current.id}`}
        aria-live="polite"
        className="home-v2-swap mt-6 grid items-center gap-8 rounded-[1.75rem] border border-border bg-white p-6 md:p-8 min-[860px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
      >
        <div>
          <h3 className="type-card text-navy-deep">{current.headline}</h3>
          <p className="type-body mt-3 text-navy">{current.body}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={current.portalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="type-button rounded-full bg-navy px-5 py-3 text-white"
            >
              {current.portalLabel}
            </a>
            <Link
              href={current.learnHref}
              className="type-button rounded-full border border-navy px-5 py-3 text-navy"
            >
              {current.learnLabel}
            </Link>
          </div>
          {"ios" in current ? (
            <StoreBadges
              className="mt-5"
              iosUrl={current.ios}
              androidUrl={current.android}
            />
          ) : null}
        </div>

        <figure className="mx-auto w-full max-w-xl">
          {current.frame === "phone" ? (
            <div className="mx-auto w-[250px] rounded-[2.2rem] border-[8px] border-navy bg-navy shadow-[0_20px_40px_rgba(2,24,72,0.22)]">
              <div className="relative h-[500px] overflow-hidden rounded-[1.6rem] bg-white">
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-navy"
                />
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="250px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border-[10px] border-navy bg-navy shadow-[0_20px_40px_rgba(2,24,72,0.22)]">
              <div className="mb-2 flex gap-1.5 px-1" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-white/50" />
                <span className="h-2 w-2 rounded-full bg-white/50" />
                <span className="h-2 w-2 rounded-full bg-white/50" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 860px) 90vw, 640px"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
          )}
          <figcaption className="mt-3 text-center text-xs font-medium text-muted">
            {current.frame === "phone" ? "Mobile app" : "Web portal"}
          </figcaption>
        </figure>
      </div>
    </V2Section>
  );
}
