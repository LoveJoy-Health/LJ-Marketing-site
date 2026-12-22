import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Check,
  HeartHandshake,
  Shield,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CommunityAudienceSelector } from "@/components/CommunityAudienceSelector";
import { CommunityJourney } from "@/components/CommunityJourney";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { communityHealthFaqs } from "@/lib/communityHealthPage";

const heroValues = [
  { label: "Expand Access to Care", Icon: Stethoscope },
  { label: "Connect Clinical & Social Support", Icon: HeartHandshake },
  { label: "Strengthen Continuity of Care", Icon: Users },
] as const;

const landscapeStats = [
  {
    value: "32.7M+",
    label: "Patients served nationwide in 2025",
  },
  {
    value: "144.1M+",
    label: "Health center visits in 2025",
  },
  {
    value: "~90%",
    label: "Patients with known income at or below 200% of the federal poverty level",
  },
  {
    value: "3.1M",
    label: "Patients who received mental health services in 2025",
  },
] as const;

const wholePersonFactors = [
  {
    label: "Healthcare",
    detail: "A visit is one moment in a longer care journey.",
    className: "left-3 top-6 md:left-6 md:top-10",
  },
  {
    label: "Housing",
    detail: "Stable housing can shape whether someone can keep care going.",
    className: "right-3 top-16 md:right-4 md:top-20",
  },
  {
    label: "Transportation",
    detail: "Getting to an appointment is often part of the clinical problem.",
    className: "left-4 bottom-28 md:left-8 md:bottom-32",
  },
  {
    label: "Food access",
    detail: "Everyday needs can interrupt follow-up after a referral.",
    className: "right-4 bottom-16 md:right-8 md:bottom-20",
  },
  {
    label: "Family & community",
    detail: "Support often happens with the people around the patient.",
    className: "left-1/2 top-3 -translate-x-1/2 md:top-4",
  },
  {
    label: "Behavioral wellbeing",
    detail: "Mental health care works better when the rest of life is visible.",
    className: "bottom-4 left-1/2 -translate-x-1/2 md:bottom-6",
  },
] as const;

const challenges = [
  {
    title: "Access to behavioral healthcare",
    body: "Limited provider availability can make timely behavioral healthcare difficult to access.",
  },
  {
    title: "Everyday barriers",
    body: "Social and practical needs can interfere with a patient’s ability to attend appointments and remain engaged.",
  },
  {
    title: "Fragmented referrals",
    body: "Patients can lose momentum when referrals, outreach and follow-up are managed across disconnected systems.",
  },
  {
    title: "Limited care team capacity",
    body: "Community health teams need practical tools that help them organize caseloads, prioritize outreach and coordinate next steps.",
  },
] as const;

const ecosystemNodes = [
  {
    label: "Patients and families",
    image: "/images/community-health/family-walk.jpg",
    alt: "Multigenerational family walking together on a neighborhood sidewalk",
    className: "left-1/2 top-0 -translate-x-1/2",
  },
  {
    label: "Community health centers",
    image: "/images/community-health/clinic-exterior.jpg",
    alt: "Neighborhood community health clinic entrance",
    className: "right-[8%] top-[16%]",
  },
  {
    label: "Behavioral health professionals",
    image: "/images/community-health/clinician.jpg",
    alt: "Behavioral health clinician in a community clinic setting",
    className: "right-0 top-1/2 -translate-y-1/2",
  },
  {
    label: "Organizational leadership",
    image: "/images/community-health/working-age.jpg",
    alt: "Woman standing outside a neighborhood community clinic",
    className: "bottom-[8%] right-[10%]",
  },
  {
    label: "Community resource organizations",
    image: "/images/community-health/older-adult.jpg",
    alt: "Older man smiling on a neighborhood street",
    className: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    label: "Care navigators",
    image: "/images/community-health/navigator.jpg",
    alt: "Care navigator in a community health center hallway",
    className: "left-0 top-1/2 -translate-y-1/2",
  },
] as const;

