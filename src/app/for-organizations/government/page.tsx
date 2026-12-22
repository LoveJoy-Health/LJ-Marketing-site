import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { GovernmentLanding } from "@/components/GovernmentLanding";
import { governmentFaqs, governmentSeo } from "@/lib/governmentPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: governmentSeo.title,
  description: governmentSeo.description,
  path: governmentSeo.path,
  images: [
    {
      url: "/images/government/hero-professional.jpg",
      alt: "Public health professional standing in an American civic neighborhood",
    },
  ],
});

export default function GovernmentPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Government & Public Health" },
            ],
            governmentSeo.path,
          ),
          faqPageJsonLd([...governmentFaqs]),
        ]}
      />
      <GovernmentLanding />
    </>
  );
}
