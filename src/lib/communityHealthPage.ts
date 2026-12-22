export const communityHealthSeo = {
  title: "FQHC & Community Health Behavioral Health Solutions",
  description:
    "Connect behavioral healthcare, patient engagement, care navigation and community resources with LoveJoy Health's platform for FQHCs and community health organizations.",
  path: "/for-organizations/community-health",
} as const;

export const communityHealthFaqs = [
  {
    question: "How does LoveJoy support Federally Qualified Health Centers?",
    answer:
      "LoveJoy gives FQHCs a connected path for behavioral healthcare: virtual visits, assessments, care navigation, social needs coordination, patient engagement, and organizational reporting. It is designed to sit alongside existing health center teams, not replace them.",
  },
  {
    question: "Can LoveJoy complement our existing behavioral health services?",
    answer:
      "Yes. Health centers can keep their current clinicians and programs. LoveJoy is meant to extend access, follow-up, and between-visit support around the care you already deliver.",
  },
  {
    question: "Can our existing clinicians use the LoveJoy platform?",
    answer:
      "Yes. Organizations can use LoveJoy with their own providers. LoveJoy-affiliated clinicians can add capacity when a health center needs more reach, subject to availability, licensing, and applicable requirements.",
  },
  {
    question: "How does LoveJoy support integrated primary and behavioral healthcare?",
    answer:
      "LoveJoy helps care teams identify a behavioral health need, track the referral, coordinate outreach, and keep the patient engaged after the primary care visit. It does not replace the health center EHR.",
  },
  {
    question: "How does LoveJoy help coordinate behavioral health referrals?",
    answer:
      "Care navigators can track referrals, outreach, missed visits, and follow-up so patients are less likely to stall after the first handoff. Referral completion still depends on available services and partner organizations.",
  },
  {
    question: "Can care navigators coordinate social needs and community resources?",
    answer:
      "Yes. LoveJoy supports social needs screening and navigation for barriers such as transportation, housing, food, utilities, safety, and cost. LoveJoy does not itself provide housing, food, or transportation services.",
  },
  {
    question: "How do patients access LoveJoy?",
    answer:
      "Patients can use the LoveJoy patient app or patient portal to find care, complete check-ins and assessments, message their care team, and reach Osiris and The Porch. Access details for a given organization are set during partnership onboarding.",
  },
  {
    question: "What behavioral health assessments are available?",
    answer:
      "LoveJoy supports evidence-based screenings and ongoing measurement, including PHQ-9, GAD-7, PCL-5, AUDIT-C, DAST-10, C-SSRS, and social needs check-ins. Assessment use is configured for the organization’s program.",
  },
  {
    question: "What is Osiris, and how does it support patients?",
    answer:
      "Osiris is LoveJoy’s AI wellbeing companion. It can help patients reflect, check in, and identify a next step. Osiris is not emergency care and does not replace a clinician. Care teams do not see Osiris conversations.",
  },
  {
    question: "What reporting capabilities are available?",
    answer:
      "Authorized organizational users can review program activity such as engagement, utilization, referral-related operations, and available outcomes data. LoveJoy does not currently provide automated UDS submissions, HEDIS reporting, or Medicaid billing.",
  },
  {
    question: "Can health center networks partner with LoveJoy?",
    answer:
      "Yes. HCCNs, Primary Care Associations, and other networks can explore technology-enabled workflows and appropriate organizational reporting. Access is limited to authorized users, and not every configuration is available in every state.",
  },
  {
    question: "How does LoveJoy protect patient information?",
    answer:
      "LoveJoy uses role-based access, encryption in transit and at rest, and organization-level separation of data. Where HIPAA applies, LoveJoy handles protected health information according to applicable legal and contractual requirements. Details are in the Privacy Policy, Notice of Privacy Practices, and Trust Center.",
  },
  {
    question: "How can our organization get started?",
    answer:
      "Contact LoveJoy to discuss your care model, workforce, patient population, and which partnership model fits. Clinical availability and licensing vary by state, and not every service is available everywhere.",
  },
] as const;

