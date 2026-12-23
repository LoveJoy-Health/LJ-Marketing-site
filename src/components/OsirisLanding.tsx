import Image from "next/image";
import Link from "next/link";
import { Eye, HeartHandshake, Lock, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InsightsLaptop } from "@/components/InsightsLaptop";
import { OsirisAudience } from "@/components/OsirisAudience";
import { OsirisPhone } from "@/components/OsirisPhone";
import {
  osirisClinicianCapabilities,
  osirisClinicalHref,
  osirisConversationStarters,
  osirisDemoHref,
  osirisIndividualCapabilities,
  osirisNavigationHref,
  osirisNavigatorCapabilities,
  osirisTalkHref,
  osirisTrustPrinciples,
} from "@/lib/osirisPage";

const trustIcons = [Eye, Lock, Shield, HeartHandshake] as const;

export function OsirisLanding() {
  return (
    <>
      <style>{`
        @keyframes osiris-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes osiris-glow {
          0%, 100% { opacity: 0.72; }
          50% { opacity: 1; }
        }
        @keyframes osiris-path {
          to { stroke-dashoffset: -48; }
        }
        .osiris-orb { animation: osiris-float 8s ease-in-out infinite, osiris-glow 6s ease-in-out infinite; }
        .osiris-float-slow { animation: osiris-float 10s ease-in-out infinite; }
        .osiris-path {
          stroke-dasharray: 6 10;
          animation: osiris-path 4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .osiris-orb, .osiris-float-slow, .osiris-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-[#071632] text-white md:-mt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_18%_0%,rgba(85,123,255,0.28),transparent_58%),radial-gradient(760px_480px_at_88%_18%,rgba(146,117,237,0.32),transparent_55%),linear-gradient(165deg,#071632_0%,#102D78_52%,#071632_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-10 pt-[6.5rem] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6 md:px-4 md:pb-14 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="type-eyebrow text-gold">Osiris · By LoveJoy Health</p>
            <h1 className="mt-4 max-w-xl font-display text-[clamp(2.6rem,1.4rem+4.4vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Intelligence with a{" "}
              <span className="text-gold">human purpose.</span>
            </h1>
            <p className="mt-5 max-w-lg type-body text-white/80">
              Meet the AI designed to support people, empower care teams and make
              behavioral healthcare more connected.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={osirisTalkHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
              >
                Talk to Osiris
                <span aria-hidden>→</span>
              </Link>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 type-button text-white transition hover:bg-white/10"
              >
                Explore Capabilities
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex min-h-[22rem] w-full max-w-[40rem] flex-col items-center md:block md:min-h-[36rem]">
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 600 520"
              fill="none"
            >
              <path
                className="osiris-path"
                d="M300 250 C210 180 150 150 90 120"
                stroke="rgba(220,234,255,0.45)"
                strokeWidth="1.5"
              />
              <path
                className="osiris-path"
                d="M300 250 C390 170 470 140 530 110"
                stroke="rgba(220,234,255,0.45)"
                strokeWidth="1.5"
              />
              <path
                className="osiris-path"
                d="M300 270 C250 360 180 410 110 450"
                stroke="rgba(220,234,255,0.4)"
                strokeWidth="1.5"
              />
            </svg>
            <Image
              src="/images/osiris/osiris-glass-orb.png"
              alt="Osiris glass symbol with a four-pointed star"
              width={420}
              height={420}
              priority
              className="osiris-orb relative z-10 w-[58%] md:absolute md:left-1/2 md:top-[22%] md:w-[52%] md:-translate-x-1/2"
            />
            <div className="absolute right-0 top-0 hidden w-[48%] md:block">
              <InsightsLaptop
                src="/images/osiris/navigator-outreach-workspace.png"
                alt="Navigator workspace with an outreach draft ready for review"
              />
            </div>
            <OsirisPhone
              src="/images/osiris/patient-osiris-chat.png"
              alt="Osiris conversation in the LoveJoy patient app"
              priority
              className="relative z-20 -mt-16 w-[62%] md:absolute md:bottom-0 md:left-0 md:mt-0 md:w-[38%]"
            />
            <div className="absolute bottom-[6%] right-0 hidden w-[38%] rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md md:block">
              <p className="text-xs font-semibold text-white/80">Clinical assistance</p>
              <p className="mt-1 text-sm text-white">SOAP drafts stay with the clinician to review and sign.</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10 px-3 py-5 text-center text-sm text-white/75 md:px-4">
          For Individuals · For Clinicians · For Care Navigators
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-28 bg-[#F8FAFF] px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <Image
              src="/images/osiris/osiris-lockup-light.svg"
              alt="Osiris by LoveJoy Health"
              width={280}
              height={56}
              className="mx-auto h-12 w-auto"
            />
            <p className="mt-6 type-eyebrow text-[#557BFF]">Meet Osiris</p>
            <h2 className="mt-3 type-section text-navy-deep">
              One intelligence. Three experiences.
            </h2>
            <p className="mt-4 type-body text-muted">
              Different people. Different needs. One connected approach to
              AI-powered behavioral health assistance.
            </p>
          </div>
          <div className="mt-12">
            <OsirisAudience />
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="type-eyebrow text-[#557BFF]">For individuals</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Find clarity. Take the next step.
            </h2>
            <p className="mt-4 type-body text-muted">
              Life can feel overwhelming sometimes. Osiris helps you reflect on
              how you&apos;re feeling, understand your wellbeing and explore
              meaningful next steps in your care journey.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {osirisIndividualCapabilities.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl bg-[#F8FAFF] px-4 py-3 text-sm font-medium text-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {osirisConversationStarters.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#d9e3f4] bg-white px-3 py-1.5 text-sm text-navy"
                >
                  {item}
                </span>
              ))}
            </div>
            <Link
              href={osirisTalkHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
            >
              Talk to Osiris
              <span aria-hidden>→</span>
            </Link>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Osiris can support you. It does not diagnose mental health
              conditions or provide clinical treatment. If you are in crisis,
              call or text 988, or text 741741.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#DCEAFF_0%,#F8FAFF_48%,#efe9ff_100%)] p-6 md:p-8">
            <div className="grid items-end gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <OsirisPhone
                src="/images/osiris/patient-osiris-home.png"
                alt="Osiris home in the LoveJoy patient app, with Talk to Osiris and crisis support"
                className="mx-auto w-[min(100%,16rem)]"
              />
              <div className="space-y-4">
                <OsirisPhone
                  src="/images/osiris/patient-osiris-assessment-chat.png"
                  alt="Osiris explaining assessment results in everyday language"
                  className="mx-auto w-[min(100%,16rem)]"
                />
                <div className="overflow-hidden rounded-[1.4rem]">
                  <Image
                    src="/images/osiris/osiris-individual-portrait.jpg"
                    alt="Person looking upward with a calm, hopeful expression"
                    width={720}
                    height={480}
                    className="h-44 w-full object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </div>
            <Image
              src="/images/osiris/patient-assessment-results.png"
              alt="LoveJoy Assessment Center showing completed assessments and Ask Osiris"
              width={1206}
              height={1800}
              className="mx-auto mt-5 w-[min(100%,16rem)] rounded-[1.4rem] shadow-lg md:hidden"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFF] px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative">
            <div className="overflow-hidden rounded-[1.6rem] border border-[#d9e3f4] bg-white shadow-[0_24px_50px_rgba(7,22,50,0.12)]">
              <div className="flex items-center justify-between border-b border-[#e7eef8] px-5 py-3">
                <p className="text-sm font-semibold text-navy">SOAP note</p>
                <span className="rounded-full bg-[#EAF2FF] px-3 py-1 text-xs font-semibold text-[#0A2C8C]">
                  AI draft for review
                </span>
              </div>
              <div className="grid gap-3 p-5 md:grid-cols-2">
                {[
                  ["Subjective", "Patient reports feeling overwhelmed this week and wants help preparing for the next visit."],
                  ["Objective", "Drafted from the clinician's session notes. The clinician reviews every field before signing."],
                  ["Assessment", "Clinician remains responsible for assessment and professional judgment."],
                  ["Plan", "Follow-up and next steps stay under clinician control."],
                ].map(([label, body]) => (
                  <div key={label} className="rounded-2xl bg-[#F8FBFF] p-4 ring-1 ring-[#dce5f5]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#5B6B80]">{label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#0B1B3A]">{body}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 border-t border-[#e7eef8] px-5 py-4">
                <span className="rounded-xl bg-navy px-3 py-2 text-xs font-semibold text-white">
                  Generate SOAP with AI
                </span>
                <span className="rounded-xl border border-[#dce5f5] px-3 py-2 text-xs font-semibold text-navy">
                  Save draft
                </span>
                <span className="rounded-xl border border-[#dce5f5] px-3 py-2 text-xs font-semibold text-navy">
                  Sign encounter
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted">
              Clinical workspace labels match the LoveJoy provider documentation
              flow. Drafts are not signed until the clinician reviews them.
            </p>
          </div>
          <div>
            <p className="type-eyebrow text-[#557BFF]">For clinicians</p>
            <h2 className="mt-3 type-section text-navy-deep">
              More time for the human side of care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Osiris brings AI-assisted documentation into the clinical
              workspace, helping behavioral health professionals prepare
              clinical notes while maintaining control over their work.
            </p>
            <ul className="mt-6 space-y-3">
              {osirisClinicianCapabilities.map((item) => (
                <li key={item} className="flex gap-3 text-navy">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#557BFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/osiris/osiris-clinician-portrait.jpg"
                alt="Clinician in a modern office, representing professional review of documentation"
                width={900}
                height={1200}
                className="h-56 w-full object-cover object-[center_18%]"
              />
            </div>
            <Link
              href={osirisClinicalHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
            >
              Explore the Clinical Workspace
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div>
            <p className="type-eyebrow text-[#557BFF]">For care navigators</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Make the next connection easier.
            </h2>
            <p className="mt-4 type-body text-muted">
              Osiris supports care navigators with AI-assisted communication,
              helping them prepare thoughtful outreach and maintain meaningful
              connections throughout the care journey.
            </p>
            <ul className="mt-6 space-y-3">
              {osirisNavigatorCapabilities.map((item) => (
                <li key={item} className="flex gap-3 text-navy">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#9275ED]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={osirisNavigationHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
            >
              Explore Care Navigation
              <span aria-hidden>→</span>
            </Link>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Navigators review the draft, decide what to send and log the
              outreach. Osiris does not contact patients on its own.
            </p>
          </div>
          <div className="rounded-[2rem] bg-[linear-gradient(160deg,#071632_0%,#102D78_55%,#3d2f86_100%)] p-5 md:p-7">
            <InsightsLaptop
              src="/images/osiris/navigator-outreach-workspace.png"
              alt="LoveJoy navigator workspace showing a Jane Smith outreach draft with Copy and Draft with AI"
            />
            <div className="mt-5 overflow-hidden rounded-[1.3rem]">
              <Image
                src="/images/osiris/osiris-navigator-portrait.jpg"
                alt="Care navigator in a community health office"
                width={900}
                height={700}
                className="h-40 w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071632] px-3 py-16 text-white md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <Image
                src="/images/osiris/osiris-symbol.svg"
                alt=""
                width={72}
                height={72}
                className="h-16 w-16"
              />
              <p className="mt-6 type-eyebrow text-gold">Built around people</p>
              <h2 className="mt-3 type-section">
                Intelligence you can use responsibly.
              </h2>
              <p className="mt-4 max-w-md type-body text-white/75">
                Osiris is designed to assist people and care teams while
                respecting the importance of human judgment, privacy and
                professional care.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {osirisTrustPrinciples.map((item, index) => {
                const Icon = trustIcons[index] ?? Shield;
                return (
                  <div key={item.title} className="border-t border-white/15 pt-5">
                    <Icon className="h-5 w-5 text-gold" aria-hidden />
                    <h3 className="mt-3 type-card">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/privacy-policy" className="text-white/80 underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/security-compliance" className="text-white/80 underline-offset-2 hover:underline">
              Security & Compliance
            </Link>
            <Link href="/resources/crisis" className="text-white/80 underline-offset-2 hover:underline">
              Crisis resources
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#071632] text-white">
        <Image
          src="/images/osiris/osiris-closing-landscape.jpg"
          alt="Sunrise over hills and a quiet town"
          fill
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,22,50,0.88)_0%,rgba(16,45,120,0.62)_52%,rgba(7,22,50,0.42)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Experience Osiris</p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2.2rem,1.3rem+3vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              A more human kind of intelligence.
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Discover how Osiris brings thoughtful AI assistance into the
              everyday experience of behavioral healthcare.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={osirisTalkHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
              >
                Talk to Osiris
                <span aria-hidden>→</span>
              </Link>
              <Link
                href={osirisDemoHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 type-button text-white transition hover:bg-white/10"
              >
                Schedule a Demo
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
