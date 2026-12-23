import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Check,
  ClipboardList,
  HeartPulse,
  Lock,
  Network,
  Shield,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EmployersAudienceSelector } from "@/components/EmployersAudienceSelector";
import { EmployersJourney } from "@/components/EmployersJourney";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { employersFaqs } from "@/lib/employersPage";

const heroValues = [
  { label: "Support Employee Wellbeing", Icon: Users },
  { label: "Expand Access to Care", Icon: HeartPulse },
  { label: "Understand Program Engagement", Icon: BarChart3 },
] as const;

const researchHighlights = [
  {
    value: "$1 trillion",
    label:
      "Estimated annual global productivity losses associated with depression and anxiety.",
    source: "WHO, September 2026",
    href: "https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work",
    Icon: Briefcase,
    scope: "Global estimate",
  },
  {
    value: "12 billion",
    label: "Working days lost globally each year to depression and anxiety.",
    source: "WHO, September 2026",
    href: "https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work",
    Icon: ClipboardList,
    scope: "Global estimate",
  },
  {
    value: "35%",
    label:
      "Of surveyed US workers worried that disclosing a mental health condition could negatively affect them at work.",
    source: "APA, 2025 Work in America Survey",
    href: "https://www.apa.org/pubs/reports/work-in-america/2025/topline-data.pdf",
    Icon: Shield,
    scope: "US employee survey",
  },
] as const;

const employeeValues = [
  {
    title: "A clearer starting point",
    body: "Give employees an approachable way to explore their wellbeing and find appropriate support.",
  },
  {
    title: "Professional mental healthcare",
    body: "Connect employees with available licensed behavioral health professionals through convenient virtual care experiences.",
  },
  {
    title: "Support between appointments",
    body: "Help employees stay connected through messaging, assessments, mood check-ins, and digital support.",
  },
  {
    title: "Respect for personal privacy",
    body: "Keep individual clinical information separate from any employer program reporting.",
  },
] as const;

const platformCapabilities = [
  {
    title: "Virtual behavioral healthcare",
    body: "Help employees access available behavioral health professionals through convenient virtual appointments.",
  },
  {
    title: "Behavioral health assessments",
    body: "Support evidence-based screenings and mood check-ins that help individuals reflect on their wellbeing.",
  },
  {
    title: "Care navigation",
    body: "Help employees navigate referrals, practical barriers, and appropriate next steps through coordinated support.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps employees reflect, understand their wellbeing, and explore appropriate next steps. Osiris is assistive technology and does not replace licensed clinical care or emergency services.",
  },
  {
    title: "The Porch",
    body: "A community experience where individuals can connect around shared experiences and wellbeing.",
  },
  {
    title: "Patient messaging",
    body: "Support communication between employees and their authorized care teams.",
  },
  {
    title: "Workforce program insights",
    body: "Explore aggregate reporting that helps employers understand program engagement while protecting individual clinical information. Employer-specific reporting is an implementation requirement, not a current employer dashboard.",
  },
] as const;

const everydayItems = [
  "Mood check-ins",
  "Behavioral health assessments",
  "Osiris",
  "The Porch",
  "Care team messaging",
  "Appointment scheduling",
  "Ongoing engagement",
] as const;

const careItems = [
  "Provider discovery",
  "Appointment scheduling",
  "Virtual behavioral health appointments",
  "Behavioral health assessments",
  "Care team communication",
  "Follow-up support",
  "Care navigation",
] as const;

const privacyPrinciples = [
  {
    title: "Individual confidentiality",
    body: "Employers should not receive employees’ clinical notes, diagnoses, private messages, assessment responses, or individual treatment histories through employer reporting.",
  },
  {
    title: "Appropriate access",
    body: "Clinical and navigation information should only be available to authorized care professionals according to their roles and applicable requirements.",
  },
  {
    title: "Aggregate program reporting",
    body: "Employer reporting should focus on appropriately aggregated program activity rather than identifiable employee health information.",
  },
  {
    title: "Responsible data governance",
    body: "Program reporting and data access must follow applicable privacy requirements, contractual obligations, and security controls.",
  },
] as const;

