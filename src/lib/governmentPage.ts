export const governmentSeo = {
  title: "Government & Public Health Behavioral Health Solutions",
  description:
    "Modernize public behavioral healthcare with LoveJoy Health's connected platform for care navigation, patient engagement, clinical workflows and program reporting.",
  path: "/for-organizations/government",
} as const;

export const governmentProcurement = {
  legalName: "LoveJoy Health Inc.",
  cage: "20HD5",
  uei: "U8R4LFK5HF56",
  npi: "1124868229",
  primaryNaics: "621330",
  primaryNaicsLabel: "Offices of Mental Health Practitioners (except Physicians)",
  samSearchUrl:
    "https://sam.gov/search/?index=ei&page=1&pageSize=25&sort=-relevance&sfm%5BsimpleSearch%5D%5BkeywordRadio%5D=ALL&sfm%5BsimpleSearch%5D%5BkeywordTags%5D%5B0%5D%5Bkey%5D=U8R4LFK5HF56",
} as const;

export const governmentFaqs = [
  {
    question: "How does LoveJoy support government behavioral health programs?",
    answer:
      "LoveJoy provides connected technology for access, care navigation, patient engagement, clinical workflows, and program reporting. Public agencies and their partners can use it to coordinate services and review program activity. It is not a Medicaid claims system or an EHR replacement.",
  },
  {
    question: "Can LoveJoy work with federal, state and local agencies?",
    answer:
      "Yes. LoveJoy can explore technology, navigation, and implementation partnerships with federal, state, and local organizations. Each opportunity is scoped to the program, population, security requirements, and applicable solicitation rules. This page does not imply an existing contract with any named agency.",
  },
  {
    question: "Can LoveJoy partner with government prime contractors?",
    answer:
      "Yes. LoveJoy can explore prime or subcontracting opportunities, subject to solicitation requirements, eligibility, and teaming arrangements. Procurement identifiers are listed on this page for contracting teams.",
  },
  {
    question: "Can agencies deploy LoveJoy using their existing clinical workforce?",
    answer:
      "Yes. Organizations can use LoveJoy with their own providers and care teams. LoveJoy-affiliated clinicians can add capacity where available, subject to licensing and applicable requirements.",
  },
  {
    question: "How does LoveJoy support behavioral health referral coordination?",
    answer:
      "Care navigators can track referrals, outreach, missed visits, and follow-up. Referral completion still depends on available services and partner organizations.",
  },
  {
    question: "What population health and program reporting capabilities are available?",
    answer:
      "Authorized organizational users can review program activity such as engagement, utilization, referral-related operations, and available outcomes data. LoveJoy does not currently provide automated federal reporting, Medicaid claims processing, HEDIS submissions, or regulatory reporting.",
  },
  {
    question: "How does LoveJoy support rural healthcare transformation?",
    answer:
      "LoveJoy’s virtual care, navigation, engagement, and reporting capabilities can support organizations pursuing rural access and coordination objectives. LoveJoy has not received Rural Health Transformation Program funding and is not a CMS-approved program vendor.",
  },
  {
    question: "Can LoveJoy support community-based behavioral health programs?",
    answer:
      "Yes. LoveJoy can support community programs with screening, referral coordination, social needs navigation, and between-visit engagement. LoveJoy is not itself a CCBHC or public health department.",
  },
  {
    question: "How does LoveJoy protect sensitive patient information?",
    answer:
      "LoveJoy uses role-based access, encryption in transit and at rest, and organization-level separation of data. Where HIPAA applies, LoveJoy handles protected health information according to applicable legal and contractual requirements.",
  },
  {
    question: "What security and compliance documentation is available?",
    answer:
      "Current practices are described in the Trust Center and Security & Compliance pages. LoveJoy is preparing for an independent SOC 2 Type II examination and does not claim completed SOC 2, TX-RAMP, FedRAMP, StateRAMP, or FISMA authorization.",
  },
  {
    question: "What is Osiris, and how is AI used responsibly?",
    answer:
      "Osiris is LoveJoy’s AI wellbeing companion. It can help people reflect, check in, and identify a next step. Osiris is not emergency care and does not replace a clinician. Care teams do not see Osiris conversations.",
  },
  {
    question: "How does LoveJoy approach program implementation?",
    answer:
      "Implementation is scoped to the program: objectives, populations, workflows, security requirements, roles, and reporting. Timelines depend on those requirements and are not fixed in advance.",
  },
  {
    question: "How can we request a capability statement?",
    answer:
      "Email business@lovejoy.health or use the contact page and ask for LoveJoy’s capability statement. An approved downloadable statement is not currently published on this site.",
  },
  {
    question: "How can our agency or organization partner with LoveJoy?",
    answer:
      "Contact LoveJoy to discuss the program, population, workforce, security requirements, and partnership model. Clinical availability and licensing vary by state, and not every configuration is available everywhere.",
  },
] as const;