const platformCapabilities = [
  {
    title: "Care navigation",
    body: "Give navigators a dedicated workspace to manage caseloads, prioritize outreach, coordinate referrals and organize follow-up.",
  },
  {
    title: "Virtual behavioral healthcare",
    body: "Support virtual appointments, scheduling, clinical documentation and communication through connected patient and provider experiences.",
  },
  {
    title: "Behavioral health assessments",
    body: "Support evidence-based screenings, mood check-ins and ongoing measurement to help identify needs and monitor progress.",
  },
  {
    title: "Social needs coordination",
    body: "Help care teams identify practical barriers, document relevant needs and coordinate access to appropriate community resources.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps patients reflect, understand their wellbeing and identify appropriate next steps. Osiris supports patients between moments of care and does not replace clinicians or emergency services.",
  },
  {
    title: "The Porch",
    body: "Create opportunities for connection, shared experiences and community engagement through LoveJoy’s community experience.",
  },
  {
    title: "Insights & Reporting",
    body: "Give authorized organizational teams appropriate visibility into engagement, utilization, referral activity and available behavioral health outcomes.",
  },
] as const;

const equityFocus = [
  {
    title: "Accessible behavioral healthcare",
    body: "Virtual visits and patient tools can help more people start care when local capacity is limited, subject to provider availability.",
  },
  {
    title: "Patient-centered digital experiences",
    body: "The patient app brings appointments, messaging, assessments, mood check-ins, Osiris and The Porch into one place.",
  },
  {
    title: "Social needs coordination",
    body: "Care teams can document barriers such as transportation, housing, food, utilities, safety and cost, then help patients find appropriate community resources.",
  },
  {
    title: "Ongoing engagement and continuity",
    body: "Messaging, check-ins and navigator follow-up help people stay connected after the first appointment or referral.",
  },
] as const;

const reportingItems = [
  "Patient engagement",
  "Appointment activity",
  "Referral-related operations",
  "Assessment trends",
  "Care navigator activity",
  "Program participation",
  "Available behavioral health outcomes",
  "Organizational utilization",
] as const;

const partnershipModels = [
  {
    title: "Technology platform deployment",
    body: "Use LoveJoy’s connected behavioral health technology to support your organization’s existing providers, patients and care teams.",
    Icon: Stethoscope,
  },
  {
    title: "Care navigation and coordination",
    body: "Explore workflows that support referral management, outreach, follow-up and community resource coordination.",
    Icon: HeartHandshake,
  },
  {
    title: "Clinical service partnerships",
    body: "Explore opportunities to extend behavioral healthcare capacity, subject to provider availability, licensing and applicable requirements.",
    Icon: Users,
  },
  {
    title: "Organizational and network programs",
    body: "Explore technology-enabled behavioral health initiatives across participating organizations, with appropriate access controls and reporting.",
    Icon: BarChart3,
  },
] as const;

const trustItems = [
  {
    title: "Patient privacy",
    body: "Sensitive information is protected with encryption in transit and at rest. Privacy practices are described in the Privacy Policy and Notice of Privacy Practices.",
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
    title: "Responsible AI assistance",
    body: "Osiris is a wellbeing companion, not emergency care. Care teams do not see Osiris conversations, and Osiris does not replace a clinician.",
  },
  {
    title: "Clinical oversight",
    body: "Licensed clinicians remain responsible for clinical care. Local crisis protocols still apply, and Osiris and The Porch are not crisis services.",
  },
  {
    title: "Security practices",
    body: "LoveJoy maintains administrative, technical, and physical safeguards and continues to evolve its security program.",
  },
  {
    title: "Accessibility",
    body: "LoveJoy continues to improve accessibility across its website and product experiences. Organizations can request additional review materials through the Trust Center.",
  },
  {
    title: "Implementation readiness",
    body: "Partnerships are scoped during onboarding, including which workflows, users, and reporting a given organization will use.",
  },
  {
    title: "Organizational reporting",
    body: "Authorized teams can review program activity and available outcomes data. Reporting does not create unrestricted cross-organization data sharing.",
  },
] as const;