const insightItems = [
  "Program participation",
  "Aggregate engagement",
  "Overall appointment utilization",
  "Aggregate assessment participation",
  "Program activity trends",
  "Available population-level outcomes",
] as const;

const benefitItems = [
  {
    title: "Supplemental mental health benefits",
    body: "Explore additional digital engagement and behavioral health access alongside existing employee benefits.",
  },
  {
    title: "Focused wellbeing programs",
    body: "Launch targeted initiatives aligned with defined workforce needs and organizational objectives.",
  },
  {
    title: "Behavioral health access",
    body: "Explore virtual behavioral health services subject to provider availability, licensing, and agreed program arrangements.",
  },
  {
    title: "Care navigation",
    body: "Explore coordinated support for employees navigating behavioral health referrals and practical barriers.",
  },
] as const;

const partnershipModels = [
  {
    title: "Platform deployment",
    body: "Explore employee access to LoveJoy’s connected behavioral health technology.",
    Icon: Briefcase,
  },
  {
    title: "Care navigation",
    body: "Explore coordinated referral, outreach, and resource navigation services.",
    Icon: Network,
  },
  {
    title: "Clinical services",
    body: "Explore virtual behavioral healthcare subject to provider availability, licensing, credentialing, and program requirements.",
    Icon: HeartPulse,
  },
  {
    title: "Targeted wellbeing programs",
    body: "Explore focused initiatives aligned with specific workforce populations and agreed objectives.",
    Icon: Users,
  },
] as const;

