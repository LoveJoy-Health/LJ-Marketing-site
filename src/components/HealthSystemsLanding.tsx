import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Check,
  HeartHandshake,
  Network,
  Shield,
  Stethoscope,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HealthSystemsAudienceSelector } from "@/components/HealthSystemsAudienceSelector";
import { HealthSystemsJourney } from "@/components/HealthSystemsJourney";
import { HealthSystemsReferralFlow } from "@/components/HealthSystemsReferralFlow";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { healthSystemsFaqs } from "@/lib/healthSystemsPage";

const heroValues = [
  { label: "Extend Clinical Capacity", Icon: Stethoscope },
  { label: "Connect Care Workflows", Icon: Network },
  { label: "Understand Program Performance", Icon: BarChart3 },
] as const;

const researchHighlights = [
  {
    value: "154 million",
    label:
      "Americans lived in a designated Mental Health Professional Shortage Area as of September 29, 2026, about 45% of the U.S. population.",
    source: "HRSA State of the Behavioral Health Workforce, December 2026",
    href: "https://bhw.hrsa.gov/sites/default/files/bureau-health-workforce/data-research/State-of-the-Behavioral-Health-Workforce.pdf",
  },
  {
    value: "50,330",
    label:
      "Projected psychiatrist workforce shortage by 2039, measured in full-time equivalents.",
    source: "HRSA health workforce projections, December 2026",
    href: "https://bhw.hrsa.gov/data-research/projecting-health-workforce-supply-demand",
  },
  {
    value: "130,570",
    label:
      "Projected mental health counselor workforce shortage by 2039, measured in full-time equivalents.",
    source: "HRSA health workforce projections, December 2026",
    href: "https://bhw.hrsa.gov/data-research/projecting-health-workforce-supply-demand",
  },
] as const;

const challenges = [
  {
    title: "Limited clinical capacity",
    body: "Growing behavioral health needs can place additional pressure on existing clinical teams.",
  },
  {
    title: "Fragmented referrals",
    body: "Identifying a behavioral health need does not always result in a completed appointment or ongoing treatment.",
  },
  {
    title: "Gaps between appointments",
    body: "Patients may experience changing symptoms, practical barriers, and unanswered questions between clinical visits.",
  },
  {
    title: "Limited operational visibility",
    body: "Clinical and organizational teams need appropriate information to understand engagement, care activity, and follow-up needs.",
  },
] as const;

const platformCapabilities = [
  {
    title: "Clinical workspace",
    body: "Equip behavioral health professionals with scheduling, virtual appointments, clinical documentation, assessment review, and patient communication tools.",
  },
  {
    title: "Virtual behavioral healthcare",
    body: "Support convenient access to behavioral health appointments through connected patient and provider experiences.",
  },
  {
    title: "Care navigation",
    body: "Give care teams a dedicated workspace for caseload management, referrals, outreach, tasks, and follow-up.",
  },
  {
    title: "Behavioral health assessments",
    body: "Support evidence-based screenings, mood check-ins, and ongoing measurement.",
  },
  {
    title: "Patient messaging",
    body: "Help patients communicate with their care teams between scheduled appointments.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps individuals reflect, understand their wellbeing, and identify appropriate next steps. Osiris is assistive technology and does not replace clinical care or emergency services.",
  },
  {
    title: "The Porch",
    body: "Support community connection, shared experiences, and ongoing patient engagement.",
  },
  {
    title: "Insights & Reporting",
    body: "Give authorized organizational teams appropriate visibility into utilization, engagement, referral activity, and available behavioral health outcomes.",
  },
] as const;

const clinicalCapabilities = [
  "Provider scheduling",
  "Virtual visits",
  "Patient history",
  "Behavioral health assessment review",
  "SOAP documentation",
  "Clinical sign-off",
  "Patient messaging",
  "Assistive documentation drafts, reviewed and signed by the clinician",
] as const;

const advantageItems = [
  {
    icon: Users,
    title: "Extend clinical capacity",
    body: "Equip existing providers and explore additional clinical service partnerships where appropriate.",
  },
  {
    icon: Network,
    title: "Strengthen care coordination",
    body: "Connect referrals, outreach, and follow-up through dedicated navigation workflows.",
  },
  {
    icon: HeartHandshake,
    title: "Support patient engagement",
    body: "Keep patients connected through messaging, assessments, Osiris, and The Porch.",
  },
  {
    icon: Stethoscope,
    title: "Advance whole-person care",
    body: "Help teams consider behavioral health needs alongside practical barriers and ongoing support.",
  },
] as const;

