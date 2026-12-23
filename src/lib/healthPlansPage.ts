export const healthPlansSeo = {
  title: "Behavioral Health Solutions for Health Plans",
  description:
    "Connect members to behavioral healthcare with LoveJoy Health's platform for member engagement, care navigation, clinical workflows and population insights.",
  path: "/for-organizations/health-plans",
} as const;

export const healthPlansFaqs = [
  {
    question: "How does LoveJoy support health plans?",
    answer:
      "LoveJoy is a connected behavioral health platform for member engagement, virtual care, referrals, care navigation, and organizational reporting. It is designed to help plans and their partners support the member journey. It is not a consumer wellness app.",
  },
  {
    question: "Can LoveJoy work with Medicaid managed care organizations?",
    answer:
      "LoveJoy can explore Medicaid managed care partnerships focused on access, outreach, referral follow-up, social needs coordination, and engagement. This page does not claim an existing Medicaid contract or universal coverage acceptance.",
  },
  {
    question: "Can LoveJoy support Medicare Advantage member populations?",
    answer:
      "LoveJoy can explore technology-enabled access, screening, virtual care, navigation, and ongoing engagement for older adults and members with complex needs. Availability depends on program design, licensing, and partnership requirements.",
  },
  {
    question: "How does LoveJoy support commercial health plans?",
    answer:
      "LoveJoy can support a connected behavioral health experience for commercial members, including digital engagement, virtual care access, assessments, referral coordination, and between-visit support.",
  },
  {
    question: "Can our plan launch a targeted behavioral health pilot?",
    answer:
      "Yes. Plans can explore a focused pilot for a defined member population. Pilot scope, cost, and timing are agreed during partnership discussions and are not fixed in advance.",
  },
  {
    question: "Can our existing providers and care managers use LoveJoy?",
    answer:
      "Participating clinicians can use LoveJoy for scheduling, virtual visits, documentation, assessment review, and messaging. Care managers and navigators can use referral, outreach, and follow-up workflows.",
  },
  {
    question: "How does LoveJoy support behavioral health referrals?",
    answer:
      "Care teams can create and track referrals, assign navigators, coordinate outreach, and follow appointment and engagement activity. A referral does not guarantee a completed appointment.",
  },
  {
    question: "How does LoveJoy help members stay engaged between appointments?",
    answer:
      "Members can complete mood check-ins and assessments, schedule appointments, message their care team, and use Osiris and The Porch. Appointment reminders are available where supported. These tools do not replace clinical care.",
  },
  {
    question: "What behavioral health assessments are available?",
    answer:
      "LoveJoy supports evidence-based screenings and ongoing measurement, including PHQ-9, GAD-7, PCL-5, AUDIT-C, DAST-10, C-SSRS, and social needs check-ins. Assessment use is configured for the program.",
  },
  {
    question: "What population reporting capabilities are available?",
    answer:
      "Authorized teams can review program participation, appointment activity, referral status, engagement, assessment trends, navigator activity, and available outcomes. Demonstration data on this page is fictional.",
  },
  {
    question: "Can LoveJoy support value-based behavioral health initiatives?",
    answer:
      "LoveJoy can support measurement-informed workflows by bringing together assessments, engagement, referrals, and follow-up information. This page does not claim HEDIS reporting, Star Ratings improvement, or cost savings.",
  },
  {
    question: "Does LoveJoy integrate with existing payer systems?",
    answer:
      "This page does not claim eligibility, claims, provider-directory, or other payer-system integrations. Any data-sharing arrangement would be scoped according to privacy requirements, contracts, and authorized access.",
  },
  {
    question: "How does LoveJoy protect member information?",
    answer:
      "LoveJoy uses role-based access, encryption in transit and at rest, and organization-level data separation. Plan administrators do not receive unrestricted access to individual clinical records.",
  },
  {
    question: "What is Osiris, and how is AI used responsibly?",
    answer:
      "Osiris is LoveJoy’s AI wellbeing companion. It can help members reflect, check in, and identify a next step. Osiris is not emergency care and does not replace a clinician. Care teams do not see Osiris conversations.",
  },
  {
    question: "How can our organization request a demonstration?",
    answer:
      "Use the contact page or email business@lovejoy.health to request a demonstration or partnership conversation. Do not include member health information in a business inquiry.",
  },
] as const;

export const healthPlansAudiences = [
  {
    id: "medicaid",
    label: "Medicaid managed care",
    body: "Support behavioral health access, member engagement, referral coordination, and practical barriers that can affect continuity of care.",
    useCases: [
      "Behavioral health outreach",
      "Referral follow-up",
      "Community resource coordination",
      "Member engagement",
      "Program participation monitoring",
    ],
    image: "/images/health-plans/hp-medicaid.jpg",
    alt: "Working-age woman using a smartphone on a sofa at home",
  },
  {
    id: "medicare",
    label: "Medicare Advantage",
    body: "Explore technology-enabled behavioral health access, ongoing engagement, and coordinated support for older adults and members with complex needs.",
    useCases: [
      "Depression and anxiety screening",
      "Virtual behavioral healthcare",
      "Care navigation",
      "Social needs coordination",
      "Ongoing engagement",
    ],
    image: "/images/health-plans/hp-medicare.jpg",
    alt: "Older adult seated by a window in a comfortable home",
  },
  {
    id: "commercial",
    label: "Commercial health plans",
    body: "Provide a connected behavioral health experience that supports member access, ongoing engagement, and continuity between appointments.",
    useCases: [
      "Digital behavioral health engagement",
      "Virtual care access",
      "Referral coordination",
      "Behavioral health assessments",
      "Member experience programs",
    ],
    image: "/images/health-plans/hp-commercial.jpg",
    alt: "Working-age man holding a smartphone in a modern apartment",
  },
] as const;

export const healthPlansJourney = [
  {
    step: "01",
    title: "Identify",
    body: "Recognize behavioral health needs through assessments, member self-report, or an appropriate referral.",
    image: "/images/health-plans/hp-engagement.jpg",
    alt: "Member using a smartphone on a sofa at home",
    kind: "photo" as const,
  },
  {
    step: "02",
    title: "Engage",
    body: "Connect members with relevant information, outreach, and available support.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "03",
    title: "Connect",
    body: "Help members access appropriate behavioral healthcare and coordinate the next steps.",
    image: "/images/deck-navigator.png",
    alt: "LoveJoy navigator workspace with demonstration data",
    kind: "product" as const,
  },
  {
    step: "04",
    title: "Support",
    body: "Maintain engagement through messaging, assessments, Osiris, and The Porch.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "05",
    title: "Understand",
    body: "Review relevant participation, engagement, and available outcome information to inform follow-up.",
    image: "/images/deck-organization.png",
    alt: "LoveJoy organization overview with demonstration data",
    kind: "product" as const,
  },
] as const;
