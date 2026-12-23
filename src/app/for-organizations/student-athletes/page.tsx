import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { StudentAthletesLanding } from "@/components/StudentAthletesLanding";
import { studentAthletesFaqs, studentAthletesSeo } from "@/lib/studentAthletesPage";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: studentAthletesSeo.title,
  description: studentAthletesSeo.description,
  path: studentAthletesSeo.path,
  images: [
    {
      url: "/images/student-athletes/sa-hero-athlete.jpg",
      alt: "Collegiate track athlete looking toward stadium lights at dusk",
    },
  ],
});

export default function StudentAthletesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { href: "/", label: "Home" },
              { href: "/for-organizations", label: "Organizations" },
              { label: "Student-Athlete Mental Health" },
            ],
            studentAthletesSeo.path,
          ),
          faqPageJsonLd([...studentAthletesFaqs]),
        ]}
      />
      <StudentAthletesLanding />
    </>
  );
}
