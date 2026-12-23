import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Check,
  ClipboardList,
  HeartPulse,
  Lock,
  Network,
  Shield,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { StudentAthletesAudienceSelector } from "@/components/StudentAthletesAudienceSelector";
import { StudentAthletesJourney } from "@/components/StudentAthletesJourney";
import { studentAthletesFaqs } from "@/lib/studentAthletesPage";

const heroValues = [
  { label: "Athlete Wellbeing", Icon: HeartPulse },
  { label: "Connected Care & Navigation", Icon: Network },
  { label: "Program Insights", Icon: BarChart3 },
] as const;

const researchHighlights = [
  {
    value: "82.9%",
    label:
      "Of surveyed varsity athletes reported feeling overwhelmed by daily responsibilities.",
    source: "Journal of Athletic Training, 2023",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11215730/",
    Icon: Activity,
    scope: "Historical self-report, 2011–2019",
  },
  {
    value: "47.5%",
    label:
      "Of surveyed varsity athletes reported experiencing overwhelming anxiety.",
    source: "Journal of Athletic Training, 2023",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11215730/",
    Icon: HeartPulse,
    scope: "Historical self-report, 2011–2019",
  },
  {
    value: "4 core practices",
    label:
      "The NCAA’s framework for supporting student-athlete mental health.",
    source: "NCAA Mental Health Best Practices",
    href: "https://www.ncaa.org/what-we-do/health-safety-and-performance/mental-health/best-practices/",
    Icon: ClipboardList,
    scope: "Institutional framework",
  },
] as const;

const challenges = [
  {
    title: "Performance and competition pressure",
    body: "The expectations of competitive athletics can create stress that extends beyond game day.",
  },
  {
    title: "Academic and time demands",
    body: "Balancing training, travel, coursework, and personal responsibilities can leave little time to seek support.",
  },
  {
    title: "Injury and recovery",
    body: "Physical injuries and time away from competition can affect emotional wellbeing and athletic identity.",
  },
  {
    title: "Identity and life transitions",
    body: "Transfers, graduation, and the end of competitive athletics can bring uncertainty and significant personal changes.",
  },
  {
    title: "Stigma and help-seeking",
    body: "Athletes may hesitate to seek support because of concerns about privacy, judgment, or how others perceive them.",
  },
] as const;

const platformCapabilities = [
  {
    title: "Virtual behavioral healthcare",
    body: "Help student-athletes access available licensed behavioral health professionals through convenient virtual appointments.",
  },
  {
    title: "Behavioral health assessments",
    body: "Support evidence-based screenings, mood check-ins, and ongoing reflection.",
  },
  {
    title: "Care navigation",
    body: "Coordinate referrals, outreach, follow-up, and practical barriers to care.",
  },
  {
    title: "Osiris",
    body: "Intelligent behavioral health assistance that helps athletes reflect, explore challenges, and identify appropriate next steps. Osiris is assistive technology, not a licensed clinician.",
  },
  {
    title: "The Porch",
    body: "Community connection through shared experiences and relevant wellbeing conversations. The Porch is not a crisis service.",
  },
  {
    title: "Clinical workspace",
    body: "Equip participating behavioral health professionals with scheduling, documentation, assessment review, and patient communication capabilities.",
  },
  {
    title: "Program insights",
    body: "Give appropriately authorized teams visibility into relevant program participation and engagement. Athletics-specific reporting is an implementation requirement.",
  },
] as const;

const osirisThemes = [
  "Managing everyday stress",
  "Navigating academic pressure",
  "Reflecting on competition-related anxiety",
  "Exploring feelings during injury recovery",
  "Adjusting to new environments",
  "Understanding behavioral health assessment results",
  "Preparing to speak with a care professional",
] as const;

const porchThemes = [
  "Life beyond the uniform",
  "Balancing sport and academics",
  "Injury and emotional wellbeing",
  "Navigating transitions",
  "Finding confidence outside competition",
  "Building meaningful connections",
] as const;

const careItems = [
  "Provider discovery",
  "Appointment scheduling",
  "Virtual behavioral health appointments",
  "Behavioral health assessments",
  "Patient messaging",
  "Care navigation",
  "Follow-up support",
] as const;

