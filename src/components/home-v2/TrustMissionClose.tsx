import Image from "next/image";
import Link from "next/link";
import { trustColumns } from "@/components/home-v2/data";
import { V2Section } from "@/components/home-v2/ui";
import { siteConfig } from "@/lib/site";

const trustLogos: Record<
  (typeof trustColumns)[number]["id"],
  { src: string; width: number; height: number; className: string }
> = {
  cms: {
    src: "/images/cms-logo.svg",
    width: 353,
    height: 123,
    className: "h-9 w-auto shrink-0",
  },
  medicare: {
    src: "/images/medicare-logo.svg",
    width: 134,
    height: 28,
    className: "h-[22px] w-auto shrink-0",
  },
  medicaid: {
    src: "/images/texas-hhsc-logo.png",
    width: 57,
    height: 55,
    className: "h-10 w-auto shrink-0",
  },
  seedspot: {
    src: "/images/seed-spot-logo.png",
    width: 178,
    height: 30,
    className: "h-4 w-auto shrink-0",
  },
  hipaa: {
    src: "/images/hipaa-logo.png",
    width: 932,
    height: 1024,
    className: "h-12 w-auto shrink-0",
  },
};

export function TrustBand() {
  return (
    <section
      aria-label="Clinical credibility and trust"
      className="border-b border-navy/10 bg-white px-3 pt-12 pb-6 md:px-4 md:pt-11 md:pb-7"
    >
      <div className="site-container">
        <h2 className="text-center font-display text-[1.65rem] leading-tight text-navy-deep md:text-[1.85rem] xl:text-[2rem] xl:whitespace-nowrap">
          Built for healthcare. Designed around trust.
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 md:mt-6 md:gap-x-8 xl:grid-cols-5 xl:gap-0">
          {trustColumns.map((column) => {
            const logo = trustLogos[column.id];
            return (
              <li
                key={column.id}
                className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left xl:justify-center xl:px-3 xl:[&:not(:first-child)]:border-l xl:[&:not(:first-child)]:border-navy/15"
              >
                {/* Logo files are served unchanged so the marks keep their colors and proportions. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  className={logo.className}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight text-navy-deep">
                    {column.title}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-snug text-navy">
                    {column.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-center md:mt-5">
          <a
            href={siteConfig.trustCenterUrl}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy"
          >
            Visit our Trust Center
            <span aria-hidden>→</span>
          </a>
        </p>
      </div>
    </section>
  );
}

export function MissionClose() {
  return (
    <>
      <V2Section>
        <div className="grid items-center gap-10 min-[860px]:grid-cols-2">
          <div>
            <h2 className="type-section text-navy-deep">
              Making better mental healthcare possible for everyone.
            </h2>
            <p className="type-body mt-5 text-navy">
              We believe everyone deserves access to quality mental healthcare and
              the support to stay connected to it.
            </p>
            <p className="type-body mt-4 text-navy">
              By bringing clinical expertise, intelligent technology and human
              connection together, we&apos;re building a more accessible, personal
              and connected future for mental health.
            </p>
            <p className="type-body mt-4 text-navy">
              A world where no one has to navigate mental healthcare alone.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
            <Image
              src="/images/family.png"
              alt="A multi-generational family embracing and smiling together outdoors"
              fill
              sizes="(max-width: 860px) 90vw, 50vw"
              className="photo-bw object-cover object-center"
            />
          </div>
        </div>
      </V2Section>

      <section className="bg-navy-atmosphere rounded-t-[2.5rem] px-3 py-16 text-white md:px-4 md:py-20">
        <div className="site-container">
          <h2 className="type-section max-w-3xl">
            Let&apos;s move mental healthcare forward. Together.
          </h2>
          <p className="type-body mt-4 max-w-3xl text-white/80">
            Discover how LoveJoy can support your mental wellbeing, your practice
            or the people your organization serves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={siteConfig.findProviderUrl}
              className="type-button rounded-full bg-gold px-6 py-3 text-navy-deep"
            >
              Find care
            </a>
            <Link
              href="/for-providers"
              className="type-button rounded-full border border-white/40 px-6 py-3 text-white"
            >
              Join our network
            </Link>
            <Link
              href="/about/contact"
              className="type-button rounded-full border border-white/40 px-6 py-3 text-white"
            >
              Partner with us
            </Link>
          </div>
          <p className="mt-8 text-sm text-white/75">
            Crisis support: call or text 988 anytime.
          </p>
        </div>
      </section>
    </>
  );
}
