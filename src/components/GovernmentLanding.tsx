import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Check,
  Handshake,
  HeartHandshake,
  Layers,
  Network,
  Shield,
  Stethoscope,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GovernmentAudienceSelector } from "@/components/GovernmentAudienceSelector";
import { GovernmentProcurement } from "@/components/GovernmentProcurement";
import { GovernmentUseCases } from "@/components/GovernmentUseCases";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { governmentFaqs, governmentProcurement } from "@/lib/governmentPage";

const heroValues = [
  { label: "Program Implementation", Icon: Stethoscope },
  { label: "Care Coordination & Navigation", Icon: HeartHandshake },
  { label: "Population Insights & Reporting", Icon: BarChart3 },
] as const;

const priorities = [
  {
    icon: Users,
    title: "Expand Access",
    body: "Help communities connect with appropriate behavioral healthcare and support.",
  },
  {
    icon: Network,
    title: "Strengthen Coordination",
    body: "Connect referral, navigation and follow-up workflows.",
  },
  {
    icon: HeartHandshake,
    title: "Support Workforce Capacity",
    body: "Give care teams practical tools to manage caseloads and patient engagement.",
  },
  {
    icon: BarChart3,
    title: "Measure Program Performance",
    body: "Support visibility into utilization, engagement and available outcomes.",
  },
] as const;

const researchHighlights = [
  {
    value: "40 states",
    label:
      "Have signed CMS’s voluntary Investing in Health Outcomes pledge, which prioritizes prevention, chronic disease, and behavioral health outcomes.",
    source: "Medicaid.gov, as of November 19, 2026",
    href: "https://www.medicaid.gov/medicaid/quality-of-care/investing-health-outcomes/state-partners",
  },
  {
    value: "2024",
    label:
      "State reporting of behavioral health measures on the Medicaid Adult Core Set became mandatory.",
    source: "CMS Medicaid Adult Core Set guidance",
    href: "https://www.medicaid.gov/medicaid/quality-of-care/performance-measurement/adult-and-child-health-care-quality-measures/adult-health-care-quality-measures",
  },
  {
    value: "$50B",
    label:
      "CMS Rural Health Transformation Program investment over five fiscal years, 2026 through 2030.",
    source: "CMS Rural Health Transformation Program",
    href: "https://www.cms.gov/priorities/rural-health-transformation-rht-program/overview",
  },
] as const;

const ecosystemNodes = [
  {
    label: "Program administrators",
    image: "/images/government/partnership.jpg",
    alt: "Healthcare professional reviewing program information on a laptop",
    className: "left-1/2 top-1 -translate-x-1/2",
  },
  {
    label: "Participating organizations",
    image: "/images/government/rural-clinic.jpg",
    alt: "Small community clinic on a rural American main street",
    className: "right-[6%] top-[14%]",
  },
  {
    label: "Behavioral health clinicians",
    image: "/images/government/clinician.jpg",
    alt: "Behavioral health clinician in a community clinic office",
    className: "right-1 top-1/2 -translate-y-1/2",
  },
  {
    label: "Patients and communities",
    image: "/images/government/family.jpg",
    alt: "Multigenerational family walking together on a neighborhood sidewalk",
    className: "bottom-[10%] right-[8%]",
  },
  {
    label: "Community resource organizations",
    image: "/images/government/outreach.jpg",
    alt: "Community health worker speaking with an older adult outside a neighborhood clinic",
    className: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    label: "Care navigators",
    image: "/images/community-health/navigator.jpg",
    alt: "Care navigator in a community health center hallway",
    className: "left-1 top-1/2 -translate-y-1/2",
  },
] as const;

const platformCapabilities = [
  {
    title: "Patient experience",
    body: "Support registration, scheduling, virtual appointments, assessments, messaging and ongoing engagement.",
  },
  {
    title: "Clinical workspace",
    body: "Support provider scheduling, virtual care delivery, clinical documentation and assessment review.",
  },
  {
    title: "Care navigation",
    body: "Give care teams a dedicated workspace for caseload management, referral tracking, outreach, tasks and follow-up.",
  },
  {
    title: "Social needs coordination",
    body: "Help care teams identify practical barriers and coordinate access to appropriate community resources.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps individuals reflect, understand their wellbeing and identify appropriate next steps. Osiris is assistive technology, not a replacement for clinical care or emergency services.",
  },
  {
    title: "The Porch",
    body: "Support community connection, shared experiences and ongoing engagement.",
  },
  {
    title: "Insights & Reporting",
    body: "Provide authorized organizational teams with visibility into program activity, utilization, engagement and available outcomes.",
  },
] as const;

