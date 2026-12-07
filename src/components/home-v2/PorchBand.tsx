import Image from "next/image";
import Link from "next/link";
import { BookOpen, Heart, Home, MessageCircle, Sprout, Users } from "lucide-react";
import { V2Section } from "@/components/home-v2/ui";

const phoneTabs = [
  { label: "Home", Icon: Home },
  { label: "Circles", Icon: Users, active: true },
  { label: "Messages", Icon: MessageCircle },
  { label: "Resources", Icon: BookOpen },
] as const;

const features = [
  { label: "Meaningful conversations", Icon: Users },
  { label: "Peer support", Icon: Heart },
  { label: "Shared growth", Icon: Sprout },
] as const;

const circles = [
  { name: "Students", note: "Campus life, stress & balance", swatch: "bg-navy-soft text-navy" },
  { name: "Student-Athletes", note: "Performance, pressure & wellbeing", swatch: "bg-gold-soft text-navy-deep" },
  { name: "Mental Wellness", note: "Everyday support & growth", swatch: "bg-sky text-navy" },
  { name: "Peer Support", note: "A safe space to share", swatch: "bg-[#E8E4FF] text-navy" },
  { name: "Life Transitions", note: "Change, challenges & what's next", swatch: "bg-[#FDE8EA] text-navy" },
] as const;

const portraits = [
  { src: "/images/guy-hero.png", className: "right-[8%] top-0 h-24 w-24 min-[860px]:h-28 min-[860px]:w-28" },
  { src: "/images/individuals-hero.png", className: "left-0 top-16 h-20 w-20 min-[860px]:top-24 min-[860px]:h-24 min-[860px]:w-24" },
  { src: "/images/navigators-hero.png", className: "bottom-6 right-0 h-24 w-24 min-[860px]:h-28 min-[860px]:w-28" },
] as const;

export function PorchBand() {
  return (
    <V2Section id="the-porch">
      <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#f4f8ff_0%,#eaf2ff_48%,#fff9e8_100%)] px-6 py-10 md:px-10 md:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-navy-soft"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-gold/20"
        />
        <div className="relative grid items-center gap-12 min-[860px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/porch-icon.png"
                alt=""
                width={819}
                height={819}
                className="h-14 w-14 rounded-2xl"
              />
              <div>
                <p className="font-display text-xl text-navy-deep">The Porch</p>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-navy/70">
                  BY LOVEJOY HEALTH
                </p>
              </div>
            </div>
            <h2 className="type-section mt-6 max-w-xl text-navy-deep">
              A community for real connection and support.
            </h2>
            <p className="type-body mt-5 max-w-xl text-navy">
              A moderated community where people come together to share
              experiences, find encouragement, and feel less alone.
            </p>
            <ul className="mt-6 flex flex-wrap gap-4">
              {features.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-navy">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                    <Icon aria-hidden className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <Link
              href="/the-porch"
              className="type-button mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-white"
            >
              Explore The Porch →
            </Link>
          </div>

          <div className="relative mx-auto h-[460px] w-full max-w-md">
            {portraits.map((portrait) => (
              <div
                key={portrait.src}
                className={`absolute overflow-hidden rounded-full border-4 border-white shadow-lg ${portrait.className}`}
              >
                <Image
                  src={portrait.src}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              </div>
            ))}
            <div className="absolute left-1/2 top-8 w-[230px] -translate-x-1/2 rounded-[2rem] border-[7px] border-navy bg-white shadow-[0_24px_50px_rgba(2,24,72,0.22)]">
              <div className="overflow-hidden rounded-[1.4rem]">
                <div className="flex items-center justify-between bg-navy px-4 py-3 text-white">
                  <p className="text-sm font-semibold">The Porch</p>
                  <span className="text-[10px] text-gold">Community</span>
                </div>
                <p className="px-4 pt-3 text-xs font-semibold text-navy-deep">
                  My Circles
                </p>
                <ul className="space-y-2 px-3 py-3">
                  {circles.map((circle) => (
                    <li
                      key={circle.name}
                      className="flex items-center gap-2 rounded-xl bg-background px-2 py-1.5"
                    >
                      <span
                        aria-hidden
                        className={`h-7 w-7 shrink-0 rounded-lg ${circle.swatch}`}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold text-navy-deep">
                          {circle.name}
                        </span>
                        <span className="block truncate text-[10px] text-muted">
                          {circle.note}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-4 border-t border-border px-1 py-2">
                  {phoneTabs.map((tab) => (
                    <div
                      key={tab.label}
                      className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold ${
                        "active" in tab && tab.active
                          ? "text-navy-deep"
                          : "text-muted"
                      }`}
                    >
                      <tab.Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                      <span
                        className={
                          "active" in tab && tab.active
                            ? "border-b-2 border-navy"
                            : ""
                        }
                      >
                        {tab.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </V2Section>
  );
}
