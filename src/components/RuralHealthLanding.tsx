import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Building2,
  Check,
  HeartHandshake,
  MapPinned,
  MonitorSmartphone,
  Shield,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { RuralAudienceSelector } from "@/components/RuralAudienceSelector";
import { ruralHealthFaqs } from "@/lib/ruralHealthPage";

const heroValues = [
  { label: "Virtual & Flexible Care", Icon: Stethoscope },
  { label: "Care Navigation & Coordination", Icon: HeartHandshake },
  { label: "Community & Program Reporting", Icon: BarChart3 },
] as const;

const challenges = [
  {
    title: "Limited local access to behavioral healthcare",
    body: "Many rural communities have few nearby behavioral health professionals, so starting care can mean waiting or traveling.",
    Icon: MapPinned,
  },
  {
    title: "Behavioral health workforce shortages",
    body: "Local clinics and hospitals often carry behavioral health demand with a thin specialist bench.",
    Icon: Users,
  },
  {
    title: "Long travel distances and transportation barriers",
    body: "A visit can require hours on the road, and the next appointment can fall through when the trip is not possible.",
    Icon: Building2,
  },
  {
    title: "Unmet needs and fragmented follow-up",
    body: "A referral can stall after the first contact when outreach, transportation, and between-visit support are disconnected.",
    Icon: HeartHandshake,
  },
] as const;

const networkNodes = [
  {
    label: "Local clinics and care teams",
    image: "/images/rural-health/clinic-exterior.jpg",
    alt: "Small community clinic on a residential street",
    className: "left-1/2 top-0 -translate-x-1/2",
  },
  {
    label: "Remote behavioral health clinicians",
    image: "/images/rural-health/remote-clinician.jpg",
    alt: "Behavioral health clinician in a white coat",
    className: "right-0 top-1/2 -translate-y-1/2",
  },
  {
    label: "Patients and communities",
    image: "/images/rural-health/patient-portrait.jpg",
    alt: "Older man standing outdoors near a rural building",
    className: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    label: "Care navigators",
    image: "/images/rural-health/navigator.jpg",
    alt: "Care navigator standing outside a small-town clinic",
    className: "left-0 top-1/2 -translate-y-1/2",
  },
] as const;

const networkCapabilities = [
  "Extend local clinical capacity through virtual behavioral healthcare, subject to provider availability.",
  "Coordinate referrals, outreach, follow-up, and community resources.",
  "Keep patients engaged between clinical visits.",
  "Give authorized organizations visibility into program activity and engagement.",
] as const;

const ecosystemCapabilities = [
  {
    title: "Virtual behavioral healthcare",
    body: "Connect patients with behavioral health professionals through virtual appointments, scheduling, and secure communication.",
  },
  {
    title: "Care navigation",
    body: "Support referral management, outreach, follow-up, social needs coordination, and access to community resources.",
  },
  {
    title: "Osiris",
    body: "Intelligent assistance that helps people reflect, understand their wellbeing, and identify a next step. Osiris is not a replacement for clinical care or emergency services.",
  },
  {
    title: "Assessments",
    body: "Support evidence-based behavioral health screening and ongoing measurement through existing assessment capabilities.",
  },
  {
    title: "The Porch",
    body: "Provide opportunities for community connection, shared experiences, and ongoing engagement.",
  },
  {
    title: "Program insights",
    body: "Help authorized organizational teams understand utilization, engagement, referral activity, and available outcomes data.",
  },
] as const;

const transformationAreas = [
  {
    title: "Expand access to care",
    body: "Support virtual behavioral healthcare and patient engagement.",
    Icon: HeartHandshake,
  },
  {
    title: "Strengthen healthcare workforces",
    body: "Give existing care teams tools that support coordination, follow-up, and continuity of care.",
    Icon: Users,
  },
  {
    title: "Advance healthcare technology",
    body: "Deploy connected behavioral health infrastructure across participating organizations.",
    Icon: MonitorSmartphone,
  },
  {
    title: "Improve coordinated care",
    body: "Support referral management, community resource coordination, and program visibility.",
    Icon: BarChart3,
  },
] as const;

