import { siteConfig } from "@/lib/site";

export type StatusTone = "blue" | "amber" | "green" | "yellow" | "purple";

export type MockRow = {
  tone: StatusTone;
  title: string;
  meta: string;
};

export type FunnelBar = {
  label: string;
  width: number;
};

export const monthLegend = [
  { tone: "yellow" as const, label: "Visit" },
  { tone: "blue" as const, label: "Check-in or good day" },
  { tone: "purple" as const, label: "Osiris" },
  { tone: "green" as const, label: "The Porch" },
  { tone: "amber" as const, label: "A hard moment" },
] as const;

export type DayKind =
  | "visit"
  | "mood"
  | "hard"
  | "osiris"
  | "porch"
  | "good"
  | "transport"
  | "stress";

const dayCopy: Record<Exclude<DayKind, "visit">, { text: string; tone: StatusTone }> =
  {
    mood: { text: "Mood check-in: feeling okay", tone: "blue" },
    hard: { text: "A hard night. Couldn't sleep.", tone: "amber" },
    osiris: { text: "Talked things through with Osiris", tone: "purple" },
    porch: { text: "Read a post in The Porch", tone: "green" },
    good: { text: "A good day", tone: "blue" },
    transport: { text: "Missed a ride to the clinic", tone: "amber" },
    stress: { text: "Stress at work", tone: "amber" },
  };

const monthPattern: DayKind[] = [
  "visit",
  "mood",
  "hard",
  "osiris",
  "visit",
  "porch",
  "good",
  "mood",
  "transport",
  "osiris",
  "mood",
  "hard",
  "good",
  "porch",
  "mood",
  "osiris",
  "stress",
  "mood",
  "good",
  "visit",
  "mood",
  "hard",
  "porch",
  "osiris",
  "mood",
  "transport",
  "good",
  "mood",
];

export const monthDays = monthPattern.map((kind, index) => {
  const day = index + 1;
  if (kind === "visit") {
    return {
      day,
      kind,
      text: "Therapy visit",
      tone: "yellow" as StatusTone,
      label: `Day ${day}: Therapy visit`,
    };
  }
  const copy = dayCopy[kind];
  return {
    day,
    kind,
    text: copy.text,
    tone: copy.tone,
    label: `Day ${day}: ${copy.text}`,
  };
});

export const platform = [
  {
    id: "patients",
    tab: "Patients",
    title: "Mental health in your pocket.",
    body: "Find care, start a visit any time, check in on your wellbeing, and join communities on The Porch, in the LoveJoy app or on the web.",
    chips: [
      "Provider discovery and booking",
      "24/7 virtual visits",
      "Assessments and mood tracking",
      "Care team messaging",
      "Join mental health communities",
    ],
    rows: [
      { tone: "blue", title: "Virtual visit, any hour", meta: "24/7" },
      { tone: "yellow", title: "Daily mood check-in", meta: "1 minute" },
      { tone: "green", title: "Talk to Osiris", meta: "Any time" },
      { tone: "purple", title: "The Porch", meta: "Join a community" },
    ] satisfies MockRow[],
  },
  {
    id: "providers",
    tab: "Providers",
    title: "Care and practice, in one place.",
    body: "Scheduling, video visits, documentation and assessments, on the web and on your phone, so you can spend more time with patients.",
    chips: ["Scheduling", "Telehealth", "Documentation", "Patient messaging"],
    rows: [
      { tone: "blue", title: "Today: 4 visits", meta: "Schedule" },
      { tone: "amber", title: "Maria L. missed last visit", meta: "Since last visit" },
      { tone: "yellow", title: "PHQ-9 due before session", meta: "Assessment" },
      { tone: "green", title: "Visit note ready to sign", meta: "Documentation" },
    ] satisfies MockRow[],
  },
  {
    id: "navigators",
    tab: "Care navigators",
    title: "Because finding care is only the beginning.",
    body: "The Navigator Workbench helps teams spot barriers, reach out and keep every referral moving, whether the navigators are yours or ours.",
    chips: [
      "Identify barriers",
      "Coordinate next steps",
      "Maintain engagement",
      "Stay with each referral",
    ],
    rows: [
      { tone: "blue", title: "New referral", meta: "Initial outreach needed" },
      { tone: "amber", title: "Missed appointment", meta: "Follow up and reschedule" },
      { tone: "amber", title: "Access barrier", meta: "Transportation requested" },
      { tone: "yellow", title: "Assessment due", meta: "Check-in needed" },
    ] satisfies MockRow[],
  },
  {
    id: "organizations",
    tab: "Organizations",
    title: "See your program, not just your appointments.",
    body: "Understand referrals, engagement, assessment completion and program activity, with the privacy and authorization controls your population needs.",
    chips: [
      "Referral activity",
      "Engagement",
      "Program reporting",
      "Community management",
    ],
    funnel: [
      { label: "Referred", width: 100 },
      { label: "Booked", width: 72 },
      { label: "Attended", width: 55 },
    ] satisfies FunnelBar[],
  },
] as const;

