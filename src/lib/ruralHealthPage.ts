export const ruralHealthSeo = {
  title: "Rural Behavioral Health & Healthcare Transformation Solutions",
  description:
    "Expand behavioral healthcare access in rural communities with LoveJoy Health's connected platform, virtual care, care navigation and program reporting capabilities.",
  path: "/for-organizations/rural-health",
} as const;

export const ruralHealthFaqs = [
  {
    question: "How does LoveJoy support rural behavioral healthcare?",
    answer:
      "LoveJoy helps rural organizations extend behavioral healthcare through virtual visits, care navigation, assessments, messaging, Osiris, The Porch, and organizational reporting. Local clinicians and community partners remain central to care.",
  },
  {
    question: "Can LoveJoy work with rural hospitals and Critical Access Hospitals?",
    answer:
      "Yes. LoveJoy can support behavioral health access, referral coordination, follow-up, and patient engagement alongside existing hospital and clinic teams. Clinical service arrangements depend on provider availability, licensing, and applicable requirements.",
  },
  {
    question: "How can LoveJoy complement our existing healthcare workforce?",
    answer:
      "LoveJoy is designed to extend local capacity. Organizations can use their own providers and, where available, LoveJoy-affiliated clinicians. Care navigators can support outreach and follow-up so clinical staff are not carrying every coordination task alone.",
  },
  {
    question: "Does LoveJoy support Rural Health Transformation initiatives?",
    answer:
      "LoveJoy’s connected behavioral health capabilities can support organizations pursuing relevant access, workforce, technology, and coordinated-care objectives. LoveJoy has not received Rural Health Transformation funding and is not a CMS-approved program vendor. States and organizations remain responsible for their own program decisions.",
  },
  {
    question: "Can state agencies and regional healthcare networks partner with LoveJoy?",
    answer:
      "Yes. Partnerships can include the technology platform, care navigation, clinical service arrangements where available, and organizational reporting. Access is limited to authorized users, and not every configuration is available in every state.",
  },
  {
    question: "How does LoveJoy coordinate behavioral health referrals?",
    answer:
      "Care navigators can track referrals, outreach, missed visits, and follow-up, and help connect patients with appropriate community resources. Local care teams keep their existing urgent and crisis protocols.",
  },
  {
    question: "Can patients access LoveJoy from home?",
    answer:
      "Patients can use the LoveJoy patient app or patient portal for appointments, messaging, assessments, check-ins, Osiris, and The Porch when they have a suitable device and connection. Video visits need a reliable internet connection.",
  },
  {
    question: "What reporting capabilities are available?",
    answer:
      "Authorized organizational users can review program activity such as engagement, utilization, referral-related operations, and available outcomes data. Administrators do not receive unrestricted access to individual clinical records.",
  },
  {
    question: "How does LoveJoy protect patient information?",
    answer:
      "LoveJoy uses role-based access, encryption in transit and at rest, and organization-level separation of data. Where HIPAA applies, LoveJoy handles protected health information according to applicable legal and contractual requirements. Details are in the Privacy Policy, Notice of Privacy Practices, and Trust Center.",
  },
  {
    question: "What technology and connectivity are required?",
    answer:
      "Patients need a smartphone or computer and internet access for the app, portal, messaging, and video visits. Organizations use the LoveJoy organization and navigator workspaces in a web browser. LoveJoy does not provide broadband infrastructure.",
  },
  {
    question: "How can our organization get started?",
    answer:
      "Contact LoveJoy to discuss your community, workforce, geography, and which partnership model fits. Clinical availability and licensing vary by state, and not every service is available everywhere.",
  },
] as const;

export const ruralAudiences = [
  {
    id: "hospitals",
    label: "Rural hospitals and Critical Access Hospitals",
    shortLabel: "Hospitals & CAHs",
    body: "Support behavioral health access, care transitions, referral coordination, and ongoing patient engagement without asking every patient to solve distance alone.",
    capabilities: [
      "Virtual behavioral healthcare, subject to provider availability",
      "Referral tracking and follow-up after discharge or a clinic visit",
      "Patient engagement between appointments",
    ],
    image: "/images/rural-health/hero-care.jpg",
    alt: "Rural clinician speaking with an older patient outside a community clinic",
    href: "/for-organizations/health-systems",
    linkLabel: "Health Systems & Clinics",
  },
  {
    id: "fqhc",
    label: "Community health centers and FQHCs",
    shortLabel: "Health centers & FQHCs",
    body: "Extend existing behavioral health capabilities and help coordinate care around patient and community needs, including practical barriers that interrupt follow-up.",
    capabilities: [
      "Care navigation for outreach, referrals, and community resources",
      "Assessments and check-ins that keep needs visible",
      "Support that sits alongside the health center’s existing team",
    ],
    image: "/images/rural-health/clinic-exterior.jpg",
    alt: "Small community clinic on a residential street",
    href: "/for-organizations/community-health",
    linkLabel: "Community Health & FQHCs",
  },
  {
    id: "state",
    label: "State health departments",
    shortLabel: "State health departments",
    body: "Support technology-enabled behavioral health initiatives, program oversight, and coordinated service delivery across participating organizations.",
    capabilities: [
      "Connected patient, navigator, and organization experiences",
      "Authorized program reporting for participating teams",
      "Implementation planning aligned with state priorities",
    ],
    image: "/images/rural-health/road-landscape.jpg",
    alt: "Winding rural road through open countryside",
    href: "/for-organizations/government",
    linkLabel: "Government & Public Health",
  },
  {
    id: "regional",
    label: "Regional healthcare networks",
    shortLabel: "Regional networks",
    body: "Connect participating organizations, care teams, and community resources through shared workflows and appropriate organizational access.",
    capabilities: [
      "Shared referral and navigation workflows",
      "Organization-scoped visibility for authorized users",
      "Continuity support across clinics, hospitals, and community partners",
    ],
    image: "/images/rural-health/community-member.jpg",
    alt: "Older woman smiling on a small-town street",
    href: "/for-organizations/navigation",
    linkLabel: "Care Navigation",
  },
  {
    id: "rht",
    label: "Rural Health Transformation implementation partners",
    shortLabel: "Transformation partners",
    body: "Explore opportunities to incorporate LoveJoy’s technology and care coordination capabilities into broader rural healthcare initiatives. LoveJoy is a potential technology and implementation partner, not a funded or designated program vendor.",
    capabilities: [
      "Technology that can support access and coordinated care objectives",
      "Workforce tools for follow-up and continuity",
      "Program visibility for authorized organizational teams",
    ],
    image: "/images/rural-health/working-age-patient.jpg",
    alt: "Woman sitting on a rural porch holding a smartphone",
    href: "/for-organizations/platform",
    linkLabel: "Platform Overview",
  },
] as const;