const partnershipModels = [
  {
    title: "Technology platform",
    body: "Deploy LoveJoy’s behavioral health technology to support patient engagement, clinical workflows, and organizational operations.",
    Icon: MonitorSmartphone,
  },
  {
    title: "Care navigation and coordination",
    body: "Support referrals, outreach, follow-up, and access to appropriate community resources.",
    Icon: HeartHandshake,
  },
  {
    title: "Clinical services",
    body: "Explore virtual behavioral healthcare partnerships, subject to provider availability, licensing, and applicable requirements.",
    Icon: Stethoscope,
  },
  {
    title: "Reporting and insights",
    body: "Support program oversight through appropriate utilization, engagement, and available outcomes reporting.",
    Icon: BarChart3,
  },
] as const;

const journey = [
  {
    step: "01",
    title: "A local professional identifies a need",
    body: "A clinic, hospital, or community care team recognizes that behavioral health support is needed.",
    image: "/images/rural-health/hero-care.jpg",
    alt: "Rural clinician speaking with a patient outside a community clinic",
    kind: "photo" as const,
  },
  {
    step: "02",
    title: "A referral is created and tracked",
    body: "The referral stays visible so the next step is not lost after the first handoff.",
    image: "/images/deck-navigator.png",
    alt: "LoveJoy care navigator workspace with demonstration data",
    kind: "product" as const,
  },
  {
    step: "03",
    title: "A care navigator coordinates outreach",
    body: "Navigators follow up, address practical barriers, and help the patient reach the next appropriate step.",
    image: "/images/rural-health/navigator.jpg",
    alt: "Care navigator standing outside a small-town clinic",
    kind: "photo" as const,
  },
  {
    step: "04",
    title: "The patient connects with care",
    body: "Patients can find a provider, schedule, and continue through the LoveJoy patient experience.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen",
    kind: "phone" as const,
  },
  {
    step: "05",
    title: "Support continues between visits",
    body: "Assessments, messaging, Osiris, and The Porch help people stay engaged on the days they cannot travel.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center on a phone",
    kind: "phone" as const,
  },
  {
    step: "06",
    title: "Authorized teams coordinate follow-up",
    body: "Care teams can monitor activity and follow up. Organizational users do not receive unrestricted access to individual clinical records.",
    image: "/images/deck-organization.png",
    alt: "LoveJoy organization overview with demonstration data",
    kind: "product" as const,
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
    title: "Accessibility",
    body: "LoveJoy continues to improve accessibility across its website and product experiences. Organizations can request additional review materials through the Trust Center.",
  },
  {
    title: "Security practices",
    body: "LoveJoy maintains administrative, technical, and physical safeguards and continues to evolve its security program.",
  },
  {
    title: "Program implementation",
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
            sizes="160px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        screen
      )}
    </div>
  );
}

function LaptopFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-t-xl border-[3px] border-navy-deep bg-white shadow-[0_24px_60px_rgba(2,24,72,0.22)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-border bg-[#F4F7FC] px-3">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 rounded bg-white px-2 py-0.5 text-[10px] text-muted ring-1 ring-border">
          organizations.lovejoy.health
        </span>
      </div>
      <Image src={src} alt={alt} width={1400} height={900} className="h-auto w-full" />
    </div>
  );
}

