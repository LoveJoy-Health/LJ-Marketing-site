import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Check,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MessageCircle,
  Mic,
  PhoneOff,
  Shield,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";
import { universityFaqs } from "@/lib/universityPage";

const audiences: { label: string; Icon: LucideIcon }[] = [
  { label: "Students", Icon: GraduationCap },
  { label: "Student-Athletes", Icon: Activity },
  { label: "Campus Care Teams", Icon: HeartHandshake },
  { label: "Counseling Centers", Icon: Users },
  { label: "University Leadership", Icon: Landmark },
];

const advantageGroups: {
  title: string;
  Icon: LucideIcon;
  items: { title: string; body: string }[];
}[] = [
  {
    title: "Get students into care",
    Icon: HeartHandshake,
    items: [
      {
        title: "Meet with a clinician online",
        body: "Students can see a behavioral health professional from their phone or computer.",
      },
      {
        title: "Spot concerns earlier",
        body: "Screenings and mood check-ins show when a student may need support.",
      },
      {
        title: "Get students to the right help",
        body: "A care navigator follows referrals and follow-up so students are less likely to stall.",
      },
    ],
  },
  {
    title: "Support them between visits",
    Icon: Users,
    items: [
      {
        title: "Message the care team",
        body: "Students can ask a question or share an update before the next appointment.",
      },
      {
        title: "Talk it through with Osiris",
        body: "A private AI companion for reflection, check-ins, and a next step. Osiris does not replace a clinician.",
      },
      {
        title: "Find community on The Porch",
        body: "A peer space where students can connect with others who understand campus life.",
      },
    ],
  },
  {
    title: "See whether it is working",
    Icon: BarChart3,
    items: [
      {
        title: "Review engagement and outcomes",
        body: "Authorized campus teams can see whether the program is reaching students.",
      },
      {
        title: "Know where follow-up is needed",
        body: "Leadership can spot gaps without opening individual student clinical records.",
      },
    ],
  },
];

const journey = [
  {
    step: "01",
    title: "Discover support",
    body: "Students explore available resources and care options.",
    image: "/images/universities/hero-campus-student.jpg",
    alt: "College student on campus",
  },
  {
    step: "02",
    title: "Understand their needs",
    body: "Assessments and mood check-ins help identify areas of concern.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center on a phone",
  },
  {
    step: "03",
    title: "Connect to care",
    body: "Students access appropriate clinical services and care navigation.",
    image: "/images/deck-navigator.png",
    alt: "LoveJoy care navigator workspace with demonstration data",
  },
  {
    step: "04",
    title: "Stay engaged",
    body: "Osiris, The Porch, and ongoing check-ins support continued engagement.",
    image: "/images/osiris-planet.png",
    alt: "Osiris",
  },
  {
    step: "05",
    title: "Measure progress",
    body: "Authorized care teams monitor relevant outcomes and coordinate follow-up.",
    image: "/images/universities/org-overview-uh.png",
    alt: "LoveJoy organization overview with demonstration data",
  },
] as const;

const campusRoles = [
  {
    title: "Counseling centers",
    body: "Support clinical workflows, referrals, follow-up, and continuity of care.",
    image: "/images/universities/counseling-session.jpg",
    alt: "Counselor speaking with a client in a private session",
  },
  {
    title: "Student affairs and wellbeing teams",
    body: "Connect students to relevant resources and encourage ongoing engagement.",
    image: "/images/universities/friends-laugh.jpg",
    alt: "College students talking together around a table",
  },
  {
    title: "Athletic departments",
    body: "Support student-athlete wellbeing through accessible, confidential behavioral health experiences.",
    image: "/images/universities/students-campus-walk.jpg",
    alt: "Students walking together across campus",
  },
  {
    title: "University leadership",
    body: "Gain appropriate visibility into program engagement and performance to inform institutional decisions.",
    image: "/images/universities/campus-quad.jpg",
    alt: "University campus building and lawn",
  },
] as const;

const impact = [
  { title: "Expand Access to Care", Icon: HeartHandshake },
  { title: "Strengthen Student Engagement", Icon: Users },
  { title: "Improve Care Coordination", Icon: Activity },
  { title: "Support Measurable Outcomes", Icon: BarChart3 },
] as const;

