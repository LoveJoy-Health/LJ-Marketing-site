"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { osirisReplies } from "@/components/home-v2/data";
import { PhoneMock, V2Section } from "@/components/home-v2/ui";
import { siteConfig } from "@/lib/site";

const defaultPrivacy =
  "Tap a reply to try it. Your care team does not see what you say to Osiris.";

export function OsirisDemo() {
  const [picked, setPicked] = useState<(typeof osirisReplies)[number] | null>(
    null,
  );
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!picked) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setShown(true), reduce ? 0 : 550);
    return () => window.clearTimeout(timer);
  }, [picked]);

  function reset() {
    setPicked(null);
    setShown(false);
  }

  const privacy = shown && picked ? picked.privacy : defaultPrivacy;

  return (
    <V2Section id="osiris" tone="mist">
      <div className="grid items-start gap-10 min-[860px]:grid-cols-2">
        <div>
          <Image
            src="/images/osiris-planet.png"
            alt="Osiris"
            width={1024}
            height={682}
            className="h-20 w-auto"
          />
          <h2 className="type-section mt-4 text-navy-deep">Meet Osiris.</h2>
          <p className="mt-3 font-display text-2xl text-navy md:text-3xl">
            Your intelligent wellbeing companion.
          </p>
          <p className="type-body mt-5 text-navy">
            Life can be overwhelming, and sometimes you just need a space to talk.
            Osiris is LoveJoy&apos;s AI-powered mental wellbeing companion, designed
            to help you explore your emotions, navigate everyday challenges, and
            build healthier habits at your own pace.
          </p>
          <p className="type-body mt-4 text-navy">
            Available anytime, Osiris complements professional care and helps you
            find appropriate human support when you need it.
          </p>
          <p className="mt-5 font-display text-lg italic text-navy">
            Ancient meaning. Modern intelligence. Human-centered care.
          </p>
          <Link
            href="/osiris"
            className="type-button mt-6 inline-flex rounded-full bg-navy px-6 py-3 text-white"
          >
            Discover Osiris →
          </Link>
        </div>

        <div>
          <PhoneMock>
            <div aria-live="polite" className="space-y-3">
              <p className="max-w-[85%] rounded-2xl bg-navy-soft px-3 py-2 text-sm text-navy-deep">
                Hi Maria. How&apos;s today going?
              </p>
              {picked ? (
                <p className="ml-auto max-w-[85%] rounded-2xl bg-navy px-3 py-2 text-sm text-white">
                  {picked.label}
                </p>
              ) : null}
              {shown && picked ? (
                <p className="max-w-[85%] rounded-2xl bg-navy-soft px-3 py-2 text-sm text-navy-deep">
                  {picked.reply}
                </p>
              ) : null}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {picked ? (
                <>
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-navy/20 px-3 py-1.5 text-xs font-semibold text-navy"
                  >
                    Start over
                  </button>
                  {picked.id === "safety" ? (
                    <>
                      <Link
                        href="/resources/crisis"
                        className="rounded-full bg-[#9b2c2c] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Crisis resources
                      </Link>
                      <a
                        href={siteConfig.patientPortalUrl}
                        className="rounded-full border border-navy/20 px-3 py-1.5 text-xs font-semibold text-navy"
                      >
                        Message my care team
                      </a>
                    </>
                  ) : null}
                </>
              ) : (
                osirisReplies.map((reply) => (
                  <button
                    key={reply.id}
                    type="button"
                    onClick={() => {
                      setShown(false);
                      setPicked(reply);
                    }}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      "safety" in reply && reply.safety
                        ? "border-[#9b2c2c] text-[#9b2c2c]"
                        : "border-navy/15 text-navy"
                    }`}
                  >
                    {reply.label}
                  </button>
                ))
              )}
            </div>
          </PhoneMock>
          <div aria-live="polite" className="mx-auto mt-4 max-w-[300px] rounded-2xl bg-navy px-4 py-3 text-sm text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">
              About privacy
            </p>
            <p className="mt-1 text-white/90">{privacy}</p>
          </div>
        </div>
      </div>
    </V2Section>
  );
}
