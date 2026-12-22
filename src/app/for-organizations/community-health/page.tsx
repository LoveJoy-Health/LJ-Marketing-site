import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { CommunityHealthLanding } from "@/components/CommunityHealthLanding";
import { communityHealthFaqs, communityHealthSeo } from "@/lib/communityHealthPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: communityHealthSeo.title,
  description: communityHealthSeo.description,
  path: communityHealthSeo.path,
  images: [
    {
      url: "/images/community-health/hero-family.jpg",
      alt: "Community health worker speaking with a mother and child outside a neighborhood clinic",
    },
  ],
});

export default function CommunityHealthPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Community Health & FQHCs" },
            ],
            communityHealthSeo.path,
          ),
          faqPageJsonLd([...communityHealthFaqs]),
        ]}
      />
      <CommunityHealthLanding />
    </>
  );
}