const reportingItems = [
  "Program enrollment and participation",
  "Appointment utilization",
  "Referral-related operations",
  "Patient engagement",
  "Assessment trends",
  "Navigator activity",
  "Follow-up activity",
  "Available behavioral health outcomes",
  "Organization-level reporting",
] as const;

const partnershipModels = [
  {
    icon: Handshake,
    title: "Prime and subcontracting opportunities",
    body: "Explore direct contracting opportunities and partnerships with government prime contractors, subject to applicable solicitation requirements and eligibility.",
  },
  {
    icon: Layers,
    title: "Technology deployment",
    body: "Deploy LoveJoy’s connected behavioral health technology within appropriate organizational and program environments.",
  },
  {
    icon: Stethoscope,
    title: "Program implementation",
    body: "Explore implementation planning, onboarding, workflow configuration and operational support aligned with program requirements.",
  },
  {
    icon: HeartHandshake,
    title: "Clinical and care coordination partnerships",
    body: "Explore behavioral healthcare and navigation partnerships, subject to provider availability, licensing, staffing and applicable requirements.",
  },
] as const;

const trustItems = [
  {
    title: "Patient privacy",
    body: "Sensitive information is protected with encryption in transit and at rest. Privacy practices are described in the Privacy Policy and Notice of Privacy Practices.",
  },
  {
    title: "HIPAA-related safeguards",
    body: "Where LoveJoy creates, receives, maintains, or transmits protected health information subject to HIPAA, it applies administrative, technical, and physical safeguards and handles that information according to applicable legal and contractual requirements.",
  },
  {
    title: "Role-based access",
    body: "Access to sensitive information is limited by role and business need, with authentication controls designed to prevent unauthorized use.",
  },
  {
    title: "Organization-level data separation",
    body: "Organizational reporting is scoped to authorized users. Administrators do not receive unrestricted access to individual patient clinical records.",
  },
  {
    title: "Secure communication",
    body: "Patient, provider, and navigator experiences support secure messaging and communication within the LoveJoy platform.",
  },
  {
    title: "Clinical oversight",
    body: "Licensed clinicians remain responsible for clinical care. Local crisis protocols still apply, and Osiris and The Porch are not crisis services.",
  },
  {
    title: "Responsible AI assistance",
    body: "Osiris is a wellbeing companion, not emergency care. Care teams do not see Osiris conversations, and Osiris does not replace a clinician.",
  },
  {
    title: "Accessibility",
    body: "LoveJoy continues to improve accessibility across its website and product experiences. Full Section 508 conformance is not claimed without an appropriate assessment.",
  },
  {
    title: "Security documentation",
    body: "Current practices are described in the Trust Center and Security & Compliance pages. Additional review materials can be requested during procurement.",
  },
  {
    title: "Implementation governance",
    body: "Partnerships are scoped during onboarding, including which workflows, users, reporting, and security requirements a given program will use.",
  },
] as const;

