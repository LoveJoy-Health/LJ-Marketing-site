import { getPostBySlug } from "@/lib/blog";

export const siteConfig = {
  name: "LoveJoy Health",
  shortName: "LoveJoy",
  description:
    "LoveJoy Health is a digital front door for mental health—connecting people to providers, supportive communities, and tools for continuous care and better outcomes.",
  /** Canonical public site URL — used for metadataBase, sitemap, and JSON-LD. */
  url: "https://lovejoy.health",
  trustCenterUrl: "https://trust.lovejoy.health/",
  address: "24 Greenway Plz, Houston, TX 77046",
  contactEmail: "business@lovejoy.health",
  contactPhone: "(832) 225-2424",
  contactPhoneTel: "+18322252424",
  social: {
    facebook: "https://www.facebook.com/lovejoyhealthinc/",
    instagram: "https://www.instagram.com/lovejoy.health/",
    linkedin: "https://www.linkedin.com/company/lovejoy-health",
  },
  /** Patient portal — find providers, sign in, explore care */
  patientPortalUrl: "https://patients.lovejoy.health/",
  findProviderUrl: "https://patients.lovejoy.health/find",
  /** Public LoveJoy referral door (not a clinic-scoped /refer/{slug} link). */
  referAPatientUrl:
    process.env.NEXT_PUBLIC_REFER_A_PATIENT_URL?.replace(/\/$/, "") ||
    "https://patients.lovejoy.health/refer",
  /** Patient app store links from https://lovejoy.health/app-download/ */
  appStore: {
    ios: "https://apps.apple.com/us/app/lovejoy-patient/id6535655626",
    android:
      "https://play.google.com/store/apps/details?id=health.lovejoy.patient",
  },
  /** Provider portal — onboarding, sign in, practice tools */
  providerPortalUrl: "https://providers.lovejoy.health/",
  providerSignInUrl: "https://providers.lovejoy.health/login",
  providerJoinUrl: "https://providers.lovejoy.health/signup",
  /** Provider app store links from LJ-Provider-Web-Portal */
  providerAppStore: {
    ios: "https://apps.apple.com/us/app/lovejoy-providers-app/id6615077861",
    android:
      "https://play.google.com/store/apps/details?id=health.lovejoy.provider",
  },
  /** Organization portal — population health, programs, reporting */
  organizationPortalUrl: "https://organizations.lovejoy.health/",
  /** Navigator portal — caseload, follow-ups, care coordination */
  navigatorPortalUrl: "https://navigators.lovejoy.health/",
  navigatorSignInUrl: "https://navigators.lovejoy.health/login",
  /** Navigators are typically invited — join routes to contact for access */
  navigatorJoinUrl: "/about/contact",
} as const;

export const siteUrl = siteConfig.url;

export type NavLink = {
  href: string;
  label: string;
};

/** Dropdown nav item. Optional `href` is the overview/landing page for the parent label. */
export type NavDropdownItem = {
  label: string;
  href?: string;
  children: readonly NavLink[];
};

export type NavItem = NavLink | NavDropdownItem;

