import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Check,
  ClipboardList,
  HeartPulse,
  MonitorSmartphone,
  Network,
  Shield,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HealthPlansAudienceSelector } from "@/components/HealthPlansAudienceSelector";
import { HealthPlansJourney } from "@/components/HealthPlansJourney";
import { HealthPlansReferralFlow } from "@/components/HealthPlansReferralFlow";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { healthPlansFaqs } from "@/lib/healthPlansPage";

const heroValues = [
  { label: "Member Engagement", Icon: Users },
  { label: "Coordinated Care", Icon: Network },
  { label: "Population Insights", Icon: BarChart3 },
] as const;

const researchHighlights = [
  {
    value: "54.6 million",
    label:
      "American adults had any mental illness in 2025, about 20.6% of adults.",
    source: "SAMHSA, 2025 NSDUH",
    href: "https://www.samhsa.gov/data/sites/default/files/reports/rpt57150/2025-nsduh-annual-national-html/2025-nsduh-annual-national.htm",
    Icon: Users,
  },
  {
    value: "49.1%",
    label:
      "Of adults with any mental illness did not receive mental health treatment in 2025.",
    source: "SAMHSA, 2025 NSDUH",
    href: "https://www.samhsa.gov/data/sites/default/files/reports/rpt57150/2025-nsduh-annual-national-html/2025-nsduh-annual-national.htm",
    Icon: HeartPulse,
  },
  {
    value: "32.6 million",
    label:
      "American adults received mental health treatment through telehealth in 2025.",
    source: "SAMHSA, 2025 NSDUH",
    href: "https://www.samhsa.gov/data/sites/default/files/reports/rpt57150/2025-nsduh-annual-national-html/2025-nsduh-annual-national.htm",
    Icon: MonitorSmartphone,
  },
] as const;

const opportunities = [
  {
    title: "Improve access",
    body: "Help members find an appropriate starting point for behavioral healthcare.",
  },
  {
    title: "Support earlier engagement",
    body: "Provide assessments and check-ins that encourage members to understand their wellbeing and seek appropriate support.",
  },
  {
    title: "Strengthen continuity",
    body: "Connect referrals, outreach, and follow-up so care teams can coordinate the next steps.",
  },
  {
    title: "Understand participation",
    body: "Give authorized teams visibility into member engagement, utilization, and available outcomes.",
  },
] as const;

const platformCapabilities = [
  {
    title: "Member experience",
    body: "Give members a connected experience for scheduling, virtual appointments, assessments, messaging, and ongoing engagement.",
  },
  {
    title: "Behavioral health assessments",
    body: "Support evidence-based screenings, mood check-ins, and measurement-informed care.",
  },
  {
    title: "Clinical workspace",
    body: "Equip participating clinicians with scheduling, virtual care, documentation, and assessment review capabilities.",
  },
  {
    title: "Care navigation",
    body: "Support referral coordination, caseload management, outreach, tasks, and follow-up.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps members reflect, understand their wellbeing, and identify appropriate next steps. Osiris is assistive technology and does not replace clinical care or emergency services.",
  },
  {
    title: "The Porch",
    body: "Support community connection, shared experiences, and ongoing engagement.",
  },
  {
    title: "Insights & Reporting",
    body: "Give authorized teams appropriate visibility into program activity, participation, engagement, and available outcomes.",
  },
] as const;

const engagementItems = [
  "Mood check-ins",
  "Behavioral health assessments",
  "Appointment scheduling",
  "Patient messaging",
  "Osiris",
  "The Porch",
  "Appointment reminders, where supported",
] as const;

const reportingItems = [
  "Program participation",
  "Appointment activity",
  "Referral status",
  "Member engagement",
  "Assessment trends",
  "Mood check-ins",
  "Navigator activity",
  "Follow-up activity",
  "Identified social needs",
  "Available behavioral health outcomes",
] as const;

