import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { InsightsLanding } from "@/components/InsightsLanding";
import { insightsSeo } from "@/lib/insightsPage";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: insightsSeo.title,
  description: insightsSeo.description,
  path: insightsSeo.path,
  images: [
    {
      url: "/images/insights/insights-hero-leader.jpg",
      alt: "Healthcare leader looking thoughtfully in a modern office",
    },
  ],
});

export default function OrganizationInsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { href: "/", label: "Home" },
            { href: "/for-organizations", label: "Organizations" },
            { label: "Insights & Reporting" },
          ],
          insightsSeo.path,
        )}
      />
      <InsightsLanding />
    </>
  );
}
