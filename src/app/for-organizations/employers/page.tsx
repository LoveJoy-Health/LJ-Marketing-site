import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { EmployersLanding } from "@/components/EmployersLanding";
import { employersFaqs, employersSeo } from "@/lib/employersPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: employersSeo.title,
  description: employersSeo.description,
  path: employersSeo.path,
  images: [
    {
      url: "/images/employers/emp-hero-team.jpg",
      alt: "Coworkers collaborating in a contemporary workplace",
    },
  ],
});

export default function EmployersPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Employers" },
            ],
            employersSeo.path,
          ),
          faqPageJsonLd([...employersFaqs]),
        ]}
      />
      <EmployersLanding />
    </>
  );
}