export type JourneyStep = {
  day: string;
  phoneText: string;
  phoneButtons: readonly string[];
  tone: StatusTone;
  navStatus: string;
  navAction: string;
  caption: string;
  providerLine: string;
  orgLine: string;
};

export const journey: JourneyStep[] = [
  {
    day: "Day 1",
    phoneText:
      "Hi Maria. Dr. Lee referred you to LoveJoy. Pick a time that works for you.",
    phoneButtons: ["See open times"],
    tone: "blue",
    navStatus: "New referral. Reach out within 3 days.",
    navAction: "Open",
    caption:
      "A clinic sends the referral. In many systems, tracking ends here.",
    providerLine: "New referral from Dr. Lee.",
    orgLine: "One new referral",
  },
  {
    day: "Day 3",
    phoneText:
      "You're booked: Thursday, 2:30, by video. We'll remind you the day before.",
    phoneButtons: ["Add to calendar"],
    tone: "green",
    navStatus: "Booked for Thursday, 2:30",
    navAction: "Set",
    caption: "Maria books in a few taps. Her navigator can see it too.",
    providerLine: "First visit booked for Thursday.",
    orgLine: "Referral became a booked visit",
  },
  {
    day: "Day 9",
    phoneText: "We missed you today. No stress. Want to pick a new time?",
    phoneButtons: ["Pick a new time", "Talk to my navigator"],
    tone: "amber",
    navStatus: "Missed visit, nothing booked",
    navAction: "Call now",
    caption:
      "She doesn't show up. In many systems that can go unnoticed. Here, her navigator is alerted and the item moves to the top.",
    providerLine: "Missed Thursday. Not rebooked yet.",
    orgLine: "One follow-up opportunity",
  },
  {
    day: "Day 10",
    phoneText:
      "Hi Maria, it's Tasha from your care team. Is getting there the problem? I can set up a ride.",
    phoneButtons: ["Yes, I need a ride"],
    tone: "amber",
    navStatus: "Barrier found: needs a ride",
    navAction: "Arranging",
    caption:
      "One short call finds the real reason. She doesn't have a way to get there.",
    providerLine: "Missed Thursday. Navigator in touch.",
    orgLine: "Follow-up in progress",
  },
  {
    day: "Day 12",
    phoneText: "All set. Monday at 10:00. A ride is booked, and we'll remind you.",
    phoneButtons: ["Add to calendar"],
    tone: "green",
    navStatus: "Rebooked for Monday, 10:00",
    navAction: "Done",
    caption:
      "A ride is arranged and the visit is back on the calendar. The alert clears on its own.",
    providerLine: "Rebooked for Monday.",
    orgLine: "Follow-up completed",
  },
  {
    day: "Day 14",
    phoneText:
      "Rough week? I'm here. Want to talk it through, or do a quick check-in?",
    phoneButtons: ["Talk to Osiris", "Quick check-in"],
    tone: "green",
    navStatus: "Engaged between visits",
    navAction: "Steady",
    caption:
      "Between visits she can talk with Osiris. The conversation stays private.",
    providerLine: "Mood check-ins steady.",
    orgLine: "Engagement on track",
  },
  {
    day: "Day 21",
    phoneText:
      "New in The Porch: a circle where people share what helped them get through a hard week.",
    phoneButtons: ["Join the circle"],
    tone: "green",
    navStatus: "Engaged between visits",
    navAction: "Steady",
    caption:
      "She joins a moderated Porch circle and finds people who understand.",
    providerLine: "Mood check-ins steady.",
    orgLine: "Community engagement on track",
  },
  {
    day: "Day 30",
    phoneText:
      "One month in. Your visits, check-ins and progress are all in one place.",
    phoneButtons: ["See my progress"],
    tone: "green",
    navStatus: "On track",
    navAction: "Steady",
    caption:
      "A month later, her care team can see visits, check-ins and progress in one view.",
    providerLine: "Visits and check-ins on track.",
    orgLine: "Engagement on track",
  },
];