export function RuralHealthLanding() {
  return (
    <>
      <style>{`
        @keyframes rural-path {
          to { stroke-dashoffset: -56; }
        }
        .rural-path {
          stroke-dasharray: 7 11;
          animation: rural-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .rural-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-4 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              For Rural Health
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 max-w-xl type-hero text-white">
              Care without distance.
              <br />
              Connection without{" "}
              <span className="text-gold">barriers.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Extend behavioral healthcare to rural communities through virtual
              care, care navigation and ongoing support — so people can get the
              right care, closer to home.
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
                href="#connected-care"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                See How It Works
                <span aria-hidden>→</span>
              </a>
            </div>
            <ul className="animate-fade-up delay-300 mt-8 grid gap-3 sm:grid-cols-3">
              {heroValues.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-start gap-2 text-sm font-medium text-white/90"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto min-h-[22rem] w-full max-w-xl lg:min-h-[38rem] lg:max-w-none">
            <div className="absolute inset-y-0 left-0 right-0 overflow-hidden rounded-[2rem] lg:-right-[max(1rem,calc((100vw-80rem)/2+1rem))] lg:rounded-none">
              <Image
                src="/images/rural-health/hero-care.jpg"
                alt="Rural clinician speaking with an older patient outside a community clinic"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[50%_24%] lg:object-[58%_28%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.62)_16%,rgba(4,34,104,0.18)_40%,transparent_64%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#042268] to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#042268]/70 to-transparent lg:hidden"
              />
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 640 640"
                fill="none"
              >
                <path
                  className="rural-path"
                  d="M40 420 C 160 360, 220 250, 340 280 S 520 390, 610 250"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
                <path
                  className="rural-path"
                  d="M80 500 C 210 470, 280 340, 400 360 S 540 470, 620 330"
                  stroke="#ffe612"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
              </svg>
            </div>
            <div className="animate-float absolute bottom-4 right-3 w-[38%] max-w-[9.5rem] rotate-[-6deg] lg:bottom-12 lg:right-2 lg:max-w-[12.75rem]">
              <PhoneFrame
                src="/images/universities/patient-home-dashboard.png"
                alt="LoveJoy patient app dashboard"
                scrollable
                width={1206}
                height={4496}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div>
            <p className="type-eyebrow text-navy">The rural health challenge</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Real challenges.
              <br />
              Real people. Urgent needs.
            </h2>
            <p className="mt-4 max-w-xl type-body text-muted">
              For many rural communities, accessing behavioral healthcare means
              navigating long travel distances, limited provider availability and
              fragmented support systems. LoveJoy brings technology, care
              coordination and ongoing engagement together to help communities
              address these barriers.
            </p>
            <ul className="mt-8 space-y-5">
              {challenges.map(({ title, body, Icon }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-navy shadow-sm ring-1 ring-navy/10">
                    <Icon className="h-5 w-5" aria-hidden strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block font-display text-lg text-navy-deep">
                      {title}
                    </span>
                    <span className="mt-1 block type-body-sm text-muted">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-xl text-sm leading-6 text-muted">
              As of October 1, 2026, HRSA designated 4,311 rural mental health
              professional shortage areas covering about 30.0 million people.{" "}
              <a
                href="https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                HRSA HPSA quarterly summary, published December 16, 2026
              </a>
              . HRSA’s November 2024 behavioral health workforce report, citing
              2021 WWAMI data, found that 69% of rural counties had no
              psychiatric mental health nurse practitioner, compared with 31% of
              urban counties.{" "}
              <a
                href="https://bhw.hrsa.gov/sites/default/files/bureau-health-workforce/state-of-the-behavioral-health-workforce-report-2024.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                HRSA State of the Behavioral Health Workforce, November 2024
              </a>
              .
            </p>
          </div>

          <div className="relative min-h-[28rem] overflow-hidden rounded-[2rem] lg:min-h-[40rem]">
            <Image
              src="/images/rural-health/road-landscape.jpg"
              alt="Winding rural road through open countryside at golden hour"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,34,104,0.08)_0%,rgba(4,34,104,0.28)_100%)]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[1.5rem] bg-white/78 p-5 shadow-[0_16px_40px_rgba(2,24,72,0.16)] backdrop-blur-md md:inset-x-6 md:bottom-6 md:p-6">
              <p className="type-eyebrow text-navy">Distance still shapes access</p>
              <p className="mt-2 type-body-sm text-navy-deep">
                Geography, workforce shortages, and fragmented follow-up can keep
                people from starting care and staying with it. LoveJoy is built
                to connect the people and resources already serving these
                communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="connected-care"
        className="scroll-mt-28 bg-atmosphere px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <svg
              aria-hidden
              className="absolute inset-[12%] h-[76%] w-[76%]"
              viewBox="0 0 400 400"
              fill="none"
            >
              <circle
                cx="200"
                cy="200"
                r="118"
                stroke="#042268"
                strokeOpacity="0.12"
                strokeWidth="1.5"
              />
              <path
                className="rural-path"
                d="M200 70 V150"
                stroke="#ffe612"
                strokeWidth="2.5"
              />
              <path
                className="rural-path"
                d="M330 200 H250"
                stroke="#ffe612"
                strokeWidth="2.5"
              />
              <path
                className="rural-path"
                d="M200 330 V250"
                stroke="#ffe612"
                strokeWidth="2.5"
              />
              <path
                className="rural-path"
                d="M70 200 H150"
                stroke="#ffe612"
                strokeWidth="2.5"
              />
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
            {networkNodes.map((node) => (
              <figure
                key={node.label}
                className={`absolute z-10 w-[7.4rem] text-center md:w-[8.6rem] ${node.className}`}
              >
                <div className="mx-auto h-20 w-20 overflow-hidden rounded-full ring-4 ring-white shadow-[0_12px_28px_rgba(2,24,72,0.16)] md:h-24 md:w-24">
                  <Image
                    src={node.image}
                    alt={node.alt}
                    width={192}
                    height={192}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs font-semibold leading-4 text-navy-deep md:text-sm">
                  {node.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div>
            <p className="type-eyebrow text-navy">A connected rural care network</p>
            <h2 className="mt-3 type-section text-navy-deep">
              People, care and community — all connected.
            </h2>
            <p className="mt-4 type-body text-muted">
              LoveJoy connects local healthcare teams, behavioral health
              professionals, care navigators and patients through one technology
              ecosystem designed to support access, coordination and continuity
              of care.
            </p>
            <ul className="mt-6 space-y-3">
              {networkCapabilities.map((item) => (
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
              LoveJoy is designed to connect existing healthcare resources, not
              replace local clinicians or community partners.{" "}
              <Link
                href="/for-organizations/navigation"
                className="font-medium text-navy underline-offset-2 hover:underline"
              >
                Care Navigation
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.18fr)_minmax(0,0.84fr)]">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy ecosystem</p>
              <h2 className="mt-3 type-section text-navy-deep">
                A complete behavioral health platform for rural care.
              </h2>
              <p className="mt-4 type-body text-muted">
                Give healthcare organizations and communities the tools to
                deliver more accessible, coordinated and continuous behavioral
                healthcare through one connected experience.
              </p>
              <Link
                href="/for-organizations/platform"
                className="mt-5 inline-flex text-sm font-semibold text-navy"
              >
                Platform overview →
              </Link>
              <p className="mt-6 type-body-sm text-muted">
                Product screens use fictional organizations and demonstration
                data. They are not actual LoveJoy results.
              </p>
            </div>

            <div className="relative">
              <div
                aria-hidden
                className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-sky/80 blur-3xl"
              />
              <div className="relative pb-10">
                <LaptopFrame
                  src="/images/deck-organization.png"
                  alt="LoveJoy organization overview with demonstration data"
                />
                <div className="animate-float-delayed absolute -bottom-2 right-2 w-[34%] max-w-[10rem] md:max-w-[11rem]">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                    scrollable
                    width={1206}
                    height={4496}
                  />
                </div>
                <div className="absolute -left-3 bottom-16 hidden w-36 overflow-hidden rounded-2xl bg-white shadow-[0_16px_36px_rgba(2,24,72,0.16)] ring-1 ring-black/[0.05] md:block">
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
                <div className="absolute -left-3 top-16 hidden items-center gap-2 rounded-2xl bg-navy px-3 py-2 text-white shadow-lg md:flex">
                  <Image
                    src="/images/osiris-planet.png"
                    alt=""
                    width={40}
                    height={28}
                    className="h-7 w-auto"
                  />
                  <span className="text-xs font-semibold">Osiris</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted">
                Organization and navigator workspaces shown with demonstration
                data.
              </p>
            </div>

            <div className="space-y-5">
              {ecosystemCapabilities.map((item) => (
                <article
                  key={item.title}
                  className="border-l-2 border-gold/80 pl-4"
                >
                  <h3 className="font-display text-lg text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                </article>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <Image
                  src="/images/porch-icon.png"
                  alt=""
                  width={48}
                  height={48}
                  className="h-10 w-10"
                />
                <Link
                  href="/the-porch"
                  className="text-sm font-semibold text-navy"
                >
                  Explore The Porch →
                </Link>
                <Link href="/osiris" className="text-sm font-semibold text-navy">
                  Discover Osiris →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="type-eyebrow text-gold">Rural Health Transformation</p>
            <p className="mt-4 font-display text-[clamp(3.4rem,2.2rem+4.4vw,6.2rem)] leading-[0.9] tracking-[-0.04em] text-gold">
              $50 billion
              <span className="mt-2 block text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)] tracking-normal text-white">
                over five years.
              </span>
            </p>
            <p className="mt-5 text-sm font-medium text-white/75">
              CMS Rural Health Transformation Program
            </p>
          </div>
          <div>
            <h2 className="type-section">
              A national investment in the future of rural healthcare.
            </h2>
            <p className="mt-4 type-body text-white/80">
              The CMS Rural Health Transformation Program is a $50 billion
              federal investment over five fiscal years, 2026 through 2030, to
              strengthen rural healthcare delivery, expand access, support
              healthcare workforces, and enable sustainable, technology-driven
              care models. CMS has awarded funding to all 50 states. LoveJoy’s
              connected behavioral health capabilities are designed to support
              organizations pursuing relevant rural healthcare transformation
              objectives.
            </p>
            <p className="mt-4 type-body-sm text-white/70">
              LoveJoy has not received this funding, been awarded a related
              contract, or been approved as a program vendor. States, including
              Texas through Rural Texas Strong, remain responsible for their own
              implementation plans.{" "}
              <a
                href="https://www.cms.gov/priorities/rural-health-transformation-rht-program/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold underline-offset-2 hover:underline"
              >
                CMS Rural Health Transformation Program
              </a>
              {" · "}
              <a
                href="https://pfd.hhs.texas.gov/rural-health-transformation-program"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold underline-offset-2 hover:underline"
              >
                Texas HHSC Rural Texas Strong
              </a>
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {transformationAreas.map(({ title, body, Icon }, index) => (
                <li
                  key={title}
                  className={`flex flex-col gap-3 ${
                    index % 2 === 1 ? "sm:border-l sm:border-white/15 sm:pl-6" : ""
                  }`}
                >
                  <Icon className="h-7 w-7 text-gold" aria-hidden strokeWidth={1.6} />
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="type-body-sm text-white/75">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for rural healthcare</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Strengthening the organizations that serve rural America.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Rural hospitals, health centers, state agencies, and regional
            networks each carry different operational needs. LoveJoy is designed
            to work with those teams, not around them.
          </p>
          <RuralAudienceSelector />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/rural-health/community-member.jpg"
              alt="Older woman smiling on a small-town street"
              width={900}
              height={1200}
              className="h-[28rem] w-full object-cover object-[center_18%] md:h-[36rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Flexible partnership models</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Built to meet the needs of your community.
            </h2>
            <p className="mt-4 type-body text-muted">
              Every rural community has different resources, challenges and
              priorities. Work with LoveJoy to explore a solution aligned with
              your organization, workforce and community goals.
            </p>
            <ul className="mt-8 divide-y divide-navy/10">
              {partnershipModels.map(({ title, body, Icon }) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f4f7fc] text-navy">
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
              Not every partnership configuration is available in every state,
              and clinical services depend on provider availability, licensing,
              and applicable requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Care that stays connected</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            A referral should be the beginning, not the end.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Rural care often breaks between the first concern and the next
            appointment. LoveJoy helps connect those moments into a more
            continuous experience.
          </p>
          <ol className="relative mt-12 space-y-8 before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-gold/70 md:before:left-1/2">
            {journey.map((item, index) => (
              <li
                key={item.step}
                className={`relative grid items-center gap-6 md:grid-cols-2 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div
                  className={`overflow-hidden rounded-[1.5rem] bg-white shadow-[0_12px_32px_rgba(2,24,72,0.08)] ${
                    item.kind === "phone" ? "flex justify-center bg-navy-soft py-6" : ""
                  }`}
                >
                  {item.kind === "phone" ? (
                    <PhoneFrame
                      src={item.image}
                      alt={item.alt}
                      className="w-40"
                      cropped
                      width={item.image.includes("patient-home") ? 1206 : 390}
                      height={item.image.includes("patient-home") ? 2622 : 844}
                    />
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={900}
                      height={560}
                      className={`w-full object-cover ${
                        item.kind === "product" ? "h-52 object-top" : "h-56"
                      }`}
                    />
                  )}
                </div>
                <div className="md:px-8">
                  <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                    {item.step}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-3 type-body text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-muted">
            Product screens in this journey use demonstration data.
          </p>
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
            Questions rural health teams ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {ruralHealthFaqs.map((item) => (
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
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/rural-health/sunrise.jpg"
          alt="Sunrise over rural fields with a windmill"
          fill
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.88)_0%,rgba(4,34,104,0.72)_48%,rgba(4,34,104,0.42)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">
              Let’s build healthier communities
            </p>
            <h2 className="mt-3 max-w-xl type-section">
              Bring better behavioral healthcare{" "}
              <span className="text-gold">closer to home.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to expand access, strengthen local care and
              help build healthier, more connected rural communities.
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
          {
            href: "/for-organizations/health-systems",
            label: "Health Systems & Clinics",
          },
          {
            href: "/for-organizations/community-health",
            label: "Community Health & FQHCs",
          },
          {
            href: "/for-organizations/government",
            label: "Government & Public Health",
          },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/platform", label: "Platform" },
          { href: "/for-organizations/access", label: "CMS ACCESS" },
        ]}
      />
    </>
  );
}
