import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HealthSystemsLanding } from "@/components/HealthSystemsLanding";
import { healthSystemsFaqs, healthSystemsSeo } from "@/lib/healthSystemsPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: healthSystemsSeo.title,
  description: healthSystemsSeo.description,
  path: healthSystemsSeo.path,
  images: [
    {
      url: "/images/health-systems/hs-hero-clinicians.jpg",
      alt: "Physician and behavioral health clinician reviewing a tablet in an outpatient clinic",
    },
  ],
});

export default function HealthSystemsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Health Systems & Clinics" },
            ],
            healthSystemsSeo.path,
          ),
          faqPageJsonLd([...healthSystemsFaqs]),
        ]}
      />
      <HealthSystemsLanding />
    </>
  );
}
