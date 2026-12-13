import Image from "next/image";
import Link from "next/link";
import { Calendar, Users, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/site";

const notifications: {
  title: string;
  detail: string;
  time: string;
  href: string;
  delayClass: string;
  accent?: string;
  iconClass?: string;
  Icon?: LucideIcon;
  image?: string;
}[] = [
  {
    title: "Care Team",
    detail: "New message from your navigator",
    time: "2m",
    href: "#care-team",
    accent: "bg-gold",
    iconClass: "text-navy-deep",
    delayClass: "animate-float",
    Icon: Users,
  },
  {
    title: "Osiris",
    detail: "Talk it through, any time",
    time: "Now",
    href: "#osiris",
    delayClass: "animate-float-delayed",
    image: "/images/osiris-planet.png",
  },
  {
    title: "Therapy Session",
    detail: "Tomorrow · 10:00 AM",
    time: "1h",
    href: "#visits",
    accent: "bg-emerald-400",
    iconClass: "text-navy-deep",
    delayClass: "animate-float",
    Icon: Calendar,
  },
  {
    title: "The Porch",
    detail: "A community where you belong",
    time: "3h",
    href: "#the-porch",
    delayClass: "animate-float-delayed",
    image: "/images/porch-icon.png",
  },
];

/** Homepage hero. Shared by the live homepage and the v2 preview so both stay identical. */
export function HomeHero() {
  return (
    <>
      {/* Preload blended hero portrait (CSS background, not next/image) */}
      <link rel="preload" as="image" href="/images/guy-hero.png" />

      {/* Hero — navy extends under the sticky header, square on every edge */}
      <section className="relative -mt-[4.5rem] bg-white text-white md:-mt-[4.75rem]">
        <div className="hero-shell hero-shell-flush-top bg-navy-atmosphere relative overflow-hidden">
          <div
            aria-hidden
            className="bg-starfield pointer-events-none absolute inset-0 opacity-55"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(2,24,72,0.4),transparent_55%)]"
          />
          {/* Soft left wash only — keeps copy legible without burying the portrait */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(105deg,#042268_0%,rgba(4,34,104,0.45)_22%,rgba(4,34,104,0.12)_42%,transparent_58%)]"
          />

          {/* Portrait as feathered background layer (right), dissolves into navy */}
          <div
            aria-hidden
            className="hero-photo-blend pointer-events-none absolute inset-x-0 bottom-0 top-[22%] z-[1] md:inset-y-0 md:left-auto md:right-0 md:top-0 md:w-[58%] lg:w-[62%]"
          />

          <div className="relative z-10">
            <div className="site-container relative grid items-center gap-8 px-3 pb-12 pt-[5.75rem] md:grid-cols-[1.05fr_0.95fr] md:gap-6 md:px-4 md:pb-14 md:pt-28 lg:pb-16">
              <div className="max-w-xl">
                <p className="animate-fade-up type-eyebrow text-gold">
                  Connected Behavioral Healthcare
                </p>
                <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
                  Mental Health Care{" "}
                  <br className="hidden sm:block" />
                  that stays with{" "}
                  <em className="type-emphasis text-gold">you.</em>
                </h1>
                <p className="animate-fade-up delay-200 mt-4 max-w-lg type-body text-white/75">
                  Comprehensive mental healthcare for individuals, providers,
                  care teams and organizations. Bringing professional care,
                  everyday wellbeing, intelligent technology and community
                  together in one connected platform.
                </p>
                <div className="animate-fade-up delay-300 mt-6 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.findProviderUrl}
                    className="type-button rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105"
                  >
                    Find Care
                  </a>
                  <Link
                    href="/for-providers"
                    className="type-button rounded-full border border-white/35 bg-transparent px-6 py-3 text-white transition hover:bg-white/10"
                  >
                    Join Provider Network
                  </Link>
                  <a
                    href={siteConfig.referAPatientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-button rounded-full border border-white/35 bg-transparent px-6 py-3 text-white transition hover:bg-white/10"
                  >
                    Refer a patient
                  </a>
                </div>
              </div>

              <div className="animate-soft-rise delay-200 relative mx-auto min-h-[16rem] w-full max-w-md md:min-h-[20rem] md:max-w-none lg:min-h-[22rem]">
                <div className="pointer-events-none absolute inset-y-2 right-0 flex w-[17rem] flex-col justify-center gap-2 sm:w-[18rem] md:inset-y-4 md:-right-1 lg:-right-2">
                  {notifications.map((note, index) => {
                    const Icon = note.Icon;
                    return (
                      <a
                        key={note.title}
                        href={note.href}
                        className={`${note.delayClass} pointer-events-auto rounded-2xl border border-white/15 bg-navy-deep/75 p-2.5 shadow-lg backdrop-blur-md transition hover:border-white/40 hover:bg-navy-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-3 ${
                          index > 2 ? "hidden sm:block" : ""
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {note.image ? (
                            <Image
                              src={note.image}
                              alt=""
                              width={32}
                              height={32}
                              className="mt-0.5 h-7 w-7 shrink-0 object-contain"
                            />
                          ) : Icon ? (
                            <span
                              className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${note.accent} ${note.iconClass}`}
                            >
                              <Icon
                                aria-hidden
                                className="h-3.5 w-3.5"
                                strokeWidth={2.25}
                              />
                            </span>
                          ) : null}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <p className="min-w-0 text-xs font-semibold leading-snug text-white">
                                {note.title}
                              </p>
                              <span className="shrink-0 text-[10px] text-white/45">
                                {note.time}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-white/65">
                              {note.detail}
                            </p>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue at bottom center of the inset card */}
        <a
          href="#care-continues"
          aria-label="Continue to content"
          className="absolute bottom-0 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-gold text-navy-deep shadow-[0_10px_28px_rgba(2,24,72,0.28)] transition hover:brightness-105 md:h-14 md:w-14"
        >
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="h-5 w-5 md:h-6 md:w-6"
            fill="none"
          >
            <path
              d="M5 8.5 10 13.5 15 8.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </section>
    </>
  );
}
