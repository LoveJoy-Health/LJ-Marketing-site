import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HealthPlansLanding } from "@/components/HealthPlansLanding";
import { healthPlansFaqs, healthPlansSeo } from "@/lib/healthPlansPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: healthPlansSeo.title,
  description: healthPlansSeo.description,
  path: healthPlansSeo.path,
  images: [
    {
      url: "/images/health-plans/hp-hero-member.jpg",
      alt: "Member using a smartphone in a comfortable home living room",
    },
  ],
});

export default function HealthPlansPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Health Plans" },
            ],
            healthPlansSeo.path,
          ),
          faqPageJsonLd([...healthPlansFaqs]),
        ]}
      />
      <HealthPlansLanding />
    </>
  );
}
