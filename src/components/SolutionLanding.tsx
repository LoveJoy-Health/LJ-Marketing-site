import {
  OrganizationInteriorCtaBand,
  OrganizationInteriorHero,
  OrganizationRelatedNav,
} from "@/components/OrganizationInterior";
import type { SolutionPage } from "@/lib/solutionPages";

export function SolutionLanding({ page }: { page: SolutionPage }) {
  return (
    <>
      <OrganizationInteriorHero
        eyebrow={page.eyebrow}
        title={page.heroTitle}
        description={page.heroDescription}
      />

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl type-section text-navy-deep">
            {page.challengeTitle}
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">
            {page.challengeIntro}
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.challenges.map((item) => (
              <div key={item.title} className="border-t border-navy/15 pt-5">
                <h3 className="type-card text-navy-deep">{item.title}</h3>
                <p className="mt-3 type-body-sm text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl type-section text-navy-deep">
            {page.helpTitle}
          </h2>
          <p className="mt-4 max-w-2xl type-body text-muted">{page.helpIntro}</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {page.help.map((item) => (
              <li
                key={item.title}
                className="rounded-[1.75rem] bg-atmosphere p-6 ring-1 ring-black/[0.04] md:p-8"
              >
                <h3 className="type-card text-navy-deep">{item.title}</h3>
                <p className="mt-2 type-body-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-atmosphere px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl type-section text-navy-deep">
            {page.howTitle}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {page.how.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] bg-white p-6 shadow-[0_10px_32px_rgba(2,24,72,0.08)] ring-1 ring-black/[0.04] md:p-8"
              >
                <h3 className="type-card text-navy-deep">{item.title}</h3>
                <p className="mt-3 type-body-sm text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-16 md:px-4 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl type-section text-navy-deep">
            Questions teams usually ask
          </h2>
          <dl className="mt-10 grid gap-6 md:grid-cols-3">
            {page.faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-[1.75rem] bg-atmosphere p-6 ring-1 ring-black/[0.04]"
              >
                <dt className="type-card text-navy-deep">{item.question}</dt>
                <dd className="mt-3 type-body-sm text-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <OrganizationRelatedNav links={page.related} />

      <OrganizationInteriorCtaBand
        title={page.ctaTitle}
        description={page.ctaDescription}
      />
    </>
  );
}