export type ScreeningId =
  | "phq"
  | "gad"
  | "pcl"
  | "audit"
  | "dast"
  | "cssrs"
  | "sdoh";

export type Screening = {
  id: ScreeningId;
  name: string;
  descriptor: string;
  scale?: number;
  series?: readonly number[];
};

export const screenings: Screening[] = [
  {
    id: "phq",
    name: "PHQ-9",
    descriptor: "Depression",
    scale: 27,
    series: [18, 17, 15, 13, 12, 9, 8],
  },
  {
    id: "gad",
    name: "GAD-7",
    descriptor: "Anxiety",
    scale: 21,
    series: [15, 14, 13, 12, 10, 8, 7],
  },
  {
    id: "pcl",
    name: "PCL-5",
    descriptor: "PTSD symptoms",
    scale: 80,
    series: [52, 50, 46, 44, 40, 35, 31],
  },
  {
    id: "audit",
    name: "AUDIT-C",
    descriptor: "Alcohol use",
    scale: 12,
    series: [7, 7, 6, 5, 5, 4, 3],
  },
  {
    id: "dast",
    name: "DAST-10",
    descriptor: "Drug use",
    scale: 10,
    series: [5, 5, 4, 4, 3, 3, 2],
  },
  { id: "cssrs", name: "C-SSRS", descriptor: "Safety screen" },
  { id: "sdoh", name: "SDOH", descriptor: "Social needs" },
];

export const sdohNeeds = [
  "Transportation",
  "Housing",
  "Food",
  "Utilities",
  "Safety",
  "Cost",
] as const;

export const osirisReplies = [
  {
    id: "good",
    label: "Pretty good",
    reply: "Glad to hear it. Want to write down one thing that helped today?",
    privacy: "Your care team does not see this conversation.",
  },
  {
    id: "rough",
    label: "Rough day",
    reply:
      "I'm sorry. Do you want to talk it through, or have someone from your team reach out?",
    privacy:
      "Your care team does not see this conversation. You can ask them to reach out.",
  },
  {
    id: "missed",
    label: "I missed my visit",
    reply:
      "That happens. Want to pick a new time? I can also ask your navigator to help with anything in the way.",
    privacy:
      "Your care team does not see this conversation. Rebooking is handled in the app.",
  },
  {
    id: "safety",
    label: "I need to talk to someone",
    reply:
      "Let's get you to a person. If you're in immediate danger, call or text 988.",
    privacy:
      "Crisis resources and a way to message your care team appear right away.",
    safety: true,
  },
] as const;

export const portals = [
  {
    id: "patients",
    title: "Patients",
    body: "Web portal and mobile app for care, wellbeing and community.",
    image: "/images/deck-patient-app.png",
    imageAlt: "LoveJoy patient app showing the Assessment Center",
    frame: "phone" as const,
    portalHref: siteConfig.patientPortalUrl,
    portalLabel: "Open the patient portal",
    learnHref: "/for-individuals",
    learnLabel: "For individuals",
    ios: siteConfig.appStore.ios,
    android: siteConfig.appStore.android,
  },
  {
    id: "providers",
    title: "Providers",
    body: "Web portal and mobile app to manage your practice on the go.",
    image: "/images/provider-app.png",
    imageAlt: "LoveJoy provider app showing a patient's mood",
    frame: "phone" as const,
    portalHref: siteConfig.providerPortalUrl,
    portalLabel: "Open the provider portal",
    learnHref: "/for-providers",
    learnLabel: "For providers",
    ios: siteConfig.providerAppStore.ios,
    android: siteConfig.providerAppStore.android,
  },
  {
    id: "navigators",
    title: "Care navigators",
    body: "A web portal for referrals, outreach and follow-up.",
    image: "/images/deck-navigator.png",
    imageAlt: "LoveJoy navigator portal showing today's work",
    frame: "web" as const,
    portalHref: siteConfig.navigatorPortalUrl,
    portalLabel: "Open the navigator portal",
    learnHref: "/for-navigators",
    learnLabel: "For care navigators",
  },
  {
    id: "organizations",
    title: "Organizations",
    body: "A web portal for program activity, engagement and reporting.",
    image: "/images/deck-organization.png",
    imageAlt: "LoveJoy organization portal showing a clinic overview",
    frame: "web" as const,
    portalHref: siteConfig.organizationPortalUrl,
    portalLabel: "Open the organization portal",
    learnHref: "/for-organizations",
    learnLabel: "For organizations",
  },
] as const;