export const communityAudiences = [
  {
    id: "fqhc",
    label: "Federally Qualified Health Centers",
    body: "Support behavioral healthcare access, patient engagement, care coordination, and follow-up within existing community health programs.",
    capabilities: [
      "Virtual behavioral healthcare, subject to provider availability",
      "Referral tracking and navigator outreach",
      "Social needs coordination alongside clinical care",
    ],
    image: "/images/community-health/hero-family.jpg",
    alt: "Community health worker speaking with a mother and child outside a neighborhood clinic",
    href: "/for-organizations/navigation",
    linkLabel: "Care Navigation",
  },
  {
    id: "chc",
    label: "Community health centers",
    body: "Connect patients with appropriate behavioral healthcare and support services while strengthening continuity between visits.",
    capabilities: [
      "Patient app access for appointments, messaging, and check-ins",
      "Assessments and mood check-ins",
      "Between-visit engagement through Osiris and The Porch",
    ],
    image: "/images/community-health/clinic-exterior.jpg",
    alt: "Neighborhood community health clinic entrance",
    href: "/for-organizations/platform",
    linkLabel: "Platform Overview",
  },
  {
    id: "cbho",
    label: "Community behavioral health organizations",
    body: "Support clinical workflows, patient communication, assessments, and ongoing engagement.",
    capabilities: [
      "Provider scheduling, visits, documentation, and messaging",
      "Evidence-based screenings and progress measurement",
      "Care team visibility for authorized users",
    ],
    image: "/images/community-health/clinician.jpg",
    alt: "Behavioral health clinician in a community clinic setting",
    href: "/for-organizations/health-systems",
    linkLabel: "Health Systems & Clinics",
  },
  {
    id: "hccn",
    label: "Health Center Controlled Networks",
    body: "Explore opportunities to support participating health centers through consistent technology-enabled workflows and appropriate organizational reporting.",
    capabilities: [
      "Shared navigation and engagement workflows",
      "Organization-scoped reporting for authorized users",
      "Implementation planning across participating sites",
    ],
    image: "/images/community-health/navigator.jpg",
    alt: "Care navigator in a community health center hallway",
    href: "/for-organizations/insights",
    linkLabel: "Insights & Reporting",
  },
  {
    id: "pca",
    label: "Primary Care Associations",
    body: "Explore scalable behavioral health technology partnerships aligned with the needs of member organizations.",
    capabilities: [
      "Technology that member health centers can deploy with their own teams",
      "Care navigation and follow-up support",
      "Program visibility without unrestricted clinical record access",
    ],
    image: "/images/community-health/family-walk.jpg",
    alt: "Multigenerational family walking together on a neighborhood sidewalk",
    href: "/for-organizations/government",
    linkLabel: "Government & Public Health",
  },
  {
    id: "cbo",
    label: "Community-based organizations",
    body: "Support collaboration around referrals, outreach, and access to appropriate community resources.",
    capabilities: [
      "Referral and outreach coordination",
      "Social needs visibility for care teams",
      "Patient engagement between visits",
    ],
    image: "/images/community-health/working-age.jpg",
    alt: "Woman standing outside a neighborhood community clinic",
    href: "/for-organizations/rural-health",
    linkLabel: "Rural Health",
  },
] as const;

export const communityJourney = [
  {
    step: "01",
    title: "Identify a need",
    body: "A patient completes a behavioral health assessment, or a healthcare professional identifies a concern.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center on a phone",
    kind: "phone" as const,
  },
  {
    step: "02",
    title: "Create a referral",
    body: "The care team creates and tracks a referral so the next step stays visible.",
    image: "/images/deck-navigator.png",
    alt: "LoveJoy care navigator workspace with demonstration data",
    kind: "product" as const,
  },
  {
    step: "03",
    title: "Coordinate support",
    body: "A care navigator reviews needs, coordinates outreach, and helps identify appropriate resources.",
    image: "/images/community-health/navigator.jpg",
    alt: "Care navigator in a community health center hallway",
    kind: "photo" as const,
  },
  {
    step: "04",
    title: "Connect to care",
    body: "The patient connects with available behavioral healthcare or relevant community support. Completion depends on available services.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen",
    kind: "phone" as const,
  },
  {
    step: "05",
    title: "Stay connected",
    body: "Messaging, assessments, mood check-ins, Osiris, and The Porch support engagement between visits.",
    image: "/images/osiris-planet.png",
    alt: "Osiris",
    kind: "brand" as const,
  },
  {
    step: "06",
    title: "Monitor and follow up",
    body: "Authorized care teams review relevant activity and coordinate next steps. This is an illustrative workflow, not a promise that every referral is completed.",
    image: "/images/deck-organization.png",
    alt: "LoveJoy organization overview with demonstration data",
    kind: "product" as const,
  },
] as const;
