import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { OsirisLanding } from "@/components/OsirisLanding";
import { osirisSeo } from "@/lib/osirisPage";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: osirisSeo.absoluteTitle,
  description: osirisSeo.description,
  path: osirisSeo.path,
  absoluteTitle: true,
  images: [
    {
      url: "/images/osiris/osiris-og.jpg",
      alt: "Osiris, behavioral health AI by LoveJoy Health",
    },
  ],
});

export default function OsirisPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { label: "Osiris" },
            ],
            osirisSeo.path,
          ),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Osiris",
            applicationCategory: "HealthApplication",
            operatingSystem: "iOS, Android, Web",
            description: osirisSeo.description,
            url: `${siteConfig.url}/osiris`,
            publisher: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
          },
        ]}
      />
      <OsirisLanding />
    </>
  );
}