const implementationSteps = [
  {
    step: "01",
    title: "Understand",
    body: "Align on workforce needs, existing benefits, program objectives, and privacy requirements.",
    Icon: ClipboardList,
  },
  {
    step: "02",
    title: "Configure",
    body: "Determine appropriate technology capabilities, service configurations, access controls, and reporting requirements.",
    Icon: Network,
  },
  {
    step: "03",
    title: "Launch",
    body: "Coordinate employee communications, onboarding, and agreed program deployment activities.",
    Icon: Users,
  },
  {
    step: "04",
    title: "Evaluate",
    body: "Review appropriately aggregated engagement information, stakeholder feedback, and agreed program measures.",
    Icon: BarChart3,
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
      className={`w-full overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.35)] ${className}`}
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

function CroppedPhone({
  src,
  alt,
  objectPosition = "object-top",
  className = "",
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.35)] ${className}`}
    >
      <div className="relative aspect-[1206/2622]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="180px"
          className={`object-cover ${objectPosition}`}
        />
      </div>
    </div>
  );
}

export function EmployersLanding() {
  return (
    <>
      <style>{`
        @keyframes employers-path {
          to { stroke-dashoffset: -56; }
        }
        .employers-path {
          stroke-dasharray: 7 11;
          animation: employers-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .employers-path { animation: none; }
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
            <p className="animate-fade-up type-eyebrow text-gold">For Employers</p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              Healthier people.
              <br />
              <span className="text-gold">Stronger workplaces.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Give your people a better way to access mental healthcare, navigate
              life’s challenges and stay connected to meaningful support — at
              work and beyond.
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
                src="/images/employers/emp-hero-team.jpg"
                alt="Coworkers collaborating in a contemporary workplace"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[center_18%] lg:object-[46%_22%]"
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
                  className="employers-path"
                  d="M40 470 C 170 430, 250 360, 370 390 S 520 470, 620 340"
                  stroke="#ffe612"
                  strokeWidth="2.5"
                  strokeOpacity="0.9"
                />
              </svg>
            </div>
            <div className="absolute bottom-4 right-2 w-[36%] max-w-[9.75rem] lg:bottom-10 lg:right-6 lg:max-w-[11.5rem]">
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
            <p className="type-eyebrow text-navy lg:pt-3">
              The workplace mental health impact
            </p>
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
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                    {item.scope}
                  </p>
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
          </div>
          <p className="mt-6 type-body-sm text-muted">
            The WHO figures are global economic estimates. The APA figure is a
            US employee survey finding. None of these numbers are LoveJoy
            customer outcomes. APA’s 2024 survey reported 39% for the same
            disclosure question; the 2025 survey is the latest published
            comparable result used here.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[34rem] lg:rounded-none">
            <Image
              src="/images/employers/emp-experience.jpg"
              alt="Employee outdoors in warm sunlight with a calm, genuine smile"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[center_28%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-[linear-gradient(90deg,transparent_58%,#ffffff_100%)] lg:block"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">The employee experience</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Support for the person behind the job.
            </h2>
            <p className="mt-4 type-body text-muted">
              Your employees bring their whole selves to work. Personal
              challenges, stress, family responsibilities and mental health
              needs do not disappear when the workday begins. LoveJoy helps
              organizations offer a connected behavioral health experience that
              gives people more ways to find support, access professional care
              and stay engaged throughout their everyday lives.
            </p>
            <ul className="mt-8 space-y-5">
              {employeeValues.map((item) => (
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
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy platform</p>
              <h2 className="mt-3 type-section text-navy-deep">
                More than a benefit. A connected mental health experience.
              </h2>
              <p className="mt-4 type-body text-muted">
                Bring professional care, everyday wellbeing tools, care
                navigation and community connection together through one
                behavioral health technology ecosystem.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link href="/for-organizations/platform" className="text-sm font-semibold text-navy">
                  Platform overview →
                </Link>
                <Link href="/osiris" className="text-sm font-semibold text-navy">
                  Osiris →
                </Link>
                <Link href="/the-porch" className="text-sm font-semibold text-navy">
                  The Porch →
                </Link>
              </div>
            </div>
            <div>
              <div className="relative mx-auto flex min-h-[30rem] w-full max-w-xl items-end justify-center gap-3">
                <div className="w-36 -rotate-6">
                  <CroppedPhone
                    src="/images/deck-patient-app.png"
                    alt="LoveJoy Assessment Center with demonstration data"
                  />
                </div>
                <div className="z-10 w-48">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app dashboard"
                  />
                </div>
                <div className="hidden w-32 rotate-6 sm:block">
                  <CroppedPhone
                    src="/images/universities/patient-home-dashboard.png"
                    alt="LoveJoy patient app Osiris and mood check-in tools"
                    objectPosition="object-[center_28%]"
                  />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-4 lg:justify-end">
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
                  className="h-10 w-10 rounded-lg"
                />
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {platformCapabilities.map((item) => (
              <article key={item.title} className="flex gap-4">
                <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
                <div>
                  <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                  <p className="mt-2 type-body-sm text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="type-eyebrow text-navy">Care that fits real life</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Mental health support shouldn’t end when the appointment does.
            </h2>
            <p className="mt-4 type-body text-muted">
              Employees experience challenges throughout their day, not only
              during scheduled clinical visits. LoveJoy provides additional ways
              to reflect, stay connected and seek appropriate support.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {everydayItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden strokeWidth={2.2} />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              These tools support engagement between visits. They do not provide
              continuous clinical monitoring, 24/7 human support, or immediate
              clinician availability.
            </p>
          </div>
          <div className="relative min-h-[30rem]">
            <div className="relative mb-6 h-56 overflow-hidden rounded-[1.75rem] md:absolute md:inset-y-4 md:left-0 md:mb-0 md:block md:h-auto md:w-[52%]">
              <Image
                src="/images/employers/emp-everyday.jpg"
                alt="Employee using a smartphone at home after work"
                fill
                sizes="32vw"
                className="object-cover object-[center_20%]"
              />
            </div>
            <div className="relative mx-auto flex max-w-xl items-end justify-center gap-3 md:justify-end">
              <div className="w-[40%] max-w-[10rem] -rotate-6">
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
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative mb-8 min-h-[26rem] lg:mb-0 lg:min-h-[34rem]">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem]">
              <Image
                src="/images/employers/emp-virtual-care.jpg"
                alt="Employee joining a virtual behavioral health visit from home"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[center_30%]"
              />
            </div>
            <div className="absolute -bottom-4 right-3 w-40 lg:right-6">
              <CroppedPhone
                src="/images/universities/patient-home-dashboard.png"
                alt="LoveJoy patient app appointment tools"
                objectPosition="object-[center_18%]"
              />
            </div>
          </div>
          <div>
            <p className="type-eyebrow text-navy">When more support is needed</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A clearer path to professional mental healthcare.
            </h2>
            <p className="mt-4 type-body text-muted">
              When employees need professional support, LoveJoy helps connect
              them with available behavioral health services through a
              coordinated digital experience. Appointment availability depends
              on licensed clinicians and open schedules.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {careItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden strokeWidth={2.2} />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">The employee journey</p>
          <h2 className="mt-3 max-w-3xl type-section">
            A connected path to wellbeing.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-white/80">
            LoveJoy can connect check-ins, support, care, and ongoing
            engagement.
          </p>
          <EmployersJourney />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for your workforce</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Different workplaces. One human need for support.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            LoveJoy can explore programs for healthcare, frontline, professional,
            small-business, and enterprise workforces. This page does not claim
            existing employer relationships.
          </p>
          <EmployersAudienceSelector />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <p className="type-eyebrow text-navy">Personal care stays personal</p>
              <h2 className="mt-3 type-section text-navy-deep">
                Employees deserve support they can trust.
              </h2>
              <p className="mt-4 type-body text-muted">
                A successful workplace mental health program depends on employee
                confidence. Personal conversations, clinical information and
                individual wellbeing activity must be protected from
                inappropriate workplace access. Privacy-preserving employer
                reporting is an agreed implementation requirement.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href="https://trust.lovejoy.health/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-navy"
                >
                  Trust Center →
                </a>
                <Link href="/security-compliance" className="text-sm font-semibold text-navy">
                  Security & Compliance →
                </Link>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[#f7f4ee] p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-navy">
                  EMPLOYEE EXPERIENCE
                </p>
                <div className="mx-auto mt-4 w-[70%] max-w-[11rem]">
                  <PhoneFrame
                    src="/images/universities/patient-home-dashboard.png"
                    alt="Private employee LoveJoy app experience"
                  />
                </div>
              </div>
              <div className="rounded-[1.5rem] bg-navy p-5 text-white">
                <p className="text-xs font-semibold tracking-[0.14em] text-gold">
                  EMPLOYER VIEW
                </p>
                <div className="mt-6 space-y-3">
                  {["Participation", "Engagement", "Appointment activity"].map((item) => (
                    <div key={item} className="rounded-xl bg-white/10 px-4 py-3">
                      <p className="text-sm font-medium">{item}</p>
                      <p className="mt-1 text-xs text-white/70">
                        Aggregate only, if privacy controls are agreed
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {privacyPrinciples.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-navy" aria-hidden />
                  <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                </div>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
          <div>
            <p className="type-eyebrow text-navy">Understand your program</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Meaningful insights. Without compromising employee privacy.
            </h2>
            <p className="mt-4 type-body text-muted">
              Explore appropriately aggregated reporting that helps
              organizations understand whether their mental health program is
              reaching employees and supporting engagement. These reporting
              areas are subject to implementation and privacy validation.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {insightItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden strokeWidth={2.2} />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              LoveJoy does not present employee productivity scores,
              absenteeism reductions, retention improvements, ROI calculations,
              medical cost savings, individual risk scores, or department-level
              mental health surveillance.
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(2,24,72,0.1)] ring-1 ring-black/[0.04]">
            <p className="text-xs font-semibold tracking-[0.14em] text-navy">
              AGGREGATE REPORTING
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["Participation", "Program reach"],
                ["Engagement", "Ongoing activity"],
                ["Utilization", "Appointment activity"],
              ].map(([title, label]) => (
                <div key={title} className="rounded-2xl bg-[#f7f4ee] p-4">
                  <p className="font-display text-lg text-navy-deep">{title}</p>
                  <p className="mt-2 text-sm text-muted">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-[#f7f4ee] p-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                Activity trend
              </p>
              <svg
                viewBox="0 0 320 96"
                className="mt-3 h-24 w-full"
                role="img"
                aria-label="Aggregate activity trend"
              >
                <path
                  d="M8 72 C 48 68, 72 54, 104 50 S 160 58, 196 40 S 252 28, 312 22"
                  fill="none"
                  stroke="#042268"
                  strokeWidth="3"
                />
                <path
                  d="M8 80 C 52 76, 84 70, 120 66 S 188 62, 228 54 S 276 48, 312 44"
                  fill="none"
                  stroke="#ffe612"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Fit into your benefits strategy</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Build on the support you already offer.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Every organization approaches employee wellbeing differently.
            LoveJoy can explore a partnership that complements existing
            healthcare benefits, employee assistance programs and workplace
            wellbeing initiatives.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {["Health plan", "Existing EAP", "Workplace wellbeing", "LoveJoy"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`rounded-[1.35rem] px-5 py-6 ${
                    index === 3 ? "bg-navy text-white" : "bg-[#f7f4ee] text-navy-deep"
                  }`}
                >
                  <p className="font-display text-xl">{item}</p>
                  <p className={`mt-2 text-sm ${index === 3 ? "text-white/80" : "text-muted"}`}>
                    {index === 3
                      ? "Connected employee experience"
                      : "Existing support"}
                  </p>
                </div>
              ),
            )}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {benefitItems.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="font-display text-xl text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 type-body-sm text-muted">
            This page does not claim integrations with HRIS, payroll, benefits
            administration, or EAP vendor systems.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Partnership options</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            A partnership that works for your people.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Work with LoveJoy to explore a behavioral health program aligned
            with your workforce, existing benefits and organizational
            objectives.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {partnershipModels.map((item) => (
              <article key={item.title} className="border-t border-navy/15 pt-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy-deep">
                  <item.Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <Link
            href="/about/contact"
            className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Discuss an Employee Program
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/employers/emp-brokers.jpg"
              alt="Benefits professionals collaborating with organizational leaders"
              width={1200}
              height={800}
              className="h-[22rem] w-full object-cover md:h-[28rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">For benefits partners</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Bring connected mental health support to your clients.
            </h2>
            <p className="mt-4 type-body text-muted">
              LoveJoy welcomes conversations with benefits consultants, brokers
              and strategic partners interested in exploring connected
              behavioral healthcare solutions for employer clients.
            </p>
            <Link
              href="/about/contact"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore a Partnership
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">From partnership to program</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Designed around your organization.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Timelines depend on workforce needs, privacy requirements, and
            program design.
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
                <h3 className="mt-2 font-display text-xl text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">Questions employers ask</h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {employersFaqs.map((item) => (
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
          src="/images/employers/emp-closing.jpg"
          alt="City and neighborhood landscape at sunset"
          fill
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.7)_0%,rgba(4,34,104,0.38)_48%,rgba(4,34,104,0.16)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Let’s support your workforce</p>
            <h2 className="mt-3 max-w-xl type-section">
              Give your people a better way to{" "}
              <span className="text-gold">find support.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Partner with LoveJoy to expand access to behavioral healthcare,
              support everyday wellbeing and create a more connected mental
              health experience for your workforce.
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
          { href: "/for-individuals", label: "For Individuals" },
          { href: "/osiris", label: "Osiris" },
          { href: "/the-porch", label: "The Porch" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/insights", label: "Insights & Reporting" },
          { href: "/for-organizations/health-systems", label: "Health Systems & Clinics" },
          { href: "/for-organizations/health-plans", label: "Health Plans" },
          { href: "/security-compliance", label: "Security & Compliance" },
          { href: "/about/contact", label: "Contact" },
        ]}
      />
    </>
  );
}
