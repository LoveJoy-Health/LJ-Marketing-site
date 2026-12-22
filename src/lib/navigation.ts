import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  Building2,
  CircleHelp,
  ClipboardList,
  Download,
  GraduationCap,
  HeartHandshake,
  Landmark,
  LayoutGrid,
  LifeBuoy,
  Mail,
  MapPinned,
  Medal,
  MessageCircle,
  MonitorSmartphone,
  Network,
  Newspaper,
  Route,
  Search,
  Shield,
  Smartphone,
  Sparkles,
  Stethoscope,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

export type MegaMenuItem = {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export type MegaMenuGroup = {
  label?: string;
  items: readonly MegaMenuItem[];
};

export type MegaMenuFooter = {
  text: string;
  ctaLabel: string;
  ctaHref: string;
};

export type MegaMenuPromo = {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

export type MegaMenu = {
  id: string;
  label: string;
  /** Preferred panel width in pixels. Clamped to the viewport at runtime. */
  width: number;
  groups: readonly MegaMenuGroup[];
  footer?: MegaMenuFooter;
  promo?: MegaMenuPromo;
};

/**
 * Proposed items without an existing public page or distinct destination.
 * Kept here so they can be enabled later without redesigning the menu.
 */
export const deferredNavItems = [
  {
    menu: "Platform",
    label: "Assessments",
    reason: "No assessments page or section URL exists.",
  },
  {
    menu: "Platform",
    label: "Virtual Care",
    reason: "No virtual care page exists.",
  },
  {
    menu: "Company",
    label: "Partnerships",
    reason: "No partnerships page exists.",
  },
  {
    menu: "Resources",
    label: "Help Center",
    reason: "No help center page exists.",
  },
] as const;

export const megaMenus: readonly MegaMenu[] = [
  {
    id: "platform",
    label: "Platform",
    width: 760,
    groups: [
      {
        label: "Connected care",
        items: [
          {
            id: "platform-overview",
            label: "Platform Overview",
            description: "One connected behavioral health ecosystem",
            href: "/for-organizations/platform",
            icon: LayoutGrid,
          },
          {
            id: "patient-experience",
            label: "Patient Experience",
            description: "Empower individuals throughout their care journey",
            href: "/for-individuals",
            icon: UserRound,
          },
          {
            id: "clinical-workspace",
            label: "Clinical Workspace",
            description: "Deliver and manage behavioral healthcare",
            href: "/for-providers/platform",
            icon: Stethoscope,
          },
          {
            id: "care-navigation",
            label: "Care Navigation",
            description: "Coordinate care and close referral gaps",
            href: "/for-organizations/navigation",
            icon: Route,
          },
          {
            id: "insights",
            label: "Insights & Reporting",
            description: "Measure performance and outcomes",
            href: "/for-organizations/insights",
            icon: BarChart3,
          },
        ],
      },
      {
        label: "Intelligence & engagement",
        items: [
          {
            id: "osiris",
            label: "Osiris",
            description: "Intelligent behavioral health assistance",
            href: "/osiris",
            icon: Sparkles,
          },
          {
            id: "porch",
            label: "The Porch",
            description: "Community and peer connection",
            href: "/the-porch",
            icon: Users,
          },
        ],
      },
    ],
    footer: {
      text: "One platform. More connected care.",
      ctaLabel: "Explore Platform",
      ctaHref: "/for-organizations/platform",
    },
  },
  {
    id: "solutions",
    label: "Solutions",
    width: 760,
    groups: [
      {
        label: "Who we serve",
        items: [
          {
            id: "health-systems",
            label: "Health Systems & Clinics",
            description: "Extend your behavioral health capabilities",
            href: "/for-organizations/health-systems",
            icon: Building2,
          },
          {
            id: "health-plans",
            label: "Health Plans",
            description: "Improve member engagement and coordinated care",
            href: "/for-organizations/health-plans",
            icon: Shield,
          },
          {
            id: "employers",
            label: "Employers",
            description: "Build a healthier, more resilient workforce",
            href: "/for-organizations/employers",
            icon: Briefcase,
          },
          {
            id: "universities",
            label: "Universities & Colleges",
            description: "Support student mental health and wellbeing",
            href: "/for-organizations/universities",
            icon: GraduationCap,
          },
          {
            id: "government",
            label: "Government & Public Health",
            description: "Modernize behavioral health delivery",
            href: "/for-organizations/government",
            icon: Landmark,
          },
          {
            id: "community-health",
            label: "Community Health & FQHCs",
            description: "Connect underserved communities to care",
            href: "/for-organizations/community-health",
            icon: HeartHandshake,
          },
        ],
      },
      {
        label: "Specialized programs",
        items: [
          {
            id: "rural-health",
            label: "Rural Health",
            description: "Expand access and reduce barriers to care",
            href: "/for-organizations/rural-health",
            icon: MapPinned,
          },
          {
            id: "student-athletes",
            label: "Student-Athlete Mental Health",
            description: "Support wellbeing beyond the game",
            href: "/for-organizations/student-athletes",
            icon: Medal,
          },
          {
            id: "cms-access",
            label: "CMS ACCESS",
            description: "Outcome-aligned behavioral healthcare",
            href: "/for-organizations/access",
            icon: ClipboardList,
          },
        ],
      },
    ],
    promo: {
      title: "Let's build healthier communities.",
      body: "Discover how LoveJoy can support your organization's behavioral health goals.",
      ctaLabel: "Partner with LoveJoy",
      ctaHref: "/about/contact",
    },
    footer: {
      text: "One platform. More connected care.",
      ctaLabel: "Explore Solutions",
      ctaHref: "/for-organizations",
    },
  },
  {
    id: "individuals",
    label: "Individuals",
    width: 380,
    groups: [
      {
        items: [
          {
            id: "for-individuals",
            label: "For Individuals",
            description: "Discover a better care experience",
            href: "/for-individuals",
            icon: HeartHandshake,
          },
          {
            id: "find-provider",
            label: "Find a Provider",
            description: "Connect with a healthcare professional",
            href: siteConfig.findProviderUrl,
            icon: Search,
          },
          {
            id: "talk-osiris",
            label: "Talk to Osiris",
            description: "Intelligent support for your wellbeing",
            href: "/osiris",
            icon: MessageCircle,
          },
          {
            id: "individuals-porch",
            label: "The Porch",
            description: "Find connection and community",
            href: "/the-porch",
            icon: Users,
          },
          {
            id: "patient-app",
            label: "Download Patient App",
            description: "Take LoveJoy with you",
            href: "/download/patient",
            icon: Smartphone,
          },
        ],
      },
    ],
  },
  {
    id: "providers",
    label: "Providers",
    width: 400,
    groups: [
      {
        items: [
          {
            id: "for-providers",
            label: "For Providers",
            description: "Deliver better connected care",
            href: "/for-providers",
            icon: Stethoscope,
          },
          {
            id: "for-navigators",
            label: "For Care Navigators",
            description: "Coordinate and manage patient care",
            href: "/for-navigators",
            icon: Network,
          },
          {
            id: "join-network",
            label: "Join Our Network",
            description: "Become a participating provider",
            href: siteConfig.providerJoinUrl,
            icon: UserPlus,
          },
          {
            id: "refer-patient",
            label: "Refer a Patient",
            description: "Connect individuals to care",
            href: siteConfig.referAPatientUrl,
            icon: ClipboardList,
          },
          {
            id: "provider-onboarding",
            label: "Provider Onboarding",
            description: "Get started with LoveJoy",
            href: "/for-providers/onboarding",
            icon: MonitorSmartphone,
          },
          {
            id: "provider-app",
            label: "Download Provider App",
            description: "Access your clinical workspace",
            href: "/download/provider",
            icon: Smartphone,
          },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    width: 380,
    groups: [
      {
        items: [
          {
            id: "about",
            label: "About Us",
            description: "Our mission and vision",
            href: "/about",
            icon: Building2,
          },
          {
            id: "leadership",
            label: "Leadership",
            description: "Meet the people behind LoveJoy",
            href: "/about/team",
            icon: Users,
          },
          {
            id: "trust",
            label: "Trust & Security",
            description: "Privacy, security and compliance",
            href: siteConfig.trustCenterUrl,
            icon: Shield,
          },
          {
            id: "contact",
            label: "Contact Us",
            description: "Connect with our team",
            href: "/about/contact",
            icon: Mail,
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    width: 380,
    groups: [
      {
        items: [
          {
            id: "blog",
            label: "Blog & Insights",
            description: "Perspectives on behavioral healthcare",
            href: "/blog",
            icon: Newspaper,
          },
          {
            id: "faqs",
            label: "FAQs",
            description: "Answers to common questions",
            href: "/faqs",
            icon: CircleHelp,
          },
          {
            id: "crisis",
            label: "Crisis Resources",
            description: "Find immediate support resources",
            href: "/resources/crisis",
            icon: LifeBuoy,
          },
          {
            id: "download-apps",
            label: "Download Our Apps",
            description: "LoveJoy for patients and providers",
            href: "/download",
            icon: Download,
          },
        ],
      },
    ],
  },
];

export function menuHrefs(menu: MegaMenu): string[] {
  const hrefs = menu.groups.flatMap((group) =>
    group.items.map((item) => item.href),
  );
  if (menu.footer) hrefs.push(menu.footer.ctaHref);
  if (menu.promo) hrefs.push(menu.promo.ctaHref);
  return hrefs;
}
