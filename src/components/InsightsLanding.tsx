import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  ClipboardList,
  Eye,
  LineChart,
  Network,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InsightsLaptop } from "@/components/InsightsLaptop";
import { InsightsShowcase } from "@/components/InsightsShowcase";
import { OrganizationRelatedNav } from "@/components/OrganizationInterior";

const valueProps = [
  {
    title: "Program Visibility",
    body: "Understand how your programs are reaching and engaging people.",
    Icon: BarChart3,
  },
  {
    title: "Care Coordination",
    body: "Monitor referrals, follow-up and care navigation activity.",
    Icon: Users,
  },
  {
    title: "Measurement-Based Care",
    body: "Understand assessment activity and available clinical outcome trends.",
    Icon: ClipboardList,
  },
  {
    title: "Actionable Insights",
    body: "Identify opportunities to strengthen engagement and care delivery.",
    Icon: Eye,
  },
] as const;

const capabilities = [
  {
    title: "Participation",
    body: "Understand program enrollment and participation.",
    Icon: Users,
  },
  {
    title: "Utilization",
    body: "Monitor appointments, attendance and service activity.",
    Icon: BarChart3,
  },
  {
    title: "Referrals",
    body: "Understand referral activity, status and follow-up.",
    Icon: Network,
  },
  {
    title: "Assessments",
    body: "Review available PHQ-9, GAD-7 and other behavioral health assessment information.",
    Icon: ClipboardList,
  },
  {
    title: "Outcomes",
    body: "Explore available clinical outcome measures and engagement trends.",
    Icon: LineChart,
  },
] as const;

const teamCards = [
  {
    title: "Clinical Teams",
    body: "Review patient progress, assessment history and relevant care activity within authorized clinical workflows.",
    image: "/images/insights/insights-clinical-team.jpg",
    alt: "Clinician in a modern clinic office",
    href: "/for-providers/platform",
  },
  {
    title: "Program Leaders",
    body: "Understand participation, utilization, engagement and program activity.",
    image: "/images/insights/insights-program-leader.jpg",
    alt: "Program leader in a healthcare administration office",
    href: "/for-organizations",
  },
  {
    title: "Organizational Leadership",
    body: "Explore appropriately scoped program-level information to support planning and evaluation.",
    image: "/images/insights/insights-org-leader.jpg",
    alt: "Organizational healthcare leader in a modern office",
    href: "/about/contact",
  },
] as const;