const partnershipModels = [
  {
    title: "Bring your own providers",
    body: "Equip your organization’s employed or affiliated behavioral health clinicians with the LoveJoy technology platform.",
  },
  {
    title: "Extend clinical capacity",
    body: "Explore access to LoveJoy-affiliated behavioral health professionals, subject to provider availability, licensing, credentialing, and applicable requirements.",
  },
  {
    title: "Care navigation and coordination",
    body: "Explore dedicated referral, outreach, navigation, and follow-up workflows.",
  },
  {
    title: "Connected program deployment",
    body: "Explore a combined approach bringing together clinical workflows, patient engagement, care navigation, and organizational reporting.",
  },
] as const;

const reportingItems = [
  "Appointment activity",
  "Patient engagement",
  "Referral status",
  "Assessment trends",
  "Navigator activity",
  "Program participation",
  "Available behavioral health outcomes",
  "Organization-level utilization",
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
    body: "Organizational reporting is scoped to authorized users. Administrators do not receive unrestricted access to individual patient clinical records.",
  },
  {
    title: "Secure communication",
    body: "Patient, provider, and navigator experiences support secure messaging within the LoveJoy platform.",
  },
  {
    title: "Clinical oversight",
    body: "Licensed clinicians remain responsible for clinical care. LoveJoy is not an emergency or crisis service.",
  },
  {
    title: "Responsible AI assistance",
    body: "Osiris is a wellbeing companion, not emergency care. Assistive SOAP drafts require clinician review and sign-off.",
  },
  {
    title: "Accessibility",
    body: "LoveJoy continues to improve accessibility across its website and product experiences. Full Section 508 conformance is not claimed without an appropriate assessment.",
  },
  {
    title: "Security documentation",
    body: "Current practices are described in the Trust Center and Security & Compliance pages. LoveJoy is preparing for an independent SOC 2 Type II examination and does not claim completed SOC 2, TX-RAMP, or HITRUST certification.",
  },
  {
    title: "Organizational implementation",
    body: "Partnerships are scoped during onboarding, including workflows, users, reporting, and security requirements. This page does not claim HL7, FHIR, Epic, or Oracle Health integrations.",
  },
] as const;

