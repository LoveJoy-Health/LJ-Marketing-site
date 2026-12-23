import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SolutionLanding } from "@/components/SolutionLanding";
import { getSolutionPage, solutionPages } from "@/lib/solutionPages";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

type SolutionRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutionPages
    .filter(
      (page) =>
        page.slug !== "universities" &&
        page.slug !== "rural-health" &&
        page.slug !== "community-health" &&
        page.slug !== "government" &&
        page.slug !== "health-systems" &&
        page.slug !== "health-plans" &&
        page.slug !== "employers" &&
        page.slug !== "student-athletes",
    )
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: SolutionRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) return {};

  return buildPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: `/for-organizations/${page.slug}`,
  });
}

export default async function SolutionRoute({ params }: SolutionRouteProps) {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) notFound();

  const path = `/for-organizations/${page.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: page.title },
            ],
            path,
          ),
          faqPageJsonLd([...page.faqs]),
        ]}
      />
      <SolutionLanding page={page} />
    </>
  );
}
