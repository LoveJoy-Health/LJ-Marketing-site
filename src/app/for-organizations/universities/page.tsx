import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { UniversityLanding } from "@/components/UniversityLanding";
import { universityFaqs, universitySeo } from "@/lib/universityPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: universitySeo.title,
  description: universitySeo.description,
  path: universitySeo.path,
  images: [
    {
      url: "/images/universities/hero-campus-student.jpg",
      alt: "College student smiling on campus with a backpack and book",
    },
  ],
});

export default function UniversitiesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Universities & Colleges" },
            ],
            universitySeo.path,
          ),
          faqPageJsonLd([...universityFaqs]),
        ]}
      />
      <UniversityLanding />
    </>
  );
}
