import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { RuralHealthLanding } from "@/components/RuralHealthLanding";
import { ruralHealthFaqs, ruralHealthSeo } from "@/lib/ruralHealthPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: ruralHealthSeo.title,
  description: ruralHealthSeo.description,
  path: ruralHealthSeo.path,
  images: [
    {
      url: "/images/rural-health/hero-care.jpg",
      alt: "Rural clinician speaking with an older patient outside a community clinic",
    },
  ],
});

export default function RuralHealthPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Rural Health" },
            ],
            ruralHealthSeo.path,
          ),
          faqPageJsonLd([...ruralHealthFaqs]),
        ]}
      />
      <RuralHealthLanding />
    </>
  );
}