const qualityItems = [
  {
    title: "Measurement-informed care",
    body: "Support appropriate use of evidence-based behavioral health assessments and review of available assessment trends.",
  },
  {
    title: "Referral visibility",
    body: "Help care teams understand the status of referrals and outstanding follow-up needs.",
  },
  {
    title: "Member engagement",
    body: "Provide insight into relevant participation and ongoing platform activity.",
  },
  {
    title: "Program evaluation",
    body: "Support evaluation of agreed program objectives using available reporting capabilities.",
  },
] as const;

const partnershipModels = [
  {
    title: "Member engagement pilot",
    body: "Explore digital behavioral health engagement for a defined member population.",
  },
  {
    title: "Behavioral health referral program",
    body: "Explore coordinated referral, outreach, and follow-up workflows.",
  },
  {
    title: "Care navigation partnership",
    body: "Explore navigation capabilities that support members experiencing barriers to behavioral healthcare.",
  },
  {
    title: "Connected behavioral health deployment",
    body: "Explore a combined technology deployment involving member engagement, clinical workflows, navigation, and organizational reporting.",
  },
] as const;

const implementationSteps = [
  {
    step: "01",
    title: "Define",
    body: "Align on the member population, program objectives, operational requirements, and evaluation criteria.",
    Icon: ClipboardList,
  },
  {
    step: "02",
    title: "Deploy",
    body: "Configure appropriate technology capabilities, organizational environments, workflows, and access permissions.",
    Icon: Network,
  },
  {
    step: "03",
    title: "Activate",
    body: "Coordinate onboarding, member engagement, and participating care team workflows.",
    Icon: Users,
  },
  {
    step: "04",
    title: "Measure",
    body: "Review program participation, utilization, engagement, and agreed evaluation measures.",
    Icon: BarChart3,
  },
] as const;

const trustItems = [
  {
    title: "Patient privacy",
    body: "Sensitive information is protected with encryption in transit and at rest. Privacy practices are described in the Privacy Policy and Notice of Privacy Practices.",
  },
  {
    title: "HIPAA-related safeguards",
    body: "Where LoveJoy creates, receives, maintains, or transmits protected health information subject to HIPAA, it applies administrative, technical, and physical safeguards.",
  },
  {
    title: "Role-based access",
    body: "Access to sensitive information is limited by role and business need.",
  },
  {
    title: "Organization-level data separation",
    body: "Organizational reporting is scoped to authorized users. Administrators do not receive unrestricted access to individual member clinical records.",
  },
  {
    title: "Secure communication",
    body: "Member, provider, and navigator experiences support secure messaging within the LoveJoy platform.",
  },
  {
    title: "Responsible AI assistance",
    body: "Osiris is a wellbeing companion, not emergency care. Assistive documentation drafts require clinician review and sign-off.",
  },
  {
    title: "Clinical oversight",
    body: "Licensed clinicians remain responsible for clinical care. LoveJoy is not an emergency or crisis service.",
  },
  {
    title: "Security documentation",
    body: "Current practices are described in the Trust Center and Security & Compliance pages. LoveJoy is preparing for an independent SOC 2 Type II examination and does not claim completed SOC 2, TX-RAMP, or HITRUST certification.",
  },
  {
    title: "Accessibility",
    body: "LoveJoy continues to improve accessibility across its website and product experiences. Full Section 508 conformance is not claimed without an appropriate assessment.",
  },
  {
    title: "Implementation governance",
    body: "Partnerships are scoped during onboarding, including workflows, users, reporting, and security requirements. Any payer data-sharing arrangement must be appropriately scoped.",
  },
] as const;