const ncaaAreas = [
  {
    title: "Healthy environments",
    body: "Explore digital wellbeing engagement, community connection, and resources that complement campus mental health promotion initiatives.",
  },
  {
    title: "Identification and screening",
    body: "Support validated behavioral health assessments and appropriate follow-up workflows.",
  },
  {
    title: "Referral pathways",
    body: "Help authorized care teams organize referrals, coordinate outreach, and document relevant next steps.",
  },
  {
    title: "Licensed care",
    body: "Equip participating licensed behavioral health professionals with connected clinical tools and virtual care capabilities.",
  },
] as const;

const navigationCapabilities = [
  "Referral intake",
  "Referral status tracking",
  "Navigator assignment",
  "Caseload management",
  "Outreach",
  "Follow-up tasks",
  "Appointment coordination",
  "Referral closure",
] as const;

const privacyPrinciples = [
  {
    title: "Personal confidentiality",
    body: "Protect individual clinical information from inappropriate access.",
  },
  {
    title: "Independent clinical decisions",
    body: "Mental healthcare decisions remain with appropriately qualified healthcare professionals.",
  },
  {
    title: "Appropriate institutional visibility",
    body: "Athletics administrators should receive only information appropriate to their authorized roles and applicable requirements.",
  },
  {
    title: "Responsible information sharing",
    body: "Information sharing must follow applicable privacy requirements, consent arrangements, clinical obligations, and institutional policies.",
  },
] as const;

const insightItems = [
  "Aggregate program participation",
  "Overall appointment utilization",
  "Referral activity",
  "Aggregate assessment participation",
  "Engagement trends",
  "Follow-up activity",
  "Available population-level outcomes",
] as const;

const partnershipModels = [
  {
    title: "Platform deployment",
    body: "Explore access to LoveJoy’s connected behavioral health technology for participating student-athletes.",
    Icon: Users,
  },
  {
    title: "Existing clinical teams",
    body: "Equip appropriately authorized campus or athletics mental health professionals with connected clinical tools.",
    Icon: HeartPulse,
  },
  {
    title: "Clinical services",
    body: "Explore access to LoveJoy-affiliated behavioral health professionals, subject to availability, licensing, credentialing, and program requirements.",
    Icon: Shield,
  },
  {
    title: "Care navigation",
    body: "Explore coordinated referral, outreach, and follow-up workflows.",
    Icon: Network,
  },
  {
    title: "Conference or multi-campus programs",
    body: "Explore coordinated initiatives involving multiple participating institutions.",
    Icon: BarChart3,
  },
] as const;

const implementationSteps = [
  {
    step: "01",
    title: "Understand",
    body: "Review existing sports medicine resources, counseling services, student-athlete needs, and institutional objectives.",
    Icon: ClipboardList,
  },
  {
    step: "02",
    title: "Align",
    body: "Determine appropriate clinical arrangements, referral pathways, privacy controls, and technology configurations.",
    Icon: Network,
  },
  {
    step: "03",
    title: "Launch",
    body: "Coordinate athlete onboarding, staff training, and agreed program deployment activities.",
    Icon: Users,
  },
  {
    step: "04",
    title: "Evaluate",
    body: "Review appropriately scoped program information, stakeholder feedback, and agreed evaluation measures.",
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

function OsirisChatPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[13.5rem] overflow-hidden rounded-[1.75rem] border-[5px] border-navy-deep bg-white shadow-[0_24px_50px_rgba(2,24,72,0.28)]">
      <div className="absolute left-1/2 top-0 z-10 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-navy-deep" />
      <div className="min-h-[24rem] bg-gradient-to-b from-[#EFE8FF] to-white px-3.5 pb-4 pt-7">
        <p className="text-center text-sm font-semibold text-navy-deep">Osiris</p>
        <p className="mt-1 text-center text-[10px] text-muted">Guided support</p>
        <div className="mt-4 space-y-2.5">
          <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-white px-3 py-2.5 text-[11px] leading-snug text-navy shadow-sm">
            What&apos;s been weighing on you today?
          </div>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-navy px-3 py-2.5 text-[11px] leading-snug text-white">
            Practice went fine. I still can&apos;t switch off.
          </div>
          <div className="max-w-[94%] rounded-2xl rounded-bl-md bg-white px-3 py-2.5 text-[11px] leading-snug text-navy shadow-sm">
            That makes sense. Want to unpack what&apos;s driving it, or look at a
            next step?
          </div>
          <div className="ml-auto max-w-[70%] rounded-2xl rounded-br-md bg-navy/10 px-3 py-2 text-[11px] font-medium text-navy">
            A next step…
          </div>
        </div>
      </div>
    </div>
  );
}

function PorchPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[14rem] overflow-hidden rounded-[1.75rem] border-[5px] border-navy-deep bg-white shadow-[0_24px_50px_rgba(2,24,72,0.2)]">
      <div className="absolute left-1/2 top-0 z-10 h-4 w-20 -translate-x-1/2 rounded-b-xl bg-navy-deep" />
      <div className="min-h-[24rem] bg-[#f7f4ee] px-3.5 pb-4 pt-7">
        <div className="flex items-center justify-center gap-2">
          <Image
            src="/images/porch-icon.png"
            alt=""
            width={22}
            height={22}
            className="h-5 w-5"
          />
          <p className="text-sm font-semibold text-navy-deep">The Porch</p>
        </div>
        <p className="mt-1 text-center text-[10px] text-muted">
          Demonstration community preview
        </p>
        <div className="mt-4 space-y-2.5">
          <div className="rounded-2xl bg-white px-3 py-2.5 text-[11px] leading-snug text-navy shadow-sm">
            Life beyond the uniform can feel quieter than people expect.
          </div>
          <div className="rounded-2xl bg-white px-3 py-2.5 text-[11px] leading-snug text-navy shadow-sm">
            Balancing travel, class, and recovery is a lot. You are not the only
            one.
          </div>
          <div className="rounded-2xl bg-navy px-3 py-2.5 text-[11px] leading-snug text-white">
            Shared conversation example. Not a real athlete post.
          </div>
        </div>
      </div>
    </div>
  );
}

