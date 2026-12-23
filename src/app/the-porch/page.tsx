import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PorchLanding } from "@/components/PorchLanding";
import { porchSeo } from "@/lib/porchPage";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: porchSeo.absoluteTitle,
  description: porchSeo.description,
  path: porchSeo.path,
  absoluteTitle: true,
  images: [
    {
      url: "/images/porch/porch-og.jpg",
      alt: "The Porch, a mental wellbeing community by LoveJoy Health",
    },
  ],
});

export default function ThePorchPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { label: "The Porch" },
            ],
            porchSeo.path,
          ),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "The Porch",
            description: porchSeo.description,
            url: `${siteConfig.url}/the-porch`,
            isPartOf: {
              "@type": "WebSite",
              name: siteConfig.name,
              url: siteConfig.url,
            },
          },
        ]}
      />
      <PorchLanding />
    </>
  );
}
