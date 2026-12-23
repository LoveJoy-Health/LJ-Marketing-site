export const insightsSeo = {
  title: "Behavioral Health Analytics & Reporting",
  description:
    "Explore LoveJoy Health's connected behavioral health reporting capabilities for program participation, utilization, assessments, care coordination and outcomes.",
  path: "/for-organizations/insights",
} as const;

export const insightsShowcase = [
  {
    id: "overview",
    label: "Overview",
    title: "Organization overview",
    body: "See active patients, care-team capacity, appointment activity, and items that need attention.",
    image: "/images/insights/insights-org-overview.png",
    alt: "LoveJoy organization overview with Houston Clinic demonstration data",
  },
  {
    id: "utilization",
    label: "Utilization",
    title: "Operations reports",
    body: "Review appointment utilization, attendance, provider caseload, and program enrollment, with CSV snapshots.",
    image: "/images/insights/insights-org-reports.png",
    alt: "LoveJoy operations reports with Houston Clinic demonstration data",
  },
  {
    id: "outcomes",
    label: "Assessments",
    title: "Outcomes and assessments",
    body: "Review period averages for mood, PHQ-9, GAD-7, and social needs, plus assessment completions and attendance.",
    image: "/images/insights/insights-org-outcomes.png",
    alt: "LoveJoy outcomes screen with Houston Clinic demonstration data",
  },
  {
    id: "participation",
    label: "Participation",
    title: "Program participation",
    body: "See active programs and membership counts for the organization.",
    image: "/images/insights/insights-org-programs.png",
    alt: "LoveJoy programs screen with Houston Clinic demonstration data",
  },
  {
    id: "engagement",
    label: "Engagement",
    title: "AI and engagement",
    body: "Review whether Osiris suggestions, navigator outreach, documentation drafts, and reminders lead to recorded actions.",
    image: "/images/insights/insights-org-engagement.png",
    alt: "LoveJoy AI and engagement screen with Houston Clinic demonstration data",
  },
] as const;