export function StudentAthletesLanding() {
  return (
    <>
      <style>{`
        @keyframes student-athletes-path {
          to { stroke-dashoffset: -56; }
        }
        .student-athletes-path {
          stroke-dasharray: 7 11;
          animation: student-athletes-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .student-athletes-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              For student-athlete mental health
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              The person behind
              <br />
              <span className="text-gold">the performance.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Give student-athletes a connected mental health experience that
              supports them through the demands of sport, school and everyday
              life — with professional care, ongoing support and a community
              that understands.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Support Your Athletes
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
                src="/images/student-athletes/sa-hero-athlete.jpg"
                alt="Collegiate track athlete looking toward stadium lights at dusk"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-[center_22%] lg:object-[58%_28%]"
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
                  className="student-athletes-path"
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
                  alt="LoveJoy patient app dashboard with demonstration data"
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
              The student-athlete mental health landscape
            </p>
            <ul className="grid gap-6 md:grid-cols-3">
              {researchHighlights.map((item, index) => (
                <li
                  key={item.value}
                  className={
                    index > 0 ? "md:border-l md:border-navy/10 md:pl-6" : undefined
                  }
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy">
                    <item.Icon className="h-4 w-4 text-gold" aria-hidden />
                  </span>
                  <p className="mt-3 font-display text-4xl text-navy-deep">
                    {item.value}
                  </p>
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
            The first two figures come from National College Health Assessment
            responses of 51,882 varsity athletes between 2011 and 2019, analyzed
            in research published in 2023. They are self-reported symptoms, not
            clinical diagnoses, and they are not current prevalence estimates.
            The NCAA framework is a separate institutional recommendation.
            More recent NCAA Division I survey findings from October 2025 also
            report frequent overwhelm and anxiety, and those results are scoped
            to Division I respondents.{" "}
            <a
              href="https://ncaaorg.s3.amazonaws.com/research/snap/Oct2025RES_SNAPStudy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              NCAA SNAP Study, October 2025
            </a>
            . None of these figures are LoveJoy customer outcomes.
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] lg:min-h-[34rem] lg:rounded-none">
            <Image
              src="/images/student-athletes/sa-challenge.jpg"
              alt="Collegiate soccer player sitting quietly after practice"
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
            <p className="type-eyebrow text-navy">
              The pressures behind the performance
            </p>
            <h2 className="mt-3 type-section text-navy-deep">
              High performance comes with real pressure.
            </h2>
            <p className="mt-4 type-body text-muted">
              Student-athletes navigate demanding schedules, academic
              expectations, competition, injuries, relationships and uncertainty
              about the future. Behind every uniform is a person managing
              challenges that extend far beyond the game. LoveJoy helps athletic
              programs create more connected pathways to mental healthcare and
              ongoing wellbeing support.
            </p>
            <ul className="mt-8 space-y-5">
              {challenges.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold">
                    <Check
                      className="h-3.5 w-3.5 text-navy-deep"
                      aria-hidden
                      strokeWidth={2.4}
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-navy-deep">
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
        className="bg-atmosphere px-3 py-16 md:px-4 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">The LoveJoy solution</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            One connected mental health ecosystem for student-athletes.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Bring professional care, everyday wellbeing tools, human navigation
            and community connection together through one behavioral health
            technology platform.
          </p>

          <div className="mt-12 grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="overflow-hidden rounded-[1.5rem] border border-navy/10 bg-white shadow-[0_24px_60px_rgba(2,24,72,0.16)]">
              <div className="flex items-center gap-2 border-b border-navy/10 bg-[#f4f7fb] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                <span className="ml-2 text-xs font-medium text-muted">
                  Organization workspace · demonstration data
                </span>
              </div>
              <Image
                src="/images/deck-organization.png"
                alt="LoveJoy organization workspace with fictional Houston Clinic demonstration data"
                width={1600}
                height={980}
                className="h-auto w-full"
              />
            </div>
            <div className="relative mx-auto flex w-full max-w-md items-end justify-center gap-4 lg:max-w-none">
              <div className="w-[42%] max-w-[10.5rem]">
                <OsirisChatPreview />
              </div>
              <div className="w-[42%] max-w-[10.5rem] pb-8">
                <CroppedPhone
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center with demonstration data"
                />
              </div>
            </div>
          </div>

          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {platformCapabilities.map((item) => (
              <li key={item.title} className="border-t border-navy/10 pt-4">
                <h3 className="font-display text-lg text-navy-deep">
                  {item.title}
                </h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 type-body-sm text-muted">
            The organization workspace shown here is a clinical and program
            operations view with fictional demonstration data. It is not a
            dedicated athletics dashboard, and it is not an athletics
            administrator reporting view.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep px-3 py-16 text-white md:px-4 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,92,255,0.22),transparent_36%),radial-gradient(circle_at_10%_80%,rgba(255,230,18,0.08),transparent_28%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <p className="type-eyebrow text-gold">Meet Osiris</p>
            <h2 className="mt-3 type-section">
              When there&apos;s more on your mind than the game.
            </h2>
            <p className="mt-4 max-w-xl type-body text-white/80">
              Sometimes the hardest part of finding support is knowing where to
              start. Osiris gives student-athletes a space to reflect, explore
              everyday challenges and identify appropriate next steps in their
              wellbeing journey.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {osirisThemes.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-white/70">
              Osiris is assistive technology. It is not a licensed clinician,
              diagnostic service, sports psychology treatment, medical
              clearance, or emergency response service.
            </p>
            <Link
              href="/osiris"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Discover Osiris
              <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="relative mx-auto min-h-[28rem] w-full max-w-xl">
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/student-athletes/sa-osiris.jpg"
                alt="Collegiate basketball player sitting quietly on arena bleachers after practice"
                width={1200}
                height={900}
                className="h-[28rem] w-full object-cover object-[center_20%] md:h-[34rem]"
              />
            </div>
            <div className="absolute -bottom-4 right-4 w-[42%] max-w-[12rem] md:right-8">
              <OsirisChatPreview />
            </div>
            <div className="absolute left-4 top-6 hidden max-w-[12rem] rounded-2xl bg-white/95 px-3 py-2 text-[11px] leading-snug text-navy shadow-lg md:block">
              Demonstration conversation. Osiris is not emergency care.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/student-athletes/sa-porch.jpg"
                alt="Collegiate athletes from volleyball, swimming, and soccer talking after practice"
                width={1400}
                height={900}
                className="h-[24rem] w-full object-cover md:h-[32rem]"
              />
            </div>
            <div className="absolute -bottom-6 right-4 w-[42%] max-w-[12.5rem] md:right-8">
              <PorchPreview />
            </div>
          </div>
          <div className="pt-8 lg:pt-0">
            <p className="type-eyebrow text-navy">Find your community</p>
            <h2 className="mt-3 type-section text-navy-deep">
              You don&apos;t have to carry it alone.
            </h2>
            <p className="mt-4 type-body text-muted">
              Student-athletes share experiences that can be difficult for
              others to fully understand. The Porch creates opportunities for
              connection, shared perspectives and conversations about wellbeing
              beyond competition.
            </p>
            <ul className="mt-8 space-y-3">
              {porchThemes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 type-body-sm text-muted">
              The Porch is a community experience. It is not clinical peer
              support delivered by trained specialists, and it is not a crisis
              service. A dedicated student-athlete circle should be confirmed
              for each program before it is advertised as available.
            </p>
            <Link
              href="/the-porch"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore The Porch
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <p className="type-eyebrow text-navy">When more support is needed</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A clearer path to professional care.
            </h2>
            <p className="mt-4 type-body text-muted">
              When student-athletes need additional support, LoveJoy helps
              connect them with available behavioral health professionals
              through a coordinated digital experience.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {careItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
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
              Appointment availability depends on licensing, location, and
              program design. Same-day or around-the-clock clinician
              availability is not guaranteed. This page does not advertise
              specialized sports psychology, performance coaching, medication
              management, or psychiatry.
            </p>
          </div>
          <div className="relative mx-auto min-h-[26rem] w-full max-w-xl">
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/student-athletes/sa-virtual-care.jpg"
                alt="Collegiate athlete joining a virtual behavioral health visit from a dorm room"
                width={1200}
                height={900}
                className="h-[26rem] w-full object-cover md:h-[32rem]"
              />
            </div>
            <div className="absolute -bottom-4 left-4 w-[38%] max-w-[10.5rem]">
              <CroppedPhone
                src="/images/universities/patient-home-dashboard.png"
                alt="LoveJoy patient app appointment and care tools with demonstration data"
              />
            </div>
            <div className="absolute -right-2 top-8 hidden w-[34%] max-w-[10rem] md:block">
              <CroppedPhone
                src="/images/provider-app.png"
                alt="LoveJoy clinician workspace with demonstration patient data"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-deep px-3 py-16 text-white md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">The student-athlete journey</p>
          <h2 className="mt-3 max-w-3xl type-section">
            Support through every stage of the season.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-white/75">
            This is an illustrative workflow showing how LoveJoy can connect
            check-ins, support, care, and ongoing engagement.
          </p>
          <StudentAthletesJourney />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Supporting collegiate athletics</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Help strengthen your approach to student-athlete mental health.
          </h2>
          <p className="mt-4 max-w-3xl type-body text-muted">
            The NCAA&apos;s Mental Health Best Practices provide a framework for
            supporting student-athlete mental wellbeing through healthy
            environments, identification and screening, referral planning and
            licensed care. LoveJoy offers connected behavioral health
            capabilities that can support components of an institution&apos;s
            broader mental health strategy.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ncaaAreas.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-navy/10 bg-[#f7f4ee] p-6"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl text-navy-deep">
                  {item.title}
                </h3>
                <p className="mt-3 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 type-body-sm text-muted">
            LoveJoy does not provide NCAA certification, guaranteed compliance,
            or automatic satisfaction of attestation requirements. Schools
            remain responsible for their clinical policies, screening protocols,
            emergency action plans, and applicable NCAA requirements. LoveJoy
            does not provide emergency response or automatic crisis escalation.{" "}
            <a
              href="https://www.ncaa.org/what-we-do/health-safety-and-performance/mental-health/best-practices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Read the NCAA Mental Health Best Practices
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for collegiate athletics</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Different programs. One commitment to athlete wellbeing.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Explore how a connected behavioral health program can complement
            existing campus and athletics resources. This page does not imply
            existing institutional relationships.
          </p>
          <StudentAthletesAudienceSelector />
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Connect the care team</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            When a concern is identified, the next step should be clear.
          </h2>
          <p className="mt-4 max-w-3xl type-body text-muted">
            Student-athlete support often involves multiple teams, including
            sports medicine, campus counseling, athletic training and student
            affairs. LoveJoy helps authorized care teams organize behavioral
            health referrals, coordinate outreach and maintain visibility into
            appropriate follow-up activities.
          </p>
          <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-navy/10 bg-[#f7f4ee] shadow-[0_24px_60px_rgba(2,24,72,0.12)]">
            <Image
              src="/images/deck-navigator.png"
              alt="LoveJoy navigator workspace with demonstration referral and caseload data"
              width={1600}
              height={980}
              className="h-auto w-full"
            />
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {navigationCapabilities.map((item) => (
              <li
                key={item}
                className="rounded-full border border-navy/10 bg-[#f7f4ee] px-4 py-2 text-sm text-navy-deep"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 type-body-sm text-muted">
            The navigator workspace shown here uses demonstration data. This
            page does not claim automatic integrations with athletic management
            systems, sports medicine records, or university systems. Coaches do
            not receive clinical access simply because they are part of an
            athletics department.
          </p>
          <Link
            href="/for-organizations/navigation"
            className="mt-6 inline-flex text-sm font-semibold text-navy"
          >
            Explore Care Navigation →
          </Link>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">The athlete comes first</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Mental healthcare should never come at the cost of trust.
          </h2>
          <p className="mt-4 max-w-3xl type-body text-muted">
            Student-athletes deserve to seek mental health support without
            inappropriate access to their personal information or pressure
            related to athletic participation. LoveJoy&apos;s institutional
            program design should maintain clear boundaries between individual
            healthcare information and appropriate program reporting.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[1.5rem] bg-white p-6 shadow-[0_12px_32px_rgba(2,24,72,0.08)]">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                Athlete application
              </p>
              <div className="mx-auto mt-5 w-40">
                <CroppedPhone
                  src="/images/universities/patient-home-dashboard.png"
                  alt="LoveJoy patient app used by the student-athlete"
                />
              </div>
              <p className="mt-5 type-body-sm text-muted">
                Personal check-ins, appointments, messaging, Osiris, and The
                Porch stay in the athlete&apos;s care experience.
              </p>
            </article>
            <article className="rounded-[1.5rem] bg-white p-6 shadow-[0_12px_32px_rgba(2,24,72,0.08)]">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                Authorized clinical workspace
              </p>
              <div className="mx-auto mt-5 w-40">
                <CroppedPhone
                  src="/images/provider-app.png"
                  alt="LoveJoy clinician workspace with demonstration data"
                />
              </div>
              <p className="mt-5 type-body-sm text-muted">
                Clinical notes, assessments, and treatment information belong
                with authorized healthcare professionals.
              </p>
            </article>
            <article className="rounded-[1.5rem] bg-white p-6 shadow-[0_12px_32px_rgba(2,24,72,0.08)]">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy">
                Institutional reporting
              </p>
              <div className="mt-5 rounded-[1.25rem] border border-dashed border-navy/20 bg-[#f7f4ee] p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-navy uppercase">
                  Illustrative visualization
                </p>
                <p className="mt-3 font-display text-3xl text-navy-deep">
                  Program activity
                </p>
                <p className="mt-2 type-body-sm text-muted">
                  Fictional Northbridge Athletics example. Not a production
                  athletics dashboard.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-navy-deep">
                  <li>Participation trend</li>
                  <li>Referral activity</li>
                  <li>Follow-up completion</li>
                </ul>
              </div>
              <p className="mt-5 type-body-sm text-muted">
                Athletics administrators should receive only appropriately
                scoped program information. Privacy-preserving athletics
                reporting is an implementation requirement.
              </p>
            </article>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {privacyPrinciples.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <Lock className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden />
                <div>
                  <h3 className="font-display text-lg text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 type-body-sm text-muted">
            Coaches and nonclinical athletics administrators must not
            automatically receive clinical notes, diagnoses, individual
            assessment responses, Osiris conversations, private messages,
            treatment histories, or individual mental health risk scores. Mental
            health information must not be used to rank athletes, determine
            scholarships, influence playing time, or automate return-to-play
            decisions. Applicable HIPAA and FERPA considerations should be
            reviewed with qualified compliance professionals.{" "}
            <Link
              href="/security-compliance"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Security & Compliance
            </Link>
            {" · "}
            <a
              href="https://trust.lovejoy.health/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Trust Center
            </a>
          </p>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Understand your program</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Meaningful insights that put athlete wellbeing first.
          </h2>
          <p className="mt-4 max-w-3xl type-body text-muted">
            Explore appropriately scoped reporting that helps authorized
            institutional teams understand program participation, engagement and
            available behavioral health outcomes.
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <ul className="space-y-3">
              {insightItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-navy"
                    aria-hidden
                    strokeWidth={2.2}
                  />
                  <span className="type-body-sm text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-[1.75rem] border border-dashed border-navy/20 bg-[#f7f4ee] p-6 md:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-navy uppercase">
                Illustrative visualization
              </p>
              <h3 className="mt-3 font-display text-2xl text-navy-deep">
                Northbridge Athletics program activity
              </h3>
              <p className="mt-2 type-body-sm text-muted">
                Fictional institution and sanitized demonstration figures. This
                is not a production athletics reporting interface.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                    Participation
                  </p>
                  <p className="mt-2 font-display text-3xl text-navy-deep">—</p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                    Referrals
                  </p>
                  <p className="mt-2 font-display text-3xl text-navy-deep">—</p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-navy uppercase">
                    Follow-up
                  </p>
                  <p className="mt-2 font-display text-3xl text-navy-deep">—</p>
                </div>
              </div>
              <div className="mt-6 h-28 rounded-2xl bg-[linear-gradient(180deg,#e8eef8_0%,#ffffff_100%)]" />
            </div>
          </div>
          <p className="mt-6 type-body-sm text-muted">
            LoveJoy does not currently offer a validated athletics-only
            dashboard. Reporting should never include athletic performance
            improvements, injury recovery predictions, return-to-play
            recommendations, scholarship retention claims, team-level mental
            health rankings, individual athlete risk scores for coaches, or
            guaranteed clinical outcomes.{" "}
            <Link
              href="/for-organizations/insights"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Insights & Reporting
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="overflow-hidden rounded-[2rem]">
            <Image
              src="/images/student-athletes/sa-partnership.jpg"
              alt="Collegiate swimmer after practice, wrapped in a towel by the pool"
              width={1200}
              height={900}
              className="h-[24rem] w-full object-cover md:h-[32rem]"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Partnership options</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A partnership built around your athletes.
            </h2>
            <p className="mt-4 type-body text-muted">
              Work with LoveJoy to explore a behavioral health program aligned
              with your existing athletics resources, campus infrastructure and
              student-athlete wellbeing objectives.
            </p>
            <ul className="mt-8 space-y-5">
              {partnershipModels.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy">
                    <item.Icon className="h-4 w-4 text-gold" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-navy-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 type-body-sm text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/about/contact"
              className="type-button mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Discuss an Athletics Program
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">From partnership to program</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Built around your campus and athletic calendar.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Timelines depend on campus resources, privacy requirements, clinical
            arrangements, and the athletic calendar.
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

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">
            Questions athletic programs ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {studentAthletesFaqs.map((item) => (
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
            LoveJoy is not an emergency service. If someone is in immediate
            danger, call 911 or applicable campus emergency services. For US
            crisis support, call or text 988.{" "}
            <Link
              href="/resources/crisis"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Crisis Resources
            </Link>
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/student-athletes/sa-closing.jpg"
          alt="Empty collegiate stadium at sunset"
          fill
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.72)_0%,rgba(4,34,104,0.4)_48%,rgba(4,34,104,0.18)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Let&apos;s support your athletes</p>
            <h2 className="mt-3 max-w-xl type-section">
              Beyond the game.
              <br />
              <span className="text-gold">For the person.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Give your student-athletes more ways to find care, stay connected
              and navigate the challenges of sport, school and life.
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
          { href: "/for-organizations/universities", label: "Universities & Colleges" },
          { href: "/for-organizations/platform", label: "Platform Overview" },
          { href: "/for-individuals", label: "For Individuals" },
          { href: "/osiris", label: "Osiris" },
          { href: "/the-porch", label: "The Porch" },
          { href: "/for-organizations/navigation", label: "Care Navigation" },
          { href: "/for-organizations/insights", label: "Insights & Reporting" },
          { href: "/security-compliance", label: "Security & Compliance" },
          { href: "https://trust.lovejoy.health/", label: "Trust Center" },
          { href: "/resources/crisis", label: "Crisis Resources" },
          { href: "/about/contact", label: "Contact" },
        ]}
      />
    </>
  );
}
