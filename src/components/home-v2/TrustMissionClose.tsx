import Image from "next/image";
import Link from "next/link";
import { trustColumns } from "@/components/home-v2/data";
import { V2Section } from "@/components/home-v2/ui";
import { siteConfig } from "@/lib/site";

export function TrustBand() {
  return (
    <V2Section tone="mist">
      <h2 className="type-section text-navy-deep">
        Handled with the care healthcare requires.
      </h2>
      <ul className="mt-10 grid gap-8 min-[860px]:grid-cols-4">
        {trustColumns.map((column) => (
          <li key={column.title}>
            <h3 className="type-card text-navy-deep">{column.title}</h3>
            <p className="mt-2 text-sm text-navy">{column.body}</p>
          </li>
        ))}
      </ul>
      <Link
        href="/security-compliance"
        className="type-button mt-8 inline-flex rounded-full border border-navy px-6 py-3 text-navy"
      >
        Visit the Trust Center
      </Link>
    </V2Section>
  );
}

export function MissionClose() {
  return (
    <>
      <V2Section>
        <div className="grid items-center gap-10 min-[860px]:grid-cols-2">
          <div>
            <h2 className="type-section text-navy-deep">
              A world where no one has to navigate mental healthcare alone.
            </h2>
            <p className="type-body mt-5 text-navy">
              We believe everyone deserves mental healthcare that understands them
              as a person, not just a patient. Finding support should be easier,
              and staying connected should feel natural. That&apos;s why we&apos;re
              building LoveJoy.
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
            Let&apos;s make mental healthcare work better. Together.
          </h2>
          <p className="type-body mt-4 max-w-2xl text-white/80">
            Looking for support, delivering care or serving a community, there is
            a place for you.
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