function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.35)] ${className}`}
    >
      <div
        className="aspect-[1206/2622] touch-pan-y overflow-y-scroll overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.45)_transparent]"
        tabIndex={0}
        role="region"
        aria-label={alt}
      >
        <Image
          src={src}
          alt={alt}
          width={1206}
          height={4496}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

function LaptopFrame({
  src,
  alt,
  url,
}: {
  src: string;
  alt: string;
  url: string;
}) {
  return (
    <div className="overflow-hidden rounded-t-xl border-[3px] border-navy-deep bg-white shadow-[0_24px_60px_rgba(2,24,72,0.22)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-border bg-[#F4F7FC] px-3">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 rounded bg-white px-2 py-0.5 text-[10px] text-muted ring-1 ring-border">
          {url}
        </span>
      </div>
      <Image src={src} alt={alt} width={1400} height={900} className="h-auto w-full" />
    </div>
  );
}

export function HealthPlansLanding() {
  return (
    <>
      <style>{`
        @keyframes health-plans-path {
          to { stroke-dashoffset: -56; }
        }
        .health-plans-path {
          stroke-dasharray: 7 11;
          animation: health-plans-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .health-plans-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">For Health Plans</p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              Beyond coverage.
              <br />
              <span className="text-gold">Connected care.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              A member-centered behavioral health platform designed to expand
              access, strengthen care coordination and keep members connected to
              meaningful support throughout their care journey.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Partner with LoveJoy
                <span aria-hidden>→</span>
              </Link>
              <a
                href="#lovejoy-platform"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                See How It Works
                <span aria-hidden>→</span>
              </a>
            </div>
            <ul className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {heroValues.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-sm font-medium text-white/90"
                >
                  <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto min-h-[24rem] w-full max-w-xl lg:min-h-[40rem] lg:max-w-none">
            <div className="absolute inset-y-0 left-0 right-0 overflow-hidden rounded-[2rem] lg:-right-[max(1rem,calc((100vw-80rem)/2+1rem))] lg:rounded-none">
              <Image
                src="/images/health-plans/hp-hero-member.jpg"
                alt="Member using a smartphone in a comfortable home living room"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[42%_28%] lg:object-[38%_24%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.58)_14%,rgba(4,34,104,0.16)_38%,transparent_62%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#042268] to-transparent"
              />
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 640 640"
                fill="none"
              >
                <path
                  className="health-plans-path"
                  d="M30 390 C 150 330, 230 240, 360 270 S 530 380, 620 240"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>
            <div className="absolute bottom-4 right-1 w-[38%] max-w-[10.25rem] lg:bottom-8 lg:right-2 lg:max-w-[12.25rem]">
              <div className="animate-float rotate-[-6deg]">
                <PhoneFrame
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app dashboard"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-10 md:px-4 md:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1.58fr)]">
            <p className="type-eyebrow text-navy lg:pt-3">The behavioral health landscape</p>
            <ul className="grid gap-6 md:grid-cols-3">
              {researchHighlights.map((item, index) => (
                <li
                  key={item.value}
                  className={index > 0 ? "md:border-l md:border-navy/10 md:pl-6" : undefined}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy">
                    <item.Icon className="h-4 w-4 text-gold" aria-hidden />
                  </span>
                  <p className="mt-3 font-display text-4xl text-navy-deep">{item.value}</p>
                  <p className="mt-2 type-body-sm text-muted">{item.label}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  className="mt-2 inline-flex text-sm font-medium text-navy underline-offset-2 hover:underline"
                  aria-label="SAMHSA, 2025 National Survey on Drug Use and Health"
                >
                  {item.source}
                </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 type-body-sm text-muted">
            These figures describe national adult populations. They are not
            statistics for insured members or LoveJoy customers. SAMHSA updated
            the mental illness model in the 2025 NSDUH, so these estimates are
            not directly comparable with previously published 2024 figures.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[34rem] lg:rounded-none">
            <Image
              src="/images/health-plans/hp-opportunity.jpg"
              alt="Member looking ahead with a calm, hopeful expression"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[center_18%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-[linear-gradient(90deg,transparent_58%,#ffffff_100%)] lg:block"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">The opportunity for health plans</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Turn benefits into meaningful engagement.
            </h2>
            <p className="mt-4 type-body text-muted">
              Having behavioral health coverage is only part of the journey.
              Members also need a clear starting point, access to appropriate
              care and ongoing support when challenges arise between
              appointments. LoveJoy helps health plans and their partners
              connect these experiences through one behavioral health technology
              ecosystem.
            </p>
            <ul className="mt-8 space-y-5">
              {opportunities.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold">
                    <Check
                      className="h-3.5 w-3.5 text-navy-deep"
                      aria-hidden
                      strokeWidth={2.4}
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-navy-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="lovejoy-platform"
        className="scroll-mt-28 bg-atmosphere px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy platform</p>
              <h2 className="mt-3 type-section text-navy-deep">
                One connected behavioral health experience for your members.
              </h2>
              <p className="mt-4 type-body text-muted">
                Bring together members, behavioral health clinicians, care
                navigators and organizational teams through technology designed
                to support more coordinated and continuous behavioral
                healthcare.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  href="/for-organizations/platform"
                  className="text-sm font-semibold text-navy"
                >
                  Platform overview →
                </Link>
                <Link
                  href="/for-organizations/navigation"
                  className="text-sm font-semibold text-navy"
                >
                  Care Navigation →
                </Link>
                <Link
                  href="/for-organizations/insights"
                  className="text-sm font-semibold text-navy"
                >
                  Insights & Reporting →
                </Link>
              </div>
              <p className="mt-6 type-body-sm text-muted">
                Product screens use fictional organizations and demonstration
                data. They are not actual LoveJoy or health plan results.
              </p>
            </div>
            <div className="relative pb-20">
              <LaptopFrame
                src="/images/deck-organization.png"
                alt="LoveJoy organization overview with demonstration data"
                url="organizations.lovejoy.health"
              />
              <div className="absolute -bottom-2 right-0 w-[34%] max-w-[11.5rem]">
                <div className="animate-float-delayed">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                  />
                </div>
              </div>
              <div className="absolute -left-4 bottom-8 hidden w-52 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
                <Image
                  src="/images/deck-navigator.png"
                  alt="LoveJoy navigator workspace with demonstration data"
                  width={640}
                  height={400}
                  className="h-28 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Referral and navigation
                </p>
              </div>
              <div className="absolute -right-2 top-10 hidden w-[7.25rem] overflow-hidden rounded-[1.2rem] border-[4px] border-navy-deep bg-navy-deep shadow-[0_16px_36px_rgba(2,24,72,0.2)] lg:block">
                <Image
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center with demonstration data"
                  width={400}
                  height={860}
                  className="h-44 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {platformCapabilities.map((item) => (
              <article key={item.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                />
                <div>
                  <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                  <p className="mt-2 type-body-sm text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Image
              src="/images/osiris-planet.png"
              alt="Osiris"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <Image
              src="/images/porch-icon.png"
              alt="The Porch"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <p className="type-body-sm text-muted">
              Osiris and The Porch support between-visit engagement. They do not
              replace clinical care or emergency services.{" "}
              <Link href="/osiris" className="font-medium text-navy underline-offset-2 hover:underline">
                Osiris
              </Link>
              {" · "}
              <Link href="/the-porch" className="font-medium text-navy underline-offset-2 hover:underline">
                The Porch
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          <div>
            <p className="type-eyebrow text-navy">Built around the member</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Support that continues between moments of care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Behavioral healthcare is not limited to scheduled appointments.
              LoveJoy gives members multiple ways to stay connected, reflect on
              their wellbeing and communicate with their care teams.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {engagementItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-navy"
                    aria-hidden
                    strokeWidth={2.2}
                  />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              These tools support engagement between visits. They do not provide
              continuous clinical monitoring or 24/7 human support.
            </p>
          </div>
          <div className="relative min-h-[32rem]">
            <div className="absolute inset-y-4 left-0 hidden w-[48%] overflow-hidden rounded-[1.75rem] md:block">
              <Image
                src="/images/health-plans/hp-engagement.jpg"
                alt="Member using a smartphone on a sofa at home"
                fill
                sizes="32vw"
                className="object-cover object-[center_20%]"
              />
            </div>
            <div className="relative mx-auto flex max-w-xl items-end justify-center gap-3 md:justify-end md:pr-2">
              <div className="w-[38%] max-w-[9.75rem] -rotate-6">
                <PhoneFrame
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center with demonstration data"
                />
              </div>
              <div className="z-10 w-[48%] max-w-[12rem]">
                <PhoneFrame
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app dashboard"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 left-[18%] hidden rounded-2xl bg-white px-4 py-3 shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-navy">
                BETWEEN VISITS
              </p>
              <p className="mt-1 text-sm font-medium text-navy-deep">
                Mood check-ins, assessments, Osiris, and The Porch
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="type-eyebrow text-navy">Connect members to care</p>
            <h2 className="mt-3 type-section text-navy-deep">
              From referral to follow-through.
            </h2>
            <p className="mt-4 type-body text-muted">
              Help care teams organize referrals, coordinate outreach and
              maintain visibility into the next steps of a member’s behavioral
              healthcare journey. This is operational coordination. It is not an
              automatic integration with payer eligibility, claims, or provider
              directory systems, and not every referral results in a completed
              appointment.
            </p>
          </div>
          <HealthPlansReferralFlow />
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">The member journey</p>
          <h2 className="mt-3 max-w-3xl type-section">
            A connected path to behavioral healthcare.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-white/80">
            This journey is illustrative. It shows how LoveJoy can connect
            identification, engagement, care, support, and follow-up.
          </p>
          <HealthPlansJourney />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for health plans</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Different populations. Connected behavioral health support.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            LoveJoy can explore partnerships across Medicaid managed care,
            Medicare Advantage, and commercial plans. This page does not claim
            existing contracts or universal coverage acceptance.
          </p>
          <HealthPlansAudienceSelector />
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="type-eyebrow text-navy">From engagement to insight</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Understand how members are connecting with care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Give authorized health plan and program teams visibility into
              relevant behavioral health activity, engagement and available
              outcomes through connected organizational reporting.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {reportingItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-navy"
                    aria-hidden
                    strokeWidth={2.2}
                  />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              Reporting covers LoveJoy program activity available to authorized
              teams. Demonstration data is fictional and is not a health plan
              result.
            </p>
          </div>
          <div className="relative pb-8">
            <LaptopFrame
              src="/images/deck-organization.png"
              alt="LoveJoy organization overview with demonstration data"
              url="organizations.lovejoy.health"
            />
            <div className="absolute -bottom-1 left-4 hidden w-44 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
              <Image
                src="/images/deck-navigator.png"
                alt="LoveJoy navigator workspace with demonstration data"
                width={640}
                height={400}
                className="h-20 w-full object-cover object-top"
              />
              <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                Navigator activity
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="type-eyebrow text-navy">Designed for measurement</p>
              <h2 className="mt-3 type-section text-navy-deep">
                Make behavioral health engagement more visible.
              </h2>
              <p className="mt-4 type-body text-muted">
                LoveJoy’s connected workflows support a measurement-informed
                approach to behavioral healthcare by bringing together relevant
                assessments, engagement activity, referrals and follow-up
                information. These capabilities may support quality improvement
                initiatives. They do not constitute HEDIS reporting or a claim
                that LoveJoy satisfies specific NCQA measures.
              </p>
            </div>
            <div className="flex items-end justify-center gap-4">
              <div className="w-[42%] max-w-[12.5rem]">
                <PhoneFrame
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center with demonstration data"
                />
              </div>
              <div className="hidden w-[38%] max-w-[11rem] sm:block">
                <PhoneFrame
                  src="/images/provider-app.png"
                  alt="LoveJoy provider app mood review with demonstration data"
                />
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {qualityItems.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/health-plans/hp-partnership.jpg"
              alt="Two program professionals collaborating at a table with a laptop"
              width={900}
              height={1200}
              className="h-[28rem] w-full object-cover object-[center_18%] md:h-[36rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Pilot and partnership opportunities</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Start with a focused population. Build toward broader impact.
            </h2>
            <p className="mt-4 type-body text-muted">
              Work with LoveJoy to explore targeted behavioral health programs
              aligned with your member populations, existing resources and
              organizational objectives.
            </p>
            <ul className="mt-8 divide-y divide-navy/10">
              {partnershipModels.map((item) => (
                <li key={item.title} className="py-5">
                  <h3 className="font-display text-xl text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 type-body-sm text-muted">
              Pilot cost, implementation timing, and results are not fixed in
              advance. They depend on the population, program design, and
              partnership requirements.
            </p>
            <Link
              href="/about/contact"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Discuss a Pilot
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">From partnership to program</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            A flexible approach to your behavioral health objectives.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            This is an illustrative implementation process. Timelines depend on
            the member population, security requirements, and program design.
          </p>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4">
            <span
              aria-hidden
              className="absolute left-[8%] right-[8%] top-6 hidden h-px bg-gold/70 md:block"
            />
            {implementationSteps.map((item) => (
              <li key={item.step} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy-deep">
                  <item.Icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-navy">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-xl text-navy-deep">
                  {item.title}
                </h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start gap-3">
            <Shield className="mt-1 h-6 w-6 text-navy" aria-hidden />
            <div>
              <p className="type-eyebrow text-navy">Built around trust</p>
              <h2 className="mt-3 type-section text-navy-deep">
                Responsible technology for sensitive healthcare environments.
              </h2>
              <p className="mt-4 max-w-2xl type-body text-muted">
                LoveJoy maintains a HIPAA privacy and security program and is
                preparing for an independent SOC 2 Type II examination. Review
                current practices in the{" "}
                <a
                  href="https://trust.lovejoy.health/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy underline-offset-2 hover:underline"
                >
                  Trust Center
                </a>{" "}
                and{" "}
                <Link
                  href="/security-compliance"
                  className="font-medium text-navy underline-offset-2 hover:underline"
                >
                  Security & Compliance
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trustItems.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="type-card text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">
            Questions health plans ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {healthPlansFaqs.map((item) => (
              <details key={item.question} className="group px-5 py-4 md:px-6">
                <summary className="cursor-pointer list-none text-base font-semibold text-navy-deep marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.question}
                    <span
                      aria-hidden
                      className="mt-0.5 text-lg leading-none text-navy transition group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 type-body-sm text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 type-body-sm text-muted">
            Related pages:{" "}
            <Link
              href="/for-organizations/health-systems"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Health Systems & Clinics
            </Link>
            {", "}
            <Link
              href="/for-organizations/community-health"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Community Health & FQHCs
            </Link>
            {", "}
            <Link
              href="/for-organizations/rural-health"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Rural Health
            </Link>
            {", "}
            <Link
              href="/for-organizations/government"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Government & Public Health
            </Link>
            {", and "}
            <Link
              href="/for-organizations/access"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              CMS ACCESS
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/health-plans/hp-closing.jpg"
          alt="Community landscape and city skyline at dusk"
          fill
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.82)_0%,rgba(4,34,104,0.58)_48%,rgba(4,34,104,0.28)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Let’s improve member health</p>
            <h2 className="mt-3 max-w-xl type-section">
              Help more members find their way{" "}
              <span className="text-gold">to care.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to activate behavioral health benefits,
              strengthen care coordination and help members stay connected to
              meaningful support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Partner with LoveJoy
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Schedule a Conversation
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OrganizationRelatedNav
        links={[
          { href: "/for-organizations/platform", label: "Platform" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/insights", label: "Insights & Reporting" },
          {
            href: "/for-organizations/health-systems",
            label: "Health Systems & Clinics",
          },
          {
            href: "/for-organizations/community-health",
            label: "Community Health & FQHCs",
          },
          { href: "/for-organizations/rural-health", label: "Rural Health" },
          {
            href: "/for-organizations/government",
            label: "Government & Public Health",
          },
          { href: "/for-organizations/access", label: "CMS ACCESS" },
          { href: "/osiris", label: "Osiris" },
          { href: "/the-porch", label: "The Porch" },
        ]}
      />
    </>
  );
}