function PhoneFrame({
  src,
  alt,
  className = "",
  scrollable = false,
  cropped = false,
  width = 390,
  height = 844,
}: {
  src: string;
  alt: string;
  className?: string;
  scrollable?: boolean;
  cropped?: boolean;
  width?: number;
  height?: number;
}) {
  const screen = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full"
    />
  );

  return (
    <div
      className={`overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.35)] ${className}`}
    >
      {scrollable ? (
        <div
          className="aspect-[1206/2622] touch-pan-y overflow-y-scroll overscroll-contain [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.45)_transparent]"
          tabIndex={0}
          role="region"
          aria-label={alt}
        >
          {screen}
        </div>
      ) : cropped ? (
        <div className="relative aspect-[1206/2622] overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="180px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        screen
      )}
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

export function CommunityHealthLanding() {
  return (
    <>
      <style>{`
        @keyframes community-path {
          to { stroke-dashoffset: -56; }
        }
        .community-path {
          stroke-dasharray: 7 11;
          animation: community-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .community-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-4 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              For Community Health & FQHCs
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 max-w-xl type-hero text-white">
              Where care meets{" "}
              <span className="text-gold">community.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Connect behavioral healthcare, care navigation and everyday support
              through one platform designed to help community health
              organizations reach more people and keep care moving forward.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Partner with LoveJoy
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/for-organizations/platform"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore Our Platform
                <span aria-hidden>→</span>
              </Link>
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
                src="/images/community-health/hero-family.jpg"
                alt="Community health worker speaking with a mother and child outside a neighborhood clinic"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[42%_28%] lg:object-[48%_30%]"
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
                className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#042268]/70 to-transparent lg:hidden"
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
                  className="community-path"
                  d="M30 390 C 150 330, 230 240, 360 270 S 530 380, 620 240"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>
            <div className="absolute bottom-5 right-2 w-[38%] max-w-[9.75rem] lg:bottom-12 lg:-right-1 lg:max-w-[12.5rem]">
              <div className="animate-float rotate-[-5deg]">
                <PhoneFrame
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app dashboard"
                  scrollable
                  width={1206}
                  height={4496}
                />
              </div>
            </div>
            <div className="absolute left-4 top-8 hidden rounded-2xl bg-white/92 px-3 py-2 text-navy-deep shadow-lg md:block lg:left-8">
              <p className="text-[11px] font-semibold">Care navigation</p>
              <p className="text-[10px] text-muted">Outreach and follow-up</p>
            </div>
            <div className="absolute bottom-28 left-6 hidden rounded-2xl bg-navy/90 px-3 py-2 text-white shadow-lg md:block">
              <p className="text-[11px] font-semibold">Assessments</p>
              <p className="text-[10px] text-white/75">Mood and social needs</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-14 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div>
              <p className="type-eyebrow text-navy">The communities we serve</p>
              <h2 className="mt-3 type-section text-navy-deep">
                Community health centers are the foundation of accessible care.
              </h2>
            </div>
            <p className="type-body text-muted">
              Community health organizations serve millions of people who face
              barriers to accessing healthcare. Their work extends beyond
              clinical appointments to include prevention, behavioral healthcare,
              enabling services and support for everyday needs. LoveJoy is
              designed to complement this essential work by connecting patients,
              care teams and community resources.
            </p>
          </div>

          <div className="mt-10 grid gap-8 border-y border-navy/10 py-8 md:grid-cols-2 xl:grid-cols-4">
            {landscapeStats.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index > 0
                    ? "xl:border-l xl:border-navy/10 xl:pl-8"
                    : undefined
                }
              >
                <p className="font-display text-[clamp(2.4rem,1.8rem+2vw,3.6rem)] leading-none tracking-[-0.04em] text-navy-deep">
                  {stat.value}
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-6 text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <p className="text-sm leading-6 text-muted">
              These figures describe the national Health Center Program, not
              LoveJoy performance. In 2025, HRSA-funded health centers also
              screened more than 75% of teen and adult patients for depression,
              and 26.97% of patients had limited English proficiency.{" "}
              <a
                href="https://bphc.hrsa.gov/about-health-center-program/impact-health-center-program"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                HRSA Bureau of Primary Health Care, last reviewed July 2026
              </a>
              {" · "}
              <a
                href="https://data.hrsa.gov/topics/healthcenters/uds/overview/national/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                2025 Uniform Data System national awardee data
              </a>
              .
            </p>
            <div className="relative h-48 overflow-hidden rounded-[1.5rem] md:h-56">
              <Image
                src="/images/community-health/clinic-exterior.jpg"
                alt="Neighborhood community health clinic entrance"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative min-h-[32rem] overflow-hidden rounded-[2rem] bg-[#eef3fb] md:min-h-[40rem]">
            <Image
              src="/images/community-health/older-adult.jpg"
              alt="Older man smiling on a neighborhood street"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[center_18%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,34,104,0.08)_0%,rgba(4,34,104,0.28)_100%)]"
            />
            {wholePersonFactors.map((factor) => (
              <div
                key={factor.label}
                className={`absolute max-w-[11.5rem] rounded-2xl bg-white/88 px-3 py-2 shadow-[0_12px_28px_rgba(2,24,72,0.14)] backdrop-blur-md ${factor.className}`}
              >
                <p className="text-xs font-semibold text-navy-deep">
                  {factor.label}
                </p>
                <p className="mt-1 hidden text-[11px] leading-4 text-muted sm:block">
                  {factor.detail}
                </p>
              </div>
            ))}
          </div>

          <div>
            <p className="type-eyebrow text-navy">
              The whole-person care challenge
            </p>
            <h2 className="mt-3 type-section text-navy-deep">
              Health doesn’t begin or end in the exam room.
            </h2>
            <p className="mt-4 type-body text-muted">
              A behavioral health appointment is only one part of a person’s
              care journey. Transportation, housing, food access, financial
              pressures and limited local resources can all affect whether
              someone is able to access and continue care. LoveJoy helps care
              teams coordinate the support surrounding that journey.
            </p>
            <ul className="mt-8 space-y-5">
              {challenges.map((item) => (
                <li key={item.title} className="border-l-2 border-gold pl-4">
                  <h3 className="font-display text-lg text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              LoveJoy does not provide housing, food or transportation services.
              It helps care teams see those barriers and coordinate next steps
              with appropriate community resources.
            </p>
          </div>
        </div>
      </section>

      <section
        id="connected-care"
        className="scroll-mt-28 bg-atmosphere px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="type-eyebrow text-navy">One connected care experience</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Bring clinical care, social support and community together.
            </h2>
            <p className="mt-4 type-body text-muted">
              LoveJoy connects patients, behavioral health professionals, care
              navigators and organizational teams through technology designed to
              support more coordinated and continuous care.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="relative mx-auto hidden aspect-square w-full max-w-[38rem] md:block">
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
                <path className="community-path" d="M200 58 V148" stroke="#ffe612" strokeWidth="2.4" />
                <path className="community-path" d="M318 92 L248 162" stroke="#ffe612" strokeWidth="2.4" />
                <path className="community-path" d="M342 200 H252" stroke="#ffe612" strokeWidth="2.4" />
                <path className="community-path" d="M318 308 L248 238" stroke="#ffe612" strokeWidth="2.4" />
                <path className="community-path" d="M200 342 V252" stroke="#ffe612" strokeWidth="2.4" />
                <path className="community-path" d="M58 200 H148" stroke="#ffe612" strokeWidth="2.4" />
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

            <ul className="grid gap-4 md:hidden">
              {ecosystemNodes.map((node) => (
                <li
                  key={node.label}
                  className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-navy/10"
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
                  "Patients and families can stay connected between visits through the LoveJoy patient experience.",
                  "Community health teams can refer, follow up, and keep the next step visible.",
                  "Behavioral health professionals can document care, communicate, and review assessments.",
                  "Care navigators can coordinate outreach, referrals, and social needs.",
                  "Community resource organizations remain partners. LoveJoy does not automatically exchange data with every external organization.",
                  "Authorized organizational leaders can review program activity without unrestricted access to individual clinical records.",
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
                LoveJoy supports communication and coordination. It does not
                grant unrestricted access to patient information.{" "}
                <Link
                  href="/for-organizations/navigation"
                  className="font-medium text-navy underline-offset-2 hover:underline"
                >
                  Care Navigation
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy platform</p>
              <h2 className="mt-3 type-section text-navy-deep">
                Powerful technology. More human care.
              </h2>
              <p className="mt-4 type-body text-muted">
                Give your organization the tools to support patients throughout
                their behavioral health journey, while helping care teams stay
                connected, organized and informed.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link
                  href="/for-organizations/platform"
                  className="text-sm font-semibold text-navy"
                >
                  Platform overview →
                </Link>
                <Link href="/osiris" className="text-sm font-semibold text-navy">
                  Discover Osiris →
                </Link>
                <Link href="/the-porch" className="text-sm font-semibold text-navy">
                  Explore The Porch →
                </Link>
              </div>
              <p className="mt-6 type-body-sm text-muted">
                Product screens use fictional organizations and demonstration
                data. They are not actual LoveJoy results.
              </p>
            </div>

            <div className="relative pb-20 pt-8">
              <div
                aria-hidden
                className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-sky/80 blur-3xl"
              />
              <LaptopFrame
                src="/images/deck-navigator.png"
                alt="LoveJoy care navigator workspace with demonstration data"
                url="navigators.lovejoy.health"
              />
              <div className="absolute -bottom-1 right-1 w-[32%] max-w-[10.5rem]">
                <div className="animate-float-delayed">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                    scrollable
                    width={1206}
                    height={4496}
                  />
                </div>
              </div>
              <div className="absolute -left-3 bottom-16 hidden w-40 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
                <Image
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center on a phone"
                  width={390}
                  height={844}
                  className="h-24 w-full object-cover object-top"
                />
                <p className="px-3 py-2 text-[11px] font-semibold text-navy-deep">
                  Assessments
                </p>
              </div>
              <div className="absolute -left-3 top-0 hidden items-center gap-2 rounded-2xl bg-navy px-3 py-2 text-white shadow-lg md:flex">
                <Image
                  src="/images/osiris-planet.png"
                  alt=""
                  width={40}
                  height={28}
                  className="h-7 w-auto"
                />
                <span className="text-xs font-semibold">Osiris</span>
              </div>
              <div className="absolute right-4 top-0 hidden items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-lg ring-1 ring-black/[0.05] md:flex">
                <Image
                  src="/images/porch-icon.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
                <span className="text-xs font-semibold text-navy-deep">
                  The Porch
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <article className="rounded-[1.5rem] bg-[#f7f4ee] p-6 md:p-8">
              <p className="type-eyebrow text-navy">Care coordination</p>
              <h3 className="mt-3 font-display text-2xl text-navy-deep">
                {platformCapabilities[0].title}
              </h3>
              <p className="mt-3 type-body text-muted">
                {platformCapabilities[0].body}
              </p>
              <p className="mt-4 type-body-sm text-muted">
                The navigator workspace is the operational center of this
                partnership: caseloads, attention queues, outreach, and
                follow-up stay visible to the people doing the work.
              </p>
            </article>
            <div className="grid gap-6 sm:grid-cols-2">
              {platformCapabilities.slice(1).map((item) => (
                <article key={item.title} className="border-t border-navy/10 pt-5">
                  <h3 className="font-display text-xl text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 type-body-sm text-muted">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Close the gaps in care</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            A referral should lead somewhere.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Identifying a behavioral health need is an important first step.
            LoveJoy helps care teams organize what happens next, from initial
            outreach to ongoing engagement. This journey is illustrative.
            Referral completion still depends on available services and partner
            organizations.
          </p>
          <CommunityJourney />
          <p className="mt-6 text-xs text-muted">
            Product screens in this journey use demonstration data.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">
            Built to work with your organization
          </p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Strengthen the care you’re already delivering.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            LoveJoy is designed to complement existing healthcare services and
            community resources, helping organizations explore more connected
            approaches to behavioral healthcare without unnecessarily replacing
            their established infrastructure.
          </p>
          <CommunityAudienceSelector />
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="type-eyebrow text-gold">Care that includes everyone</p>
              <h2 className="mt-3 type-section">
                Better access begins with understanding people’s needs.
              </h2>
              <p className="mt-4 type-body text-white/80">
                Meaningful access requires more than making healthcare
                available. It requires understanding the barriers people face
                and creating experiences that help them participate in their
                care. LoveJoy brings behavioral health technology, navigation
                and ongoing engagement together to support organizations working
                toward more accessible and equitable healthcare.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="relative col-span-2 h-56 overflow-hidden rounded-[1.5rem] md:h-72">
                <Image
                  src="/images/community-health/family-walk.jpg"
                  alt="Multigenerational family walking together on a neighborhood sidewalk"
                  fill
                  sizes="(min-width: 1024px) 40vw, 66vw"
                  className="object-cover"
                />
              </div>
              <div className="grid gap-3">
                <div className="relative h-[6.6rem] overflow-hidden rounded-[1.25rem] md:h-[8.6rem]">
                  <Image
                    src="/images/community-health/working-age.jpg"
                    alt="Woman standing outside a neighborhood community clinic"
                    fill
                    sizes="20vw"
                    className="object-cover object-[center_18%]"
                  />
                </div>
                <div className="relative h-[6.6rem] overflow-hidden rounded-[1.25rem] md:h-[8.6rem]">
                  <Image
                    src="/images/community-health/closing-portrait.jpg"
                    alt="Woman looking upward on a tree-lined neighborhood street"
                    fill
                    sizes="20vw"
                    className="object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </div>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {equityFocus.map((item, index) => (
              <li
                key={item.title}
                className={index > 0 ? "xl:border-l xl:border-white/15 xl:pl-6" : undefined}
              >
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-2 type-body-sm text-white/75">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-white/70">
            Technology alone does not remove structural barriers. LoveJoy is
            designed to help organizations understand needs, coordinate support,
            and keep people engaged in care.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="type-eyebrow text-navy">From activity to insight</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Understand how your programs are reaching people.
            </h2>
            <p className="mt-4 type-body text-muted">
              Help authorized organizational teams understand patient
              engagement, care activity and available behavioral health outcomes
              through connected reporting capabilities.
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
              LoveJoy does not currently provide automated UDS submissions,
              HEDIS reporting, Medicaid billing, or regulatory reporting.
              Demonstration data is fictional.{" "}
              <Link
                href="/for-organizations/insights"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                Insights & Reporting
              </Link>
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
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/community-health/hero-family.jpg"
              alt="Community health worker speaking with a mother and child outside a neighborhood clinic"
              width={1200}
              height={800}
              className="h-[28rem] w-full object-cover object-[42%_30%] md:h-[36rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Partner with LoveJoy</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Built around your organization. Designed for your community.
            </h2>
            <p className="mt-4 type-body text-muted">
              Every community health organization has different resources,
              patient populations and operational priorities. Work with LoveJoy
              to explore a partnership aligned with your existing care model and
              program objectives.
            </p>
            <ul className="mt-8 divide-y divide-navy/10">
              {partnershipModels.map(({ title, body, Icon }) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-navy">
                    <Icon className="h-5 w-5" aria-hidden strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block font-display text-xl text-navy-deep">
                      {title}
                    </span>
                    <span className="mt-1 block type-body-sm text-muted">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 type-body-sm text-muted">
              Not every partnership configuration is available nationwide, and
              not every integration is currently supported. Clinical services
              depend on provider availability, licensing, and applicable
              requirements.
            </p>
            <Link
              href="/about/contact"
              className="type-button mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Partner with LoveJoy
              <span aria-hidden>→</span>
            </Link>
          </div>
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
                LoveJoy is built for healthcare environments where privacy,
                access, and clinical responsibility matter. Review current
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
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">
            Questions community health teams ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {communityHealthFaqs.map((item) => (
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
            LoveJoy is not an FQHC, CCBHC, or federally approved health center.
            Related pages:{" "}
            <Link
              href="/for-organizations/health-systems"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Health Systems & Clinics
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
            .
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/community-health/closing-portrait.jpg"
          alt="Woman looking upward on a tree-lined neighborhood street"
          fill
          sizes="100vw"
          className="object-cover object-[72%_18%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.88)_0%,rgba(4,34,104,0.62)_46%,rgba(4,34,104,0.28)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">
              Let’s build healthier communities
            </p>
            <h2 className="mt-3 max-w-xl type-section">
              Stronger connections.{" "}
              <span className="text-gold">Healthier communities.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to expand behavioral healthcare access,
              strengthen care coordination and help more people stay connected
              to the support they need.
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
                Request a Demo
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OrganizationRelatedNav
        links={[
          {
            href: "/for-organizations/health-systems",
            label: "Health Systems & Clinics",
          },
          {
            href: "/for-organizations/rural-health",
            label: "Rural Health",
          },
          {
            href: "/for-organizations/government",
            label: "Government & Public Health",
          },
          { href: "/for-organizations/health-plans", label: "Health Plans" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/platform", label: "Platform" },
          { href: "/for-organizations/access", label: "CMS ACCESS" },
        ]}
      />
    </>
  );
}