const partnerships = [
  "Technology platform deployment.",
  "Care navigation and coordination.",
  "Student engagement and wellbeing tools.",
  "Clinical service partnerships, subject to availability and applicable requirements.",
  "Organizational reporting and program oversight.",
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
    body: "Organizational reporting is scoped to authorized users. University administrators do not receive unrestricted access to individual student clinical records.",
  },
  {
    title: "Responsible AI assistance",
    body: "Osiris is a wellbeing companion, not emergency care. Care teams do not see Osiris conversations, and Osiris does not replace a clinician.",
  },
  {
    title: "Clinical oversight",
    body: "Licensed clinicians remain responsible for clinical care. Campus crisis protocols still apply, and Osiris and The Porch are not crisis services.",
  },
  {
    title: "Security and accessibility practices",
    body: "LoveJoy maintains administrative, technical, and physical safeguards and continues to evolve its security program. Organizations can request additional review materials through the Trust Center.",
  },
] as const;

function PhoneFrame({
  src,
  alt,
  className = "",
  scrollable = false,
  width = 390,
  height = 844,
}: {
  src: string;
  alt: string;
  className?: string;
  scrollable?: boolean;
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
      ) : (
        screen
      )}
    </div>
  );
}

function VideoVisitMock() {
  return (
    <div
      role="img"
      aria-label="Demonstration LoveJoy video visit with a therapist"
      className="mx-auto w-40 overflow-hidden rounded-[1.7rem] border-[5px] border-navy-deep bg-navy-deep shadow-[0_24px_50px_rgba(2,24,72,0.35)]"
    >
      <div className="relative aspect-[1206/2622] overflow-hidden bg-navy-deep">
        <Image
          src="/images/universities/video-visit-clinician.jpg"
          alt=""
          fill
          sizes="160px"
          className="object-cover object-[center_18%]"
        />
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent px-2 pb-6 pt-2.5 text-center text-white">
          <p className="text-[10px] font-semibold">Video Visit</p>
          <p className="text-[9px] text-white/75">04:32</p>
        </div>
        <div className="absolute right-2 top-11 h-[3.6rem] w-[2.7rem] overflow-hidden rounded-lg ring-2 ring-white/80">
          <Image
            src="/images/universities/video-visit-black-male-student.jpg"
            alt=""
            fill
            sizes="44px"
            className="object-cover object-[center_18%]"
          />
        </div>
        <div className="absolute bottom-[3.7rem] left-2 rounded-md bg-black/45 px-1.5 py-1 text-white backdrop-blur-sm">
          <p className="text-[9px] font-semibold">Dr. Jasmine Clarke</p>
          <p className="text-[8px] text-white/75">Therapist</p>
        </div>
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-full bg-black/55 px-1.5 py-1.5 text-white backdrop-blur-md">
          {[
            { label: "Mic", Icon: Mic },
            { label: "Camera", Icon: Video },
            { label: "Chat", Icon: MessageCircle },
          ].map(({ label, Icon }) => (
            <span key={label} className="flex w-7 flex-col items-center gap-0.5">
              <Icon className="h-3 w-3" aria-hidden strokeWidth={1.75} />
              <span className="text-[7px] text-white/80">{label}</span>
            </span>
          ))}
          <span className="flex w-7 flex-col items-center gap-0.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e23b3b]">
              <PhoneOff className="h-2.5 w-2.5" aria-hidden strokeWidth={2} />
            </span>
            <span className="text-[7px] text-white/80">End</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function LaptopFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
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

export function UniversityLanding() {
  return (
    <>
      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] md:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] md:gap-6 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              For Universities & Colleges
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 max-w-xl type-hero text-white">
              A stronger, healthier campus{" "}
              <span className="text-gold">community.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              A connected behavioral health platform that expands access,
              strengthens student engagement and supports student wellbeing —
              inside and outside the counseling center.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Request a Demo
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
            <ul className="animate-fade-up delay-300 mt-8 grid gap-3 sm:grid-cols-3">
              {[
                "Extend Care Capacity",
                "Strengthen Student Engagement",
                "Track Meaningful Outcomes",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm font-medium text-white/90"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto min-h-[30rem] w-full max-w-xl md:min-h-[36rem] md:max-w-none">
            <div className="absolute inset-y-0 left-0 right-0 overflow-hidden rounded-[2rem] md:-right-[max(1rem,calc((100vw-80rem)/2+1rem))] md:rounded-none">
              <Image
                src="/images/universities/hero-campus-student.jpg"
                alt="College student smiling on campus with a backpack and book"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-[62%_18%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.55)_18%,rgba(4,34,104,0.12)_42%,transparent_62%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#042268] to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#042268]/70 to-transparent md:hidden"
              />
            </div>
            <div className="absolute bottom-6 right-4 w-[44%] max-w-[12rem] rotate-[-8deg] md:bottom-10 md:right-2 md:max-w-[13.5rem]">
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

      <section className="border-b border-navy/10 bg-[#f4f7fc] px-3 py-8 md:px-4">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center font-display text-xl text-navy-deep md:text-2xl">
            Built for the unique needs of higher education.
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
            {audiences.map(({ label, Icon }, index) => (
              <li
                key={label}
                className={`flex flex-col items-center gap-2 px-3 text-center ${
                  index > 0 ? "lg:border-l lg:border-navy/15" : ""
                }`}
              >
                <Icon className="h-6 w-6 text-navy" aria-hidden strokeWidth={1.6} />
                <span className="text-sm font-medium text-navy-deep">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
            <div>
              <p className="type-eyebrow text-navy">The LoveJoy advantage</p>
              <h2 className="mt-3 type-section text-navy-deep">
                More than telehealth — a connected campus mental health ecosystem.
              </h2>
              <p className="mt-4 type-body text-muted">
                LoveJoy gives students a clear path to care, a team they can
                reach, and support on the days between appointments. Your campus
                gets one place to see whether that support is being used.
              </p>
            </div>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -right-6 top-6 h-40 w-40 rounded-full bg-sky/80 blur-2xl"
              />
              <div className="relative">
                <LaptopFrame
                  src="/images/universities/org-overview-uh.png"
                  alt="LoveJoy organization overview with demonstration data"
                />
                <p className="mt-3 text-xs text-muted">
                  Organization workspace shown with demonstration data.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {advantageGroups.map(({ title, Icon, items }) => (
              <article
                key={title}
                className="rounded-[1.75rem] bg-atmosphere p-6 ring-1 ring-black/[0.04]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-navy shadow-sm ring-1 ring-black/[0.04]">
                  <Icon className="h-5 w-5" aria-hidden strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-xl text-navy-deep">
                  {title}
                </h3>
                <ul className="mt-5 space-y-4">
                  {items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep">
                        <Check className="h-3.5 w-3.5" aria-hidden strokeWidth={2.5} />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy-deep">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-muted">
                          {item.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">One connected experience</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Everything your campus needs to support student wellbeing.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Connect students, clinicians, care navigators and campus leadership
            through technology designed to make behavioral healthcare more
            accessible, coordinated and measurable.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-6">
            <article className="group overflow-hidden rounded-[1.75rem] bg-navy p-5 text-white shadow-[0_16px_40px_rgba(2,24,72,0.16)] transition hover:-translate-y-0.5 md:col-span-3">
              <p className="type-eyebrow text-gold">Virtual Care</p>
              <h3 className="mt-2 font-display text-2xl">
                Connect students with behavioral health professionals.
              </h3>
              <p className="mt-3 type-body-sm text-white/75">
                Connect students with behavioral health professionals through a
                convenient virtual care experience.
              </p>
              <div className="mt-5 flex justify-center">
                <VideoVisitMock />
              </div>
              <p className="mt-3 text-center text-xs text-white/55">
                Demonstration video visit.
              </p>
            </article>

            <article className="group overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-[0_10px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5 md:col-span-3">
              <p className="type-eyebrow text-navy">Assessments</p>
              <h3 className="mt-2 font-display text-2xl text-navy-deep">
                Evidence-based screenings and ongoing measurement.
              </h3>
              <p className="mt-3 type-body-sm text-muted">
                Support early identification of behavioral health needs through
                evidence-based screenings and ongoing measurement.
              </p>
              <div className="mt-5 flex justify-center">
                <PhoneFrame
                  src="/images/deck-patient-app.png"
                  alt="LoveJoy Assessment Center"
                  className="w-40"
                />
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#1b1464_0%,#042268_55%,#0a3785_100%)] p-5 text-white transition hover:-translate-y-0.5 md:col-span-2">
              <Image
                src="/images/osiris-planet.png"
                alt=""
                width={160}
                height={106}
                className="h-12 w-auto"
              />
              <p className="mt-4 type-eyebrow text-gold">Osiris</p>
              <h3 className="mt-2 font-display text-xl">
                Intelligent, empathetic assistance.
              </h3>
              <p className="mt-3 type-body-sm text-white/75">
                Provide intelligent, empathetic assistance that helps students
                explore resources, understand their wellbeing and identify
                appropriate next steps.
              </p>
              <Link
                href="/osiris"
                className="mt-4 inline-flex text-sm font-semibold text-gold"
              >
                Discover Osiris →
              </Link>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#fff9e8_0%,#eaf2ff_100%)] p-5 transition hover:-translate-y-0.5 md:col-span-2">
              <Image
                src="/images/porch-icon.png"
                alt=""
                width={64}
                height={64}
                className="h-12 w-12"
              />
              <p className="mt-4 type-eyebrow text-navy">The Porch</p>
              <h3 className="mt-2 font-display text-xl text-navy-deep">
                Community for campus life.
              </h3>
              <p className="mt-3 type-body-sm text-muted">
                Create opportunities for meaningful connection, shared
                experiences and community engagement.
              </p>
              <Link
                href="/the-porch"
                className="mt-4 inline-flex text-sm font-semibold text-navy"
              >
                Explore The Porch →
              </Link>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-[0_10px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04] transition hover:-translate-y-0.5 md:col-span-2">
              <p className="type-eyebrow text-navy">Care Navigation</p>
              <h3 className="mt-2 font-display text-xl text-navy-deep">
                Referrals, outreach, and follow-up.
              </h3>
              <p className="mt-3 type-body-sm text-muted">
                Help care teams coordinate referrals, outreach, follow-up and
                access to appropriate resources.
              </p>
              <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-black/[0.04]">
                <Image
                  src="/images/deck-navigator.png"
                  alt="LoveJoy navigator workspace with demonstration data"
                  width={900}
                  height={560}
                  className="h-36 w-full object-cover object-top"
                />
              </div>
            </article>

            <article className="overflow-hidden rounded-[1.75rem] bg-navy-deep p-5 text-white transition hover:-translate-y-0.5 md:col-span-6">
              <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div>
                  <p className="type-eyebrow text-gold">Insights & Reporting</p>
                  <h3 className="mt-2 font-display text-2xl">
                    Visibility for authorized organizational teams.
                  </h3>
                  <p className="mt-3 type-body-sm text-white/75">
                    Give authorized organizational teams visibility into
                    engagement, utilization and behavioral health trends.
                  </p>
                  <Link
                    href="/for-organizations/insights"
                    className="mt-4 inline-flex text-sm font-semibold text-gold"
                  >
                    See Insights & Reporting →
                  </Link>
                </div>
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src="/images/universities/org-overview-uh.png"
                    alt="LoveJoy organization reporting with demonstration data"
                    width={1200}
                    height={760}
                    className="h-52 w-full object-cover object-top md:h-60"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Care that stays connected</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Support students before, during and between moments of care.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Student mental health needs extend beyond scheduled appointments.
            LoveJoy connects multiple touchpoints into a more continuous care
            experience.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-5">
            {journey.map((item, index) => (
              <li key={item.step} className="relative">
                {index < journey.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-[calc(50%+1.5rem)] top-8 hidden h-px w-[calc(100%-1rem)] bg-navy/15 md:block"
                  />
                ) : null}
                <div className="relative overflow-hidden rounded-[1.5rem] bg-navy-soft">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={480}
                    height={320}
                    className="h-36 w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-navy">
                  {item.step}
                </p>
                <h3 className="mt-1 font-display text-lg text-navy-deep">
                  {item.title}
                </h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built to work with your campus</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Strengthen the care ecosystem you already have.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            LoveJoy is designed to complement existing campus mental health
            resources, helping institutions connect students to appropriate
            support while extending the capabilities of their care teams.
          </p>
          <div className="mt-12 space-y-12">
            {campusRoles.map((role, index) => (
              <article
                key={role.title}
                className={`grid items-center gap-8 md:grid-cols-2 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="overflow-hidden rounded-[1.75rem]">
                  <Image
                    src={role.image}
                    alt={role.alt}
                    width={1200}
                    height={800}
                    className="h-64 w-full object-cover md:h-80"
                  />
                </div>
                <div>
                  <h3 className="type-heading text-navy-deep">{role.title}</h3>
                  <p className="mt-3 type-body text-muted">{role.body}</p>
                  {role.title === "Athletic departments" ? (
                    <Link
                      href="/for-organizations/student-athletes"
                      className="mt-4 inline-flex text-sm font-semibold text-navy"
                    >
                      Student-athlete mental health →
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-atmosphere px-3 py-16 text-white md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl type-section">
            Designed to make a meaningful impact on campus.
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {impact.map(({ title, Icon }, index) => (
              <li
                key={title}
                className={`flex flex-col gap-4 ${
                  index > 0 ? "lg:border-l lg:border-white/15 lg:pl-8" : ""
                }`}
              >
                <Icon className="h-8 w-8 text-gold" aria-hidden strokeWidth={1.6} />
                <p className="font-display text-xl">{title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/universities/students-walking.jpg"
              alt="Students walking together on a university campus"
              width={1200}
              height={800}
              className="h-80 w-full object-cover"
            />
          </div>
          <div>
            <p className="type-eyebrow text-navy">Partner with LoveJoy</p>
            <h2 className="mt-3 type-section text-navy-deep">
              Your campus is unique. Your mental health solution should be too.
            </h2>
            <p className="mt-4 type-body text-muted">
              Work with LoveJoy to explore a behavioral health solution aligned
              with your institution&apos;s existing resources, student population
              and program objectives.
            </p>
            <ul className="mt-6 space-y-3">
              {partnerships.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden />
                  <span className="type-body text-navy-deep">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 type-body-sm text-muted">
              Not every service is available in every state, and not every
              integration is currently supported.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-24">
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
              <article
                key={item.title}
                className="border-t border-navy/15 pt-5"
              >
                <h3 className="type-card text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="type-section text-navy-deep">
            Questions campuses ask
          </h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
            {universityFaqs.map((item) => (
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

      <section className="relative overflow-hidden bg-navy-atmosphere text-white">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[22rem] md:min-h-[28rem]">
            <Image
              src="/images/universities/students-laughing.jpg"
              alt="Diverse college students laughing together on campus"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[center_30%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#042268_100%)] md:bg-[linear-gradient(90deg,transparent_62%,rgba(4,34,104,0.55)_82%,#042268_100%)]"
            />
          </div>
          <div className="relative px-3 py-16 md:px-10 md:py-20 lg:pr-[max(2.5rem,calc((100vw-80rem)/2+1rem))]">
            <p className="type-eyebrow text-gold">Let&apos;s partner</p>
            <h2 className="mt-3 type-section">
              Support your students&apos; mental health at scale.
            </h2>
            <p className="mt-4 max-w-lg type-body text-white/80">
              Explore how LoveJoy can align with your campus goals, expand access
              to behavioral healthcare and help build a healthier, more connected
              student community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Request a Demo
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Contact Our Team
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OrganizationRelatedNav
        links={[
          {
            href: "/for-organizations/student-athletes",
            label: "Student-Athlete Mental Health",
          },
          { href: "/the-porch", label: "The Porch" },
          { href: "/for-organizations/platform", label: "Platform" },
        ]}
      />
    </>
  );
}