export const primaryNav: readonly NavItem[] = [
  {
    label: "Individuals",
    href: "/for-individuals",
    children: [
      { href: "/for-individuals", label: "For Individuals" },
      { href: "/osiris", label: "Osiris" },
      { href: "/the-porch", label: "The Porch" },
      { href: "/for-navigators", label: "I coordinate care" },
      { href: "/download/patient", label: "Download patient app" },
      { href: siteConfig.findProviderUrl, label: "Find a Provider" },
    ],
  },
  {
    label: "Providers",
    href: "/for-providers",
    children: [
      { href: "/for-providers", label: "For Providers" },
      { href: "/for-providers/requirements", label: "Requirements" },
      { href: "/for-providers/platform", label: "Platform" },
      { href: "/for-providers/participation", label: "Participation" },
      { href: "/for-providers/onboarding", label: "Onboarding" },
      { href: "/download/provider", label: "Download provider app" },
    ],
  },
  { href: "/for-navigators", label: "Care Navigators" },
  {
    label: "Organizations",
    href: "/for-organizations",
    children: [
      { href: "/for-organizations", label: "For Organizations" },
      { href: "/investors/pitch-deck", label: "How LoveJoy works" },
      { href: "/for-organizations/platform", label: "Platform" },
      { href: "/for-organizations/navigation", label: "Care Navigation" },
      { href: "/for-organizations/insights", label: "Insights & Reporting" },
      { href: "/for-organizations/implementation", label: "Implementation" },
      { href: "/for-organizations/access", label: "CMS ACCESS" },
      { href: siteConfig.referAPatientUrl, label: "Refer a patient" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { href: "/about", label: "About Us" },
      { href: "/about/contact", label: "Contact" },
    ],
  },
  {
    label: "Resources",
    // No dedicated landing page — chevron-only parent; children remain the entry points.
    children: [
      { href: "/resources/crisis", label: "Crisis Resources" },
      { href: "/faqs", label: "FAQs" },
      { href: "/blog", label: "Blog" },
      { href: "/download", label: "Download the apps" },
      { href: "/about/contact", label: "Contact" },
    ],
  },
] as const;

export const footerNav: readonly NavLink[] = [
  { href: "/for-individuals", label: "Individuals" },
  { href: "/for-providers", label: "Providers" },
  { href: "/for-navigators", label: "Care Navigators" },
  { href: "/for-organizations", label: "Organizations" },
  { href: "/about", label: "About" },
  { href: "/about/contact", label: "Contact" },
] as const;

export const resourcesNav: readonly NavLink[] = [
  { href: "/resources/crisis", label: "Crisis Resources" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/download", label: "Download the apps" },
  { href: siteConfig.referAPatientUrl, label: "Refer a patient" },
  { href: "/the-porch", label: "The Porch" },
  { href: "/osiris", label: "Osiris" },
  { href: "/about/contact", label: "Contact" },
] as const;

/** Interior provider marketing pages — footer “For providers” group. */
export const providerNav: readonly NavLink[] = [
  { href: "/for-providers", label: "For Providers" },
  { href: "/for-providers/requirements", label: "Requirements" },
  { href: "/for-providers/platform", label: "Platform" },
  { href: "/for-providers/participation", label: "Participation" },
  { href: "/for-providers/onboarding", label: "Onboarding" },
] as const;

/** Interior organization marketing pages — footer “For organizations” group. */
export const organizationNav: readonly NavLink[] = [
  { href: "/for-organizations", label: "For Organizations" },
  { href: "/investors/pitch-deck", label: "How LoveJoy works" },
  { href: "/for-organizations/platform", label: "Platform" },
  { href: "/for-organizations/navigation", label: "Care Navigation" },
  { href: "/for-organizations/insights", label: "Insights & Reporting" },
  { href: "/for-organizations/implementation", label: "Implementation" },
  { href: "/for-organizations/access", label: "CMS ACCESS" },
  { href: siteConfig.referAPatientUrl, label: "Refer a patient" },
] as const;

/** Legal pages — slugs aligned with live lovejoy.health where available. */
export const legalNav: readonly NavLink[] = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/notice-of-privacy-practices", label: "Notice of Privacy Practices" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: siteConfig.trustCenterUrl, label: "Trust Center" },
  { href: "/security-compliance", label: "Security & Compliance" },
  { href: "/sms-consent", label: "SMS Messaging & Consent" },
] as const;

/** Footer — Investors, listed under Legal. */
export const investorNav: readonly NavLink[] = [
  { href: "/investors/pitch-deck", label: "Pitch Deck" },
  { href: "/investors/one-pager", label: "One-Pager" },
] as const;

export const supportTypes = [
  "Therapy",
  "Medication Support",
  "Coaching",
  "Peer Support",
  "Holistic Support",
] as const;

export function isNavLink(item: NavItem): item is NavLink {
  return !("children" in item);
}

export function isNavDropdown(item: NavItem): item is NavDropdownItem {
  return "children" in item;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Path → breadcrumb label for marketing pages (flat: Home / Page). */
export const breadcrumbLabels: Record<string, string> = {
  "/": "Home",
  "/for-individuals": "Individuals",
  "/for-providers": "Providers",
  "/for-providers/requirements": "Requirements",
  "/for-providers/platform": "Platform",
  "/for-providers/participation": "Participation",
  "/for-providers/onboarding": "Onboarding",
  "/for-navigators": "Care Navigators",
  "/for-organizations": "Organizations",
  "/for-organizations/platform": "Platform",
  "/for-organizations/navigation": "Care Navigation",
  "/for-organizations/insights": "Insights & Reporting",
  "/for-organizations/implementation": "Implementation",
  "/for-organizations/access": "CMS ACCESS",
  "/for-organizations/health-systems": "Health Systems & Clinics",
  "/for-organizations/health-plans": "Health Plans",
  "/for-organizations/employers": "Employers",
  "/for-organizations/universities": "Universities & Colleges",
  "/for-organizations/government": "Government & Public Health",
  "/for-organizations/community-health": "Community Health & FQHCs",
  "/for-organizations/rural-health": "Rural Health",
  "/for-organizations/student-athletes": "Student-Athlete Mental Health",
  "/about": "About",
  "/about/team": "Team",
  "/about/contact": "Contact",
  "/investors": "Investors",
  "/investors/pitch-deck": "Pitch Deck",
  "/investors/one-pager": "One-Pager",
  "/blog": "Blog",
  "/faqs": "FAQs",
  "/faqs/individuals": "Individuals",
  "/faqs/providers": "Providers",
  "/faqs/providers/onboarding": "Provider Onboarding",
  "/faqs/care-navigators": "Care Navigators",
  "/faqs/organizations": "Organizations",
  "/faqs/account-access": "Account & Access",
  "/faqs/privacy-security": "Privacy & Security",
  "/resources": "Resources",
  "/resources/crisis": "Crisis Resources",
  "/download": "Download",
  "/download/patient": "Patient App",
  "/download/provider": "Provider App",
  "/the-porch": "The Porch",
  "/osiris": "Osiris",
  "/terms": "Terms & Conditions",
  "/privacy-policy": "Privacy Policy",
  "/notice-of-privacy-practices": "Notice of Privacy Practices",
  "/cookie-policy": "Cookie Policy",
  "/security-compliance": "Security & Compliance",
  "/sms-consent": "SMS Messaging & Consent",
  // Redirect aliases (canonical destinations are preferred after Next redirects)
  "/privacy": "Privacy Policy",
  "/security": "Security & Compliance",
  "/app-download": "Download",
};

export type BreadcrumbCrumb = {
  href?: string;
  label: string;
  current?: boolean;
};

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * Routes whose navy hero flushes under the sticky header (transparent nav at top).
 * Includes photo-blend audience heroes and PageHero pages.
 */
const NAVY_HERO_EXACT = new Set([
  "/",
  "/for-individuals",
  "/for-providers",
  "/for-navigators",
  "/for-organizations",
  "/for-organizations/universities",
  "/for-organizations/rural-health",
  "/for-organizations/community-health",
  "/for-organizations/government",
  "/for-organizations/health-systems",
  "/for-organizations/health-plans",
  "/for-organizations/employers",
  "/for-organizations/student-athletes",
  "/for-organizations/insights",
  "/osiris",
  "/about",
  "/about/team",
  "/about/contact",
  "/investors",
  "/investors/pitch-deck",
  "/investors/one-pager",
  "/blog",
  "/faqs",
  "/download",
  "/terms",
  "/privacy-policy",
  "/notice-of-privacy-practices",
  "/cookie-policy",
  "/security-compliance",
  "/sms-consent",
  "/privacy",
  "/security",
]);

/** True when the page hero should flush under the overlay nav (homepage-style). */
export function isNavyHeroPage(pathname: string): boolean {
  const path = normalizePathname(pathname);
  if (NAVY_HERO_EXACT.has(path)) return true;
  if (path.startsWith("/blog/")) return true;
  if (path.startsWith("/faqs")) return true;
  return false;
}

/** True when breadcrumbs are rendered inside the hero (layout should not duplicate). */
export function hasInHeroBreadcrumbs(pathname: string): boolean {
  const path = normalizePathname(pathname);
  if (path === "/") return false;
  return isNavyHeroPage(path);
}

function humanizeSegment(segment: string): string {
  return segment
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/**
 * Builds breadcrumb crumbs from the App Router pathname.
 * Returns `null` for the homepage (no breadcrumbs) or empty paths.
 * Single-segment mapped routes: Home / Page.
 * Nested routes: Home / Segment / … (using breadcrumbLabels when available).
 */
export function getBreadcrumbs(pathname: string): BreadcrumbCrumb[] | null {
  const path = normalizePathname(pathname);
  if (path === "/") return null;

  const segments = path.split("/").filter(Boolean);

  // Blog posts: Home / Blog / Post title
  if (segments[0] === "blog" && segments.length === 2) {
    const post = getPostBySlug(segments[1]);
    return [
      { href: "/", label: breadcrumbLabels["/"] },
      { href: "/blog", label: breadcrumbLabels["/blog"] },
      {
        label: post?.title ?? humanizeSegment(segments[1]),
        current: true,
      },
    ];
  }

  // Resources nested pages: Home / Resources / Page
  // (no /resources index yet — omit href on the Resources crumb)
  if (segments[0] === "resources" && segments.length >= 2) {
    const leafHref = `/${segments.join("/")}`;
    return [
      { href: "/", label: breadcrumbLabels["/"] },
      { label: breadcrumbLabels["/resources"] },
      {
        label: breadcrumbLabels[leafHref] ?? humanizeSegment(segments[segments.length - 1]),
        current: true,
      },
    ];
  }

  // Flat marketing pages: Home / Label
  if (segments.length === 1) {
    const mapped = breadcrumbLabels[path];
    if (mapped) {
      return [
        { href: "/", label: breadcrumbLabels["/"] },
        { label: mapped, current: true },
      ];
    }
  }

  // Nested (and unknown) routes: Home → each segment
  const crumbs: BreadcrumbCrumb[] = [
    { href: "/", label: breadcrumbLabels["/"] },
  ];

  let href = "";
  segments.forEach((segment, index) => {
    href += `/${segment}`;
    const isLast = index === segments.length - 1;
    const label = breadcrumbLabels[href] ?? humanizeSegment(segment);
    crumbs.push(isLast ? { label, current: true } : { href, label });
  });

  return crumbs;
}
