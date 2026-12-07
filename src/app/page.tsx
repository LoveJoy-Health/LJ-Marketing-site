import type { Metadata } from "next";
import { HomeHero } from "@/components/HomeHero";
import { MissionClose, TrustBand } from "@/components/home-v2/TrustMissionClose";
import { MonthInLife } from "@/components/home-v2/MonthInLife";
import { OrganizationSelector } from "@/components/home-v2/OrganizationSelector";
import { OsirisDemo } from "@/components/home-v2/OsirisDemo";
import { PatientJourney } from "@/components/home-v2/PatientJourney";
import { PlatformExplorer } from "@/components/home-v2/PlatformExplorer";
import { PorchBand } from "@/components/home-v2/PorchBand";
import { Portals } from "@/components/home-v2/Portals";
import { Screenings } from "@/components/home-v2/Screenings";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} — Mental Health Care that stays with you`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <div className="home-v2-body">
        <MonthInLife />
        <PlatformExplorer />
        <PatientJourney />
        <OrganizationSelector />
        <Screenings />
        <OsirisDemo />
        <PorchBand />
        <Portals />
        <TrustBand />
        <MissionClose />
      </div>
    </>
  );
}