export function InsightsLanding() {
  return (
    <>
      <style>{`
        @keyframes insights-path {
          to { stroke-dashoffset: -56; }
        }
        .insights-path {
          stroke-dasharray: 7 11;
          animation: insights-path 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .insights-path { animation: none; }
        }
      `}</style>

      <section className="relative -mt-[5.5rem] overflow-hidden bg-navy-atmosphere text-white md:-mt-24">
        <div
          aria-hidden
          className="bg-starfield pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-16 pt-[6.5rem] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-6 md:px-4 md:pb-20 md:pt-32">
          <div>
            <Breadcrumbs variant="onNavy" embedded className="mb-6" />
            <p className="animate-fade-up type-eyebrow text-gold">
              Insights & Reporting
            </p>
            <h1 className="animate-fade-up delay-100 mt-3 type-hero text-white">
              Turn care activity into meaningful{" "}
              <span className="text-gold">insights.</span>
            </h1>
            <p className="animate-fade-up delay-200 mt-5 max-w-lg type-body text-white/80">
              Understand engagement, utilization and outcomes across your
              behavioral health programs through connected reporting and
              analytics.
            </p>
            <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                See It in Action
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/for-organizations/platform"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Explore the Platform
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:min-h-[42rem] lg:max-w-none">
            <div className="relative h-[22rem] overflow-hidden rounded-[2rem] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:left-0 lg:right-0 lg:h-auto lg:-right-[max(1rem,calc((100vw-80rem)/2+1rem))] lg:rounded-none">
              <Image
                src="/images/insights/insights-hero-leader.jpg"
                alt="Healthcare leader looking thoughtfully in a modern office"
                fill
                priority
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover object-[50%_12%] lg:object-[48%_6%]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.42)_18%,transparent_58%)] lg:bg-[linear-gradient(90deg,#042268_0%,rgba(4,34,104,0.58)_14%,rgba(4,34,104,0.16)_38%,transparent_62%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#042268] to-transparent lg:h-40"
              />
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                viewBox="0 0 640 640"
                fill="none"
              >
                <path
                  className="insights-path"
                  d="M8 560 C 120 500, 210 430, 340 470 S 500 590, 632 400"
                  stroke="#ffe612"
                  strokeWidth="3.5"
                  strokeOpacity="0.95"
                />
              </svg>
            </div>
            <div className="relative z-10 -mt-16 px-3 lg:absolute lg:bottom-4 lg:right-1 lg:mt-0 lg:w-[80%] lg:max-w-[30rem] lg:px-0">
              <InsightsLaptop
                src="/images/insights/insights-org-overview.png"
                alt="LoveJoy organization overview with Houston Clinic demonstration data"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-10 md:px-4 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-4">
          {valueProps.map((item, index) => (
            <div
              key={item.title}
              className={index > 0 ? "xl:border-l xl:border-navy/10 xl:pl-6" : ""}
            >
              <item.Icon
                className="h-8 w-8 text-navy"
                aria-hidden
                strokeWidth={1.7}
              />
              <h2 className="mt-3 font-display text-xl text-navy-deep">
                {item.title}
              </h2>
              <p className="mt-2 type-body-sm text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#f4f7fc_0%,#ffffff_100%)] px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">The LoveJoy advantage</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Meaningful insights.
            <br />
            More informed decisions.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            A connected reporting experience that helps your organization
            understand program activity, support care teams and identify
            opportunities to improve the care experience.
          </p>
          <div className="mt-10">
            <InsightsShowcase />
          </div>
          <p className="mt-6 type-body-sm text-muted">
            Screens use sanitized demonstration data for a fictional Houston
            Clinic workspace. Figures are not LoveJoy performance metrics.
            Organization reports are scoped aggregates and do not include
            clinical notes or individual assessment answers.
          </p>
        </div>
      </section>

      <section className="bg-navy-deep px-3 py-16 text-white md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-gold">Understand what matters</p>
          <h2 className="mt-3 max-w-3xl type-section">
            A clearer picture of behavioral healthcare.
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-5">
            {capabilities.map((item, index) => (
              <li
                key={item.title}
                className={
                  index > 0 ? "xl:border-l xl:border-white/15 xl:pl-6" : ""
                }
              >
                <item.Icon className="h-7 w-7 text-gold" aria-hidden />
                <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Built for your organization</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            The right insights for the right people.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Support clinical, operational and organizational decision-making with
            appropriately scoped reporting.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {teamCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group overflow-hidden rounded-[1.5rem] bg-navy-deep shadow-[0_16px_36px_rgba(2,24,72,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover object-[center_22%] transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative min-h-[10.5rem] p-6 pr-16 text-white">
                  <h3 className="font-display text-2xl">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {card.body}
                  </p>
                  <span className="absolute bottom-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold text-gold transition group-hover:bg-gold group-hover:text-navy-deep">
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 max-w-3xl type-body-sm text-muted">
            Clinical information stays in authorized clinical workflows.
            Organization reporting is scoped to authorized users and does not
            give every organizational user access to individual patient records.{" "}
            <Link
              href="/security-compliance"
              className="font-medium text-navy underline-offset-2 hover:underline"
            >
              Security and compliance
            </Link>
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Image
          src="/images/insights/insights-closing-city.jpg"
          alt="City skyline at sunset with warm light"
          fill
          sizes="100vw"
          className="object-cover object-[center_45%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,24,72,0.82)_0%,rgba(4,34,104,0.52)_50%,rgba(4,34,104,0.28)_100%)]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:px-4 md:py-24">
          <div>
            <p className="type-eyebrow text-gold">Turn insights into action</p>
            <h2 className="mt-3 max-w-xl type-section">
              Make more informed decisions for{" "}
              <span className="text-gold">better care.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-lg type-body text-white/85">
              Discover how LoveJoy&apos;s connected reporting capabilities can
              help your organization understand behavioral health programs and
              strengthen care coordination.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                See It in Action
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/about/contact"
                className="type-button inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Schedule a Demo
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
          { href: "/for-providers/platform", label: "Clinical Workspace" },
          { href: "/for-organizations", label: "For Organizations" },
          { href: "/about/contact", label: "Contact" },
        ]}
      />
    </>
  );
}