const implementationSteps = [
  {
    step: "01",
    title: "Understand",
    body: "Review the organization’s existing workflows, patient populations, clinical resources, and program objectives.",
  },
  {
    step: "02",
    title: "Align",
    body: "Identify appropriate technology capabilities, service configurations, and security requirements.",
  },
  {
    step: "03",
    title: "Configure",
    body: "Prepare organizational environments, roles, workflows, and reporting configurations.",
  },
  {
    step: "04",
    title: "Launch",
    body: "Coordinate onboarding, training, and deployment according to the agreed implementation plan.",
  },
  {
    step: "05",
    title: "Evaluate",
    body: "Review program activity, stakeholder feedback, and available performance information.",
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

export function HealthSystemsLanding() {
  return (
    <>
      <style>{`
        @keyframes health-systems-path {
          to { stroke-dashoffset: -56; }
        }
        .health-systems-path {
          stroke-dasharray: 7 11;
          animation: health-systems-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .health-systems-path { animation: none; }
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
            <p className="animate-fade-up type-eyebrow text-gold">
              For Health Systems & Clinics
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              Extend your care.
              <br />
              Expand behavioral{" "}
              <span className="text-gold">health access.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              A connected behavioral health platform designed to work alongside
              your care teams, strengthen coordination, streamline referral
              workflows and keep patients engaged throughout their care journey.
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
                src="/images/health-systems/hs-hero-clinicians.jpg"
                alt="Physician and behavioral health clinician reviewing a tablet in an outpatient clinic"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[48%_18%] lg:object-[42%_16%]"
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
                  className="health-systems-path"
                  d="M30 390 C 150 330, 230 240, 360 270 S 530 380, 620 240"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>
            <div className="absolute bottom-4 right-1 w-[34%] max-w-[9.25rem] lg:bottom-10 lg:right-3 lg:max-w-[11rem]">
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
          <p className="type-eyebrow text-navy">The health system opportunity</p>
          <h2 className="mt-3 max-w-3xl type-heading text-navy-deep">
            Behavioral healthcare demand is growing. Care capacity must evolve.
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {researchHighlights.map((item, index) => (
              <li
                key={item.value}
                className={index > 0 ? "md:border-l md:border-navy/10 md:pl-6" : undefined}
              >
                <p className="font-display text-4xl text-navy-deep">{item.value}</p>
                <p className="mt-2 type-body-sm text-muted">{item.label}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex text-sm font-medium text-navy underline-offset-2 hover:underline"
                >
                  {item.source}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 type-body-sm text-muted">
            Shortage-area figures describe current designated need. Workforce
            shortage figures are 2039 projections, not current vacancies. These
            are not LoveJoy results.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[32rem]">
            <Image
              src="/images/health-systems/hs-facility.jpg"
              alt="Contemporary outpatient clinic exterior at golden hour"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(90deg,transparent_62%,rgba(255,255,255,0.55)_100%)]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">The challenge</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Behavioral health is essential to whole-person care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Healthcare organizations are working to meet growing behavioral
              health needs while managing limited clinical capacity, fragmented
              referral pathways and gaps in patient engagement. LoveJoy brings
              together technology and care coordination capabilities designed to
              help organizations strengthen the behavioral health services they
              already deliver.
            </p>
            <ul className="mt-8 space-y-5">
              {challenges.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-navy"
                    aria-hidden
                    strokeWidth={2.2}
                  />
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
              <p className="type-eyebrow text-navy">The LoveJoy solution</p>
              <h2 className="mt-3 type-section text-navy-deep">
                One connected behavioral health platform for health systems and
                clinics.
              </h2>
              <p className="mt-4 type-body text-muted">
                Bring patients, clinicians, care navigators and organizational
                teams together through technology designed to support more
                accessible, coordinated and continuous behavioral healthcare.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  href="/for-organizations/platform"
                  className="text-sm font-semibold text-navy"
                >
                  Platform overview →
                </Link>
                <Link
                  href="/for-providers/platform"
                  className="text-sm font-semibold text-navy"
                >
                  Clinical Workspace →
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
                data. They are not actual LoveJoy results.
              </p>
            </div>
            <div className="relative pb-20">
              <LaptopFrame
                src="/images/deck-organization.png"
                alt="LoveJoy organization overview with demonstration data"
                url="organizations.lovejoy.health"
              />
              <div className="absolute -bottom-2 right-0 w-[34%] max-w-[11rem]">
                <div className="animate-float-delayed">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                  />
                </div>
              </div>
              <div className="absolute -left-3 bottom-20 hidden w-48 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
                <Image
                  src="/images/deck-navigator.png"
                  alt="LoveJoy navigator workspace with demonstration data"
                  width={640}
                  height={400}
                  className="h-24 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Referral and navigation
                </p>
              </div>
              <div className="absolute right-[30%] top-14 hidden w-28 overflow-hidden rounded-[1.2rem] border-[4px] border-navy-deep bg-navy-deep shadow-[0_16px_36px_rgba(2,24,72,0.2)] lg:block">
                <Image
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center with demonstration data"
                  width={400}
                  height={860}
                  className="h-40 w-full object-cover object-top"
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
              replace clinical care or emergency services.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="type-eyebrow text-navy">Built for clinicians</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Give your care teams the tools to stay focused on care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Support behavioral health professionals throughout their clinical
              workflows, from scheduled appointments and assessment review to
              documentation and ongoing patient communication.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {clinicalCapabilities.map((item) => (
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
              Assistive documentation drafts are not finalized until a clinician
              reviews and signs them. LoveJoy does not provide e-prescribing or
              pharmacy integrations.
            </p>
          </div>
          <div className="relative mx-auto grid w-full max-w-2xl items-center gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="order-2 grid gap-3 md:order-1">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05]">
                <Image
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app showing an upcoming appointment"
                  width={640}
                  height={400}
                  className="h-24 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Upcoming appointment
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05]">
                <Image
                  src="/images/provider-app.png"
                  alt="LoveJoy provider app showing patient history and clinical review"
                  width={640}
                  height={400}
                  className="h-24 w-full object-cover object-[center_28%]"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Patient history and review
                </p>
              </div>
            </div>
            <div className="order-1 mx-auto w-[15.5rem] md:order-2 md:w-[17rem]">
              <PhoneFrame
                src="/images/provider-app.png"
                alt="LoveJoy provider app patient chart with demonstration data"
              />
            </div>
            <div className="order-3 grid gap-3">
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05]">
                <Image
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center showing assessment history"
                  width={640}
                  height={400}
                  className="h-24 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Assessment history
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05]">
                <Image
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app showing a message waiting for the care team"
                  width={640}
                  height={400}
                  className="h-24 w-full object-cover object-[center_62%]"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Patient message
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="type-eyebrow text-navy">Connect the next step</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A referral should lead to care, not another disconnected process.
            </h2>
            <p className="mt-4 type-body text-muted">
              LoveJoy helps care teams organize behavioral health referrals,
              coordinate outreach and maintain visibility into the next steps of
              a patient’s care journey. This is operational coordination. It is
              not an automatic referral from an external EHR, and not every
              referral results in a completed appointment.
            </p>
          </div>
          <HealthSystemsReferralFlow />
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">The LoveJoy advantage</p>
          <h2 className="mt-3 max-w-3xl type-section">
            Strengthen care. Expand access. Stay connected.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-white/80">
            These are strategic objectives for a LoveJoy partnership. They are
            not measured LoveJoy performance results.
          </p>
          <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {advantageItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={index > 0 ? "xl:border-l xl:border-white/15 xl:pl-6" : undefined}
                >
                  <Icon className="h-6 w-6 text-gold" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                  <p className="mt-2 type-body-sm text-white/75">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for your organization</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Flexible for health systems, clinics and care networks.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            LoveJoy can support outpatient and clinic-based behavioral health
            workflows. This page does not claim acute psychiatric consultation,
            emergency department coverage, or inpatient psychiatric services.
          </p>
          <HealthSystemsAudienceSelector />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div className="overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/health-systems/hs-journey.jpg"
                alt="Clinician speaking with an older adult patient in an outpatient exam room"
                width={900}
                height={680}
                className="h-[22rem] w-full object-cover md:h-[28rem]"
              />
            </div>
            <div>
              <p className="type-eyebrow text-navy">The patient journey</p>
              <h2 className="mt-3 type-section text-navy-deep">
                From assessment to ongoing care.
              </h2>
              <p className="mt-4 type-body text-muted">
                Behavioral healthcare extends beyond a single appointment.
                LoveJoy connects multiple touchpoints to support continuity
                throughout the patient journey. This journey is illustrative.
              </p>
            </div>
          </div>
          <HealthSystemsJourney />
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="type-eyebrow text-navy">Insights that support care</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Understand how your behavioral health programs are performing.
            </h2>
            <p className="mt-4 type-body text-muted">
              Give authorized organizational teams visibility into care activity,
              engagement and available behavioral health outcomes through
              connected reporting capabilities.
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
              LoveJoy does not currently provide automated HEDIS reporting,
              claims processing, reimbursement optimization, EHR
              synchronization, or regulatory reporting. Demonstration data is
              fictional.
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

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/health-systems/hs-partnership.jpg"
              alt="Clinical team reviewing information together in a hospital conference room"
              width={900}
              height={1200}
              className="h-[28rem] w-full object-cover object-[center_18%] md:h-[36rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Partner with LoveJoy</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Your care model. Extended by LoveJoy.
            </h2>
            <p className="mt-4 type-body text-muted">
              Every healthcare organization has different clinical resources,
              operational needs and technology requirements. Work with LoveJoy
              to explore a partnership aligned with your existing infrastructure
              and behavioral health objectives.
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
              LoveJoy can complement an organization’s existing clinical
              resources. Service availability and implementation timelines
              depend on the organization, licensing, and program requirements.
            </p>
            <Link
              href="/about/contact"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Partner with LoveJoy
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">From partnership to practice</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Built around your clinical and operational requirements.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            This is an illustrative implementation process. Timelines depend on
            the organization’s workflows, security requirements, and clinical
            resources.
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {implementationSteps.map((item, index) => (
              <li
                key={item.step}
                className={`relative ${
                  index < implementationSteps.length - 1
                    ? "md:after:absolute md:after:left-[calc(100%-0.5rem)] md:after:top-5 md:after:h-px md:after:w-6 md:after:bg-gold"
                    : ""
                }`}
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-navy">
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
              <h2 className="type-section text-navy-deep">
                Built around trust. Designed for responsible care.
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
            Questions health systems and clinics ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {healthSystemsFaqs.map((item) => (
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
              href="/for-organizations/health-plans"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Health Plans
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
          src="/images/health-systems/hs-closing.jpg"
          alt="Contemporary hospital campus at dusk"
          fill
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.88)_0%,rgba(4,34,104,0.7)_48%,rgba(4,34,104,0.38)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Let’s extend care together</p>
            <h2 className="mt-3 max-w-xl type-section">
              Build a more complete,{" "}
              <span className="text-gold">connected care experience.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to expand behavioral healthcare access,
              strengthen care coordination and help patients stay connected to
              the support they need.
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
          { href: "/for-providers/platform", label: "Clinical Workspace" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/insights", label: "Insights & Reporting" },
          {
            href: "/for-organizations/community-health",
            label: "Community Health & FQHCs",
          },
          { href: "/for-organizations/rural-health", label: "Rural Health" },
          { href: "/for-organizations/health-plans", label: "Health Plans" },
          {
            href: "/for-organizations/government",
            label: "Government & Public Health",
          },
          { href: "/for-organizations/access", label: "CMS ACCESS" },
        ]}
      />
    </>
  );
}