export const governmentAudiences = [
  {
    id: "federal",
    label: "Federal healthcare agencies",
    body: "Explore behavioral health technology, patient engagement, care coordination, and program support opportunities aligned with federal healthcare initiatives.",
    useCases: [
      "Technology deployment for participating organizations",
      "Care navigation and follow-up workflows",
      "Authorized program activity reporting",
    ],
    image: "/images/government/hero-professional.jpg",
    alt: "Public health professional standing in an American civic neighborhood",
  },
  {
    id: "state-hhs",
    label: "State health and human services departments",
    body: "Support technology-enabled behavioral health programs, care navigation, and organizational oversight.",
    useCases: [
      "Statewide or regional program workflows",
      "Referral coordination across participating partners",
      "Organization-level reporting for authorized users",
    ],
    image: "/images/government/cityscape.jpg",
    alt: "American city skyline at golden hour",
  },
  {
    id: "medicaid",
    label: "State Medicaid agencies and program partners",
    body: "Explore behavioral health engagement, referral coordination, and measurement-oriented workflows for eligible populations.",
    useCases: [
      "Patient engagement and assessments",
      "Referral tracking and navigator outreach",
      "Available outcomes and utilization visibility",
    ],
    image: "/images/government/outreach.jpg",
    alt: "Community health worker speaking with an older adult outside a neighborhood clinic",
  },
  {
    id: "local",
    label: "County and local government",
    body: "Support community behavioral health initiatives, resource coordination, patient engagement, and follow-up.",
    useCases: [
      "Community access and appointment pathways",
      "Social needs coordination",
      "Follow-up after a local referral",
    ],
    image: "/images/government/family.jpg",
    alt: "Multigenerational family walking together on a neighborhood sidewalk",
  },
  {
    id: "public-health",
    label: "Public health organizations",
    body: "Support prevention-oriented engagement, behavioral health screening, and connections to appropriate care.",
    useCases: [
      "Screening and mood check-ins",
      "Connections to available behavioral healthcare",
      "Between-visit engagement tools",
    ],
    image: "/images/government/clinician.jpg",
    alt: "Behavioral health clinician in a community clinic office",
  },
  {
    id: "contractors",
    label: "Government contractors and systems integrators",
    body: "Incorporate LoveJoy’s behavioral health technology and relevant implementation capabilities into broader government healthcare modernization initiatives.",
    useCases: [
      "Teaming for technology deployment",
      "Implementation planning and onboarding support",
      "Program reporting for authorized users",
    ],
    image: "/images/government/partnership.jpg",
    alt: "Healthcare professional reviewing program information on a laptop",
  },
] as const;

export const governmentUseCases = [
  {
    id: "access",
    label: "Community behavioral health access",
    scenario:
      "A public program needs a clearer path for eligible individuals to reach available behavioral healthcare and stay engaged after the first contact.",
    capabilities: [
      "Patient app access for appointments, messaging, and check-ins",
      "Virtual visits, subject to provider availability",
      "Assessments and mood check-ins",
    ],
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen with demonstration data",
    kind: "phone" as const,
  },
  {
    id: "referrals",
    label: "Behavioral health referral coordination",
    scenario:
      "A referral is created, then outreach and follow-up need to stay visible so the person is less likely to stall after the first handoff.",
    capabilities: [
      "Navigator caseloads and attention queues",
      "Outreach tasks and follow-up",
      "Referral-related operational visibility",
    ],
    image: "/images/deck-navigator.png",
    alt: "LoveJoy care navigator workspace with demonstration data",
    kind: "product" as const,
  },
  {
    id: "rural",
    label: "Rural healthcare transformation",
    scenario:
      "Participating rural organizations need technology-enabled access and coordination without replacing local clinicians or community partners.",
    capabilities: [
      "Virtual behavioral healthcare, subject to availability",
      "Care navigation across participating sites",
      "Authorized program reporting",
    ],
    image: "/images/government/rural-clinic.jpg",
    alt: "Small community clinic on a rural American main street",
    kind: "photo" as const,
  },
  {
    id: "social",
    label: "Social needs navigation",
    scenario:
      "Care teams need to document practical barriers and coordinate appropriate community resources without implying that LoveJoy itself provides those services.",
    capabilities: [
      "Social needs screening for transportation, housing, food, utilities, safety, and cost",
      "Navigator follow-up",
      "Coordination with community resource partners",
    ],
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center showing a social needs check-in",
    kind: "phone" as const,
  },
  {
    id: "engagement",
    label: "Population engagement",
    scenario:
      "A program needs people to stay connected between visits through assessments, messaging, and community support.",
    capabilities: [
      "Assessments and mood check-ins",
      "Patient messaging",
      "Osiris and The Porch for between-visit engagement",
    ],
    image: "/images/osiris-planet.png",
    alt: "Osiris",
    kind: "brand" as const,
  },
  {
    id: "monitoring",
    label: "Program monitoring",
    scenario:
      "Authorized program teams need visibility into participation, utilization, and available outcome measures without unrestricted access to individual clinical records.",
    capabilities: [
      "Organization-level reporting",
      "Appointment and engagement activity",
      "Available behavioral health outcomes",
    ],
    image: "/images/deck-organization.png",
    alt: "LoveJoy organization overview with demonstration data",
    kind: "product" as const,
  },
] as const;