export type OrgView =
  | { kind: "funnel"; bars: FunnelBar[]; row: MockRow }
  | { kind: "rows"; rows: MockRow[] }
  | { kind: "bars"; bars: FunnelBar[]; row: MockRow };

export const organizations: {
  id: string;
  pill: string;
  title: string;
  bullets: string[];
  cta: string;
  href: string;
  view: OrgView;
}[] = [
  {
    id: "systems",
    pill: "Health systems and clinics",
    title: "Extend behavioral healthcare beyond the visit.",
    bullets: [
      "Track referrals from sent to attended",
      "Keep patients connected between visits",
      "Measure outcomes over time",
    ],
    cta: "Request a demo",
    href: "/about/contact",
    view: {
      kind: "funnel",
      bars: [
        { label: "Referred", width: 100 },
        { label: "Booked", width: 74 },
        { label: "Attended", width: 58 },
      ],
      row: { tone: "amber", title: "Follow-up needed", meta: "3 patients" },
    },
  },
  {
    id: "campus",
    pill: "Universities and athletics",
    title: "Support student wellbeing, on and off the field.",
    bullets: [
      "Easy, private access to care",
      "Campus communities in The Porch",
      "Program-level insight within privacy rules",
    ],
    cta: "Explore campus solutions",
    href: "/about/contact",
    view: {
      kind: "rows",
      rows: [
        { tone: "green", title: "Student-athletes", meta: "Community circle" },
        { tone: "green", title: "First-year students", meta: "Community circle" },
        { tone: "blue", title: "Visits this term", meta: "Program view" },
      ],
    },
  },
  {
    id: "plans",
    pill: "Health plans",
    title: "Help members get from referral to first visit.",
    bullets: [
      "Support member engagement",
      "Coordinate care and follow-up",
      "Report on quality measures",
    ],
    cta: "Discuss a partnership",
    href: "/about/contact",
    view: {
      kind: "rows",
      rows: [
        { tone: "blue", title: "Follow-up after a visit", meta: "Measure" },
        { tone: "blue", title: "Assessment completion", meta: "Measure" },
        { tone: "green", title: "Member engagement", meta: "Measure" },
      ],
    },
  },
  {
    id: "gov",
    pill: "Government and public health",
    title: "Connected behavioral health for the populations you serve.",
    bullets: [
      "Reach people in your programs",
      "Navigation and follow-up for each person",
      "Reporting built for public programs",
    ],
    cta: "Talk to our team",
    href: "/about/contact",
    view: {
      kind: "rows",
      rows: [
        { tone: "blue", title: "Program A", meta: "Enrolling" },
        { tone: "green", title: "Program B", meta: "Active" },
        { tone: "yellow", title: "Program C", meta: "Planning" },
      ],
    },
  },
  {
    id: "community",
    pill: "Community organizations",
    title: "Connect your community to care.",
    bullets: [
      "Link people to providers and local resources",
      "See whether the connection happened",
      "Give your community a place in The Porch",
    ],
    cta: "Partner with us",
    href: "/about/contact",
    view: {
      kind: "rows",
      rows: [
        { tone: "green", title: "Transportation", meta: "Connected" },
        { tone: "yellow", title: "Housing support", meta: "In progress" },
        { tone: "green", title: "First visit", meta: "Attended" },
      ],
    },
  },
  {
    id: "employers",
    pill: "Employers",
    title: "Support workforce wellbeing.",
    bullets: [
      "Accessible care and everyday support",
      "Combined, anonymous reporting",
      "Osiris and community between visits",
    ],
    cta: "Learn more",
    href: "/about/contact",
    view: {
      kind: "bars",
      bars: [
        { label: "Check-ins", width: 80 },
        { label: "Visits", width: 48 },
        { label: "Community", width: 36 },
      ],
      row: { tone: "blue", title: "Anonymous, combined view", meta: "Sample" },
    },
  },
];

export const trustColumns = [
  {
    title: "Clinical leadership",
    body: "Guided by licensed behavioral health expertise.",
  },
  {
    title: "CMS ACCESS",
    body: "Behavioral Health Track participant.",
  },
  {
    title: "Responsible AI",
    body: "Intelligent technology designed to complement human care.",
  },
  {
    title: "Privacy and security",
    body: "A structured approach to protecting information. Details live in our Trust Center.",
  },
] as const;
