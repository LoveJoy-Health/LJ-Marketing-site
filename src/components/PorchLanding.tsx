import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { PorchPhone } from "@/components/PorchPhone";
import {
  porchBelonging,
  porchCapabilities,
  porchCircles,
  porchDownloadHref,
  porchExploreHref,
  porchJoinHref,
} from "@/lib/porchPage";
import { siteConfig } from "@/lib/site";

export function PorchLanding() {
  return (
    <>
      <style>{`
        @keyframes porch-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes porch-reveal {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .porch-float { animation: porch-float 7s ease-in-out infinite; }
        .porch-float-slow { animation: porch-float 9s ease-in-out infinite; }
        .porch-reveal { animation: porch-reveal 0.8s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .porch-float, .porch-float-slow, .porch-reveal { animation: none; }
        }
      `}</style>

      <section className="relative overflow-hidden bg-[#FFF6E8]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#DCE9F8]/80"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[#E9B99B]/35"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/3 top-0 h-40 w-[36rem] rounded-full bg-gold/20 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-3 pb-12 pt-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6 md:px-4 md:pb-16 md:pt-12">
          <div className="porch-reveal">
            <div className="flex items-center gap-3">
              <Image
                src="/images/porch/porch-icon.png"
                alt=""
                width={56}
                height={56}
                className="h-12 w-12 rounded-2xl"
              />
              <p className="type-eyebrow text-navy">
                The Porch · By LoveJoy Health
              </p>
            </div>
            <h1 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,1.4rem+4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-navy-deep">
              Find your people.
              <span className="relative mt-1 block">
                Feel more connected.
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-2 w-[min(100%,18rem)] rounded-full bg-gold/80"
                />
              </span>
            </h1>
            <p className="mt-5 max-w-lg type-body text-navy/80">
              A welcoming community to share experiences, find encouragement and
              navigate life&apos;s ups and downs together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={porchJoinHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
              >
                Join The Porch
                <span aria-hidden>→</span>
              </Link>
              <a
                href={porchExploreHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy px-6 py-3 type-button text-navy transition hover:bg-navy hover:text-white"
              >
                Explore Communities
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto min-h-[28rem] w-full max-w-[40rem] md:min-h-[36rem]">
            <div className="absolute inset-x-4 top-6 overflow-hidden rounded-[2.4rem] md:inset-x-8">
              <Image
                src="/images/porch/hero-gathering.jpg"
                alt="Friends laughing together on a sunlit front porch"
                width={1200}
                height={675}
                priority
                className="h-[22rem] w-full object-cover object-[center_30%] md:h-[30rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FFF6E8] via-transparent to-transparent" />
            </div>
            <div className="porch-float absolute right-0 top-10 w-[46%] max-w-[14.5rem] md:right-2 md:top-8">
              <PorchPhone screen="discover" priority />
            </div>
            <div className="porch-float-slow absolute left-0 top-[42%] hidden w-[13.5rem] rounded-2xl bg-white/95 p-3 shadow-[0_16px_40px_rgba(4,34,104,0.12)] ring-1 ring-navy/5 md:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/45">
                Demonstration
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-deep">
                Anxiety & Overthinking
              </p>
              <p className="mt-1 text-xs leading-snug text-navy/70">
                A quiet place to share when thoughts will not settle.
              </p>
            </div>
            <div className="porch-float absolute bottom-6 left-6 hidden w-[14.5rem] rounded-2xl bg-white/95 p-3 shadow-[0_16px_40px_rgba(4,34,104,0.12)] ring-1 ring-navy/5 md:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/45">
                Demonstration
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-deep">
                Wins This Week — The Porch
              </p>
              <p className="mt-1 text-xs leading-snug text-navy/70">
                Small wins, good news, and things worth celebrating.
              </p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto flex max-w-4xl items-center gap-4 px-3 pb-10 md:px-4">
          <span className="hidden h-px flex-1 bg-navy/15 sm:block" />
          <p className="text-center font-display text-lg text-navy-deep md:text-xl">
            Real experiences. Shared stories. Meaningful connections.
          </p>
          <span className="hidden h-px flex-1 bg-navy/15 sm:block" />
        </div>
      </section>

      <section id="circles" className="scroll-mt-28 bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">There&apos;s a place for you here</p>
          <h2 className="mt-3 max-w-2xl type-section text-navy-deep">
            Different journeys. Shared experiences.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Discover communities centered around shared interests, experiences
            and everyday wellbeing.
          </p>
          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-5">
            {porchCircles.map((circle) => (
              <article
                key={circle.name}
                className="group min-w-[16.5rem] snap-start overflow-hidden rounded-[1.5rem] bg-[#FFF6E8] shadow-[0_12px_30px_rgba(4,34,104,0.06)] ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(4,34,104,0.12)] md:min-w-0"
                style={{ backgroundColor: circle.tint }}
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={circle.image}
                    alt={circle.alt}
                    fill
                    sizes="(max-width: 768px) 70vw, 20vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base text-navy-deep">
                    {circle.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {circle.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            Circles shown are the communities currently available on The Porch.
            Join from the LoveJoy patient app.
          </p>
        </div>
      </section>

      <section className="relative scroll-mt-28 overflow-hidden bg-[#FFF6E8] px-3 py-16 md:px-4 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#DCE9F8]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#E9B99B]/40"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="type-eyebrow text-navy">Connection, wherever you are</p>
            <h2 className="mt-3 type-section text-navy-deep">
              A little encouragement can go a long way.
            </h2>
            <p className="mt-4 max-w-lg type-body text-muted">
              Share what&apos;s on your mind, discover new perspectives and
              connect with people navigating their own journeys.
            </p>
            <ul className="mt-8 space-y-3">
              {porchCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-navy-deep">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy-deep">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="type-body-sm">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Phone screens show the Porch experience with fictional
              demonstration posts. They are not member stories.
            </p>
          </div>
          <div className="relative mx-auto flex min-h-[32rem] w-full max-w-[38rem] items-end justify-center">
            <div className="porch-float-slow absolute left-0 top-10 hidden w-[38%] -rotate-6 md:block">
              <PorchPhone screen="feed" />
            </div>
            <div className="relative z-10 w-[58%] max-w-[16rem] md:w-[42%]">
              <PorchPhone screen="discover" />
            </div>
            <div className="porch-float absolute right-0 top-16 hidden w-[38%] rotate-6 md:block">
              <PorchPhone screen="compose" />
            </div>
            <div className="mt-8 grid w-full gap-4 md:hidden">
              <PorchPhone screen="feed" />
              <PorchPhone screen="compose" />
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-28 bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Come as you are</p>
          <h2 className="mt-3 max-w-3xl type-section text-navy-deep">
            Life isn&apos;t one-size-fits-all. Neither is community.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Everyone brings a different story. The Porch creates opportunities
            to share experiences, listen to others and find connection at your
            own pace.
          </p>
          <div className="mt-10 grid gap-3 md:grid-cols-4 md:grid-rows-2">
            {porchBelonging.map((photo) => (
              <div
                key={photo.src}
                className={`relative min-h-[14rem] overflow-hidden rounded-[1.6rem] ${photo.className}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm text-muted">
            The Porch is available in the LoveJoy patient app. Patient accounts
            are for adults 18 and older. Some circles may also be limited to a
            specific organization.
          </p>
        </div>
      </section>

      <section className="scroll-mt-28 bg-[#DCE9F8]/50 px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">The LoveJoy experience</p>
          <h2 className="mt-3 max-w-2xl type-section text-navy-deep">
            Community is one part of your wellbeing journey.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            The Porch is part of LoveJoy&apos;s broader behavioral health
            experience, bringing community connection alongside everyday
            wellbeing tools and pathways to professional care.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <article className="rounded-[1.6rem] bg-white p-6 shadow-sm ring-1 ring-navy/5">
              <Image
                src="/images/porch/porch-icon.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-2xl"
              />
              <h3 className="mt-4 type-card text-navy-deep">The Porch</h3>
              <p className="mt-2 type-body-sm text-muted">
                Share experiences and find community.
              </p>
            </article>
            <article className="rounded-[1.6rem] bg-white p-6 shadow-sm ring-1 ring-navy/5">
              <Image
                src="/images/osiris/osiris-glass-orb.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <h3 className="mt-4 type-card text-navy-deep">Osiris</h3>
              <p className="mt-2 type-body-sm text-muted">
                Explore everyday wellbeing through AI-assisted reflection and
                guidance.
              </p>
              <Link
                href="/osiris"
                className="mt-4 inline-flex text-sm font-semibold text-navy underline-offset-2 hover:underline"
              >
                Explore Osiris →
              </Link>
            </article>
            <article className="rounded-[1.6rem] bg-white p-6 shadow-sm ring-1 ring-navy/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF6E8] font-display text-navy">
                Care
              </div>
              <h3 className="mt-4 type-card text-navy-deep">Professional Care</h3>
              <p className="mt-2 type-body-sm text-muted">
                Connect with available behavioral health professionals when
                additional support is needed.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-navy">
                <Link href="/for-individuals" className="underline-offset-2 hover:underline">
                  For Individuals →
                </Link>
                <a
                  href={siteConfig.findProviderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  Find a Provider →
                </a>
              </div>
            </article>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-muted">
            Community posts stay in The Porch. They are not automatically shared
            with clinicians or used by Osiris.
          </p>
        </div>
      </section>

      <section className="scroll-mt-28 bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-navy">Connection with care</p>
          <h2 className="mt-3 max-w-2xl type-section text-navy-deep">
            Everyone deserves to feel respected.
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            Meaningful communities are built around respect, thoughtful
            participation and clear expectations.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.6rem] bg-[#FFF6E8] p-6">
              <h3 className="type-card text-navy-deep">How participation works</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy/80">
                <li>Join a circle to read and share posts.</li>
                <li>
                  Choose a community display name. Other members see that name
                  in the circle.
                </li>
                <li>Report a post if something feels inappropriate.</li>
                <li>
                  LoveJoy may hide, remove, or restrict content and access when
                  needed to enforce community rules.
                </li>
              </ul>
            </div>
            <div className="rounded-[1.6rem] bg-[#F7FAFF] p-6">
              <h3 className="type-card text-navy-deep">What The Porch is not</h3>
              <p className="mt-4 text-sm leading-relaxed text-navy/80">
                The Porch is not therapy, professional medical advice, or an
                emergency response service. If you are in crisis, use emergency
                services or a crisis line.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-navy">
                <Link href="/terms" className="underline-offset-2 hover:underline">
                  Community guidelines
                </Link>
                <Link
                  href="/privacy-policy"
                  className="underline-offset-2 hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/resources/crisis"
                  className="underline-offset-2 hover:underline"
                >
                  Crisis resources
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-1 pb-2 md:px-1.5">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.75rem]">
          <Image
            src="/images/porch/closing-porch.jpg"
            alt="A quiet front porch in golden-hour light"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021848]/88 via-[#042268]/70 to-[#042268]/35" />
          <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
            <p className="type-eyebrow text-gold">Your community is waiting</p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2.2rem,1.3rem+3vw,3.8rem)] font-medium leading-[1.05] text-white">
              There&apos;s a place{" "}
              <span className="text-gold">for you here.</span>
            </h2>
            <p className="mt-4 max-w-lg type-body text-white/85">
              Discover shared experiences, new perspectives and meaningful
              moments of connection.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={porchJoinHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 type-button text-navy-deep transition hover:brightness-95"
              >
                Join The Porch
                <span aria-hidden>→</span>
              </Link>
              <Link
                href={porchDownloadHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 type-button text-white transition hover:bg-white/10"
              >
                Download the LoveJoy App
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