const implementationSteps = [
  {
    step: "01",
    title: "Understand",
    body: "Review program objectives, populations, existing workflows and operational requirements.",
  },
  {
    step: "02",
    title: "Align",
    body: "Identify relevant technology capabilities, service configurations, security requirements and implementation responsibilities.",
  },
  {
    step: "03",
    title: "Configure",
    body: "Prepare appropriate organizational environments, roles, workflows and reporting configurations.",
  },
  {
    step: "04",
    title: "Launch",
    body: "Coordinate onboarding, training and deployment activities according to the agreed implementation plan.",
  },
  {
    step: "05",
    title: "Evaluate",
    body: "Review program activity, stakeholder feedback and available performance information to inform ongoing improvements.",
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

export function GovernmentLanding() {
  return (
    <>
      <style>{`
        @keyframes government-path {
          to { stroke-dashoffset: -56; }
        }
        .government-path {
          stroke-dasharray: 7 11;
          animation: government-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .government-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-6 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              For Government & Public Health
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              Stronger systems.
              <br />
              <span className="text-gold">Healthier communities.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Modern behavioral health technology that helps public agencies and
              their partners expand access to care, coordinate services, engage
              communities and gain meaningful visibility into program
              performance.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore Partnership
                <span aria-hidden>→</span>
              </Link>
              <a
                href="#lovejoy-solution"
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
                src="/images/government/hero-professional.jpg"
                alt="Public health professional standing in an American civic neighborhood"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[36%_10%] lg:object-[30%_12%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.58)_14%,rgba(4,34,104,0.16)_38%,transparent_62%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#042268] to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,230,18,0.28),transparent_70%)]"
              />
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 640 640"
                fill="none"
              >
                <path
                  className="government-path"
                  d="M30 390 C 150 330, 230 240, 360 270 S 530 380, 620 240"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>
            <div className="absolute bottom-3 right-0 w-[32%] max-w-[8.75rem] lg:bottom-8 lg:-right-2 lg:max-w-[10.5rem]">
              <div className="animate-float rotate-[-5deg]">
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
          <h2 className="type-heading text-navy-deep">
            Technology aligned with public health priorities.
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {priorities.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className={index > 0 ? "xl:border-l xl:border-navy/10 xl:pl-6" : undefined}
                >
                  <Icon className="h-5 w-5 text-navy" aria-hidden />
                  <h3 className="mt-3 font-display text-xl text-navy-deep">{item.title}</h3>
                  <p className="mt-2 type-body-sm text-muted">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[32rem]">
            <Image
              src="/images/government/cityscape.jpg"
              alt="American city skyline at golden hour"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">The public health opportunity</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A national focus on better behavioral healthcare.
            </h2>
            <p className="mt-4 type-body text-muted">
              Public agencies across the country are working to strengthen
              behavioral healthcare access, improve coordination between
              services and build more accountable, sustainable care delivery
              models. LoveJoy brings together technology capabilities that can
              support these objectives.
            </p>
            <ul className="mt-8 space-y-6">
              {researchHighlights.map((item) => (
                <li key={item.value} className="border-l-2 border-gold pl-4">
                  <p className="font-display text-3xl text-navy-deep">{item.value}</p>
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
              These developments describe the public-sector environment. They
              are not LoveJoy program results, and LoveJoy is not a participant
              in the CMS Investing in Health Outcomes pledge or a Rural Health
              Transformation Program vendor. SAMHSA’s current strategic
              priorities also emphasize access to evidence-based treatment,
              crisis services, and recovery.{" "}
              <a
                href="https://www.samhsa.gov/about/strategic-priorities"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                SAMHSA Strategic Priorities, updated September 10, 2025
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section
        id="lovejoy-solution"
        className="scroll-mt-28 bg-atmosphere px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy solution</p>
              <h2 className="mt-3 type-section text-navy-deep">
                A connected behavioral health infrastructure for public
                programs.
              </h2>
              <p className="mt-4 type-body text-muted">
                Bring together patients, clinicians, care navigators, community
                resources and program leadership through one connected
                technology ecosystem designed to support coordinated and
                continuous behavioral healthcare.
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
                data. They are not actual LoveJoy results.
              </p>
            </div>
            <div className="relative pb-16">
              <LaptopFrame
                src="/images/deck-organization.png"
                alt="LoveJoy organization overview with demonstration data"
                url="organizations.lovejoy.health"
              />
              <div className="absolute -bottom-1 right-2 w-[32%] max-w-[10.5rem]">
                <div className="animate-float-delayed">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                  />
                </div>
              </div>
              <div className="absolute -left-2 bottom-16 hidden w-44 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
                <Image
                  src="/images/deck-navigator.png"
                  alt="LoveJoy navigator workspace with demonstration data"
                  width={640}
                  height={400}
                  className="h-20 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Navigator workspace
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {platformCapabilities.map((item) => (
              <article key={item.title} className="border-t border-navy/10 pt-5">
                <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="connected-infrastructure"
        className="scroll-mt-28 bg-white px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="type-eyebrow text-navy">Connected public health</p>
            <h2 className="mt-3 type-section text-navy-deep">
              From fragmented services to coordinated care.
            </h2>
            <p className="mt-4 type-body text-muted">
              Public behavioral health programs often involve multiple
              organizations, care teams and community resources. LoveJoy
              provides technology designed to help participating teams
              coordinate the patient journey and maintain visibility into
              relevant care activity.
            </p>
          </div>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="relative mx-auto hidden w-full max-w-[38rem] pb-12 md:block">
              <div className="relative aspect-square">
              <svg
                aria-hidden
                className="absolute inset-[14%] h-[72%] w-[72%]"
                viewBox="0 0 400 400"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="128"
                  stroke="#042268"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
                <path className="government-path" d="M200 58 V148" stroke="#ffe612" strokeWidth="2.4" />
                <path className="government-path" d="M318 92 L248 162" stroke="#ffe612" strokeWidth="2.4" />
                <path className="government-path" d="M342 200 H252" stroke="#ffe612" strokeWidth="2.4" />
                <path className="government-path" d="M318 308 L248 238" stroke="#ffe612" strokeWidth="2.4" />
                <path className="government-path" d="M200 342 V252" stroke="#ffe612" strokeWidth="2.4" />
                <path className="government-path" d="M58 200 H148" stroke="#ffe612" strokeWidth="2.4" />
              </svg>
              <div className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy shadow-[0_18px_40px_rgba(2,24,72,0.28)] md:h-28 md:w-28">
                <Image
                  src="/images/logo-icon-circle.png"
                  alt="LoveJoy Health"
                  width={112}
                  height={112}
                  className="h-full w-full rounded-full"
                />
              </div>
              {ecosystemNodes.map((node) => (
                <figure
                  key={node.label}
                  className={`absolute z-10 w-[7.2rem] text-center md:w-[8.2rem] ${node.className}`}
                >
                  <div className="mx-auto h-[4.6rem] w-[4.6rem] overflow-hidden rounded-full ring-4 ring-white shadow-[0_12px_28px_rgba(2,24,72,0.16)] md:h-20 md:w-20">
                    <Image
                      src={node.image}
                      alt={node.alt}
                      width={160}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs font-semibold leading-4 text-navy-deep">
                    {node.label}
                  </figcaption>
                </figure>
              ))}
              </div>
            </div>
            <ul className="grid gap-4 md:hidden">
              {ecosystemNodes.map((node) => (
                <li
                  key={node.label}
                  className="flex items-center gap-4 rounded-2xl bg-[#f7f4ee] p-3"
                >
                  <div className="h-14 w-14 overflow-hidden rounded-full">
                    <Image
                      src={node.image}
                      alt={node.alt}
                      width={112}
                      height={112}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-semibold text-navy-deep">{node.label}</span>
                </li>
              ))}
            </ul>
            <div>
              <ul className="space-y-3">
                {[
                  "Program administrators can review authorized activity without unrestricted access to individual clinical records.",
                  "Participating healthcare organizations can keep referral and follow-up workflows visible.",
                  "Behavioral health clinicians can document care, communicate, and review assessments.",
                  "Care navigators can coordinate outreach, referrals, and social needs.",
                  "Community resource organizations remain partners. LoveJoy does not automatically exchange data with every external organization.",
                  "Patients and communities can stay connected through the LoveJoy patient experience.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-navy"
                      aria-hidden
                      strokeWidth={2.2}
                    />
                    <span className="type-body text-navy-deep">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 type-body-sm text-muted">
                LoveJoy supports coordinated workflows. It does not provide
                unrestricted cross-agency data sharing, automatic EHR
                interoperability, or statewide health information exchange.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">Public sector applications</p>
          <h2 className="mt-3 max-w-3xl type-section">
            Flexible for your agency, program and population.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-white/80">
            LoveJoy can support a range of government and public health
            initiatives. These are potential applications, not completed
            government implementations or existing agency contracts.
          </p>
          <GovernmentAudienceSelector />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for real-world programs</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Turn behavioral health priorities into coordinated action.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            These scenarios show how LoveJoy could support public programs.
            They are illustrative applications of existing product capabilities,
            not completed government implementations.
          </p>
          <GovernmentUseCases />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="type-eyebrow text-navy">From program activity to insight</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Understand how your programs are reaching people.
            </h2>
            <p className="mt-4 type-body text-muted">
              Help authorized program administrators and organizational teams
              understand participation, engagement and care activity through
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
              LoveJoy does not currently provide automated federal reporting,
              Medicaid claims processing, HEDIS submissions, or regulatory
              reporting. Demonstration data is fictional.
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
              src="/images/government/partnership.jpg"
              alt="Healthcare professional reviewing program information on a laptop"
              width={900}
              height={1200}
              className="h-[28rem] w-full object-cover object-[center_18%] md:h-[40rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Partnership & contracting</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Your partner in behavioral health modernization.
            </h2>
            <p className="mt-4 type-body text-muted">
              Work with LoveJoy Health to explore technology deployment,
              behavioral health program support, care coordination and
              implementation partnerships aligned with your organization’s
              objectives.
            </p>
            <ul className="mt-8 divide-y divide-navy/10">
              {partnershipModels.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex gap-4 py-5">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-navy" aria-hidden />
                    <div>
                      <h3 className="font-display text-xl text-navy-deep">
                        {item.title}
                      </h3>
                      <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <h3 className="type-heading text-navy-deep">Procurement information</h3>
              <p className="mt-2 type-body-sm text-muted">
                Confirm current SAM.gov registration status before award.
                Additional NAICS codes appear on the SAM record.
              </p>
              <div className="mt-4">
                <GovernmentProcurement />
              </div>
              <a
                href={governmentProcurement.samSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-semibold text-navy"
              >
                Look up LoveJoy Health Inc. on SAM.gov →
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Discuss a Partnership
                <span aria-hidden>→</span>
              </Link>
              <a
                href="mailto:business@lovejoy.health?subject=Capability%20statement%20request"
                className="type-button inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-navy transition hover:border-navy/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Request Our Capability Statement
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start gap-3">
            <Shield className="mt-1 h-6 w-6 text-navy" aria-hidden />
            <div>
              <p className="type-eyebrow text-navy">Built around trust</p>
              <h2 className="mt-2 type-section text-navy-deep">
                Responsible technology for sensitive healthcare environments.
              </h2>
              <p className="mt-4 max-w-2xl type-body text-muted">
                LoveJoy maintains a HIPAA privacy and security program and is
                preparing for an independent SOC 2 Type II examination. LoveJoy
                does not currently claim completed SOC 2 certification, TX-RAMP
                certification, FedRAMP authorization, StateRAMP authorization,
                FISMA compliance, or an Authority to Operate. Review current
                practices in the{" "}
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

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">From partnership to implementation</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Built around your program requirements.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            This is an illustrative implementation process. Timelines depend on
            the specific program, security requirements, and participating
            organizations.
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
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">
            Questions government and public health teams ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {governmentFaqs.map((item) => (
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
              href="/for-organizations/rural-health"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Rural Health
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
              href="/for-organizations/health-systems"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Health Systems & Clinics
            </Link>
            {", "}
            <Link
              href="/for-organizations/health-plans"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Health Plans
            </Link>
            {", and "}
            <Link
              href="/for-organizations/access"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              CMS ACCESS
            </Link>
            . LoveJoy Health is a CMS ACCESS Model Behavioral Health Track
            participant. Inclusion on the CMS participant list does not
            constitute endorsement by CMS.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/government/closing-landscape.jpg"
          alt="American community landscape at sunrise"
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
            <p className="type-eyebrow text-gold">
              Let’s build healthier communities
            </p>
            <h2 className="mt-3 max-w-xl type-section">
              Support the next generation of{" "}
              <span className="text-gold">public behavioral health.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to modernize behavioral health services,
              strengthen care coordination and help communities stay connected
              to the support they need.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore Partnership
                <span aria-hidden>→</span>
              </Link>
              <a
                href="mailto:business@lovejoy.health?subject=Capability%20statement%20request"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Request Capability Statement
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <OrganizationRelatedNav
        links={[
          { href: "/for-organizations/rural-health", label: "Rural Health" },
          {
            href: "/for-organizations/community-health",
            label: "Community Health & FQHCs",
          },
          {
            href: "/for-organizations/health-systems",
            label: "Health Systems & Clinics",
          },
          { href: "/for-organizations/health-plans", label: "Health Plans" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/platform", label: "Platform" },
          { href: "/for-organizations/insights", label: "Insights & Reporting" },
          { href: "/for-organizations/access", label: "CMS ACCESS" },
        ]}
      />
    </>
  );
}
