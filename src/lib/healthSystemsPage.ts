export const healthSystemsSeo = {
  title: "Behavioral Health Solutions for Health Systems & Clinics",
  description:
    "Extend behavioral healthcare with LoveJoy Health's connected platform for clinical workflows, virtual care, referrals, patient engagement and care coordination.",
  path: "/for-organizations/health-systems",
} as const;

export const healthSystemsFaqs = [
  {
    question: "How does LoveJoy support health systems and clinics?",
    answer:
      "LoveJoy is a connected behavioral health platform for clinical workflows, virtual visits, referrals, care navigation, patient engagement, and organizational reporting. It is designed to work alongside existing care teams. It does not replace an EHR.",
  },
  {
    question: "Can our existing behavioral health providers use LoveJoy?",
    answer:
      "Yes. Employed or affiliated clinicians can use LoveJoy for scheduling, virtual visits, documentation, assessment review, and patient messaging.",
  },
  {
    question: "Does LoveJoy replace our existing EHR?",
    answer:
      "No. LoveJoy is designed to complement existing clinical systems. This page does not claim HL7, FHIR, Epic, Oracle Health, or other EHR integrations.",
  },
  {
    question: "Can LoveJoy help extend our behavioral health capacity?",
    answer:
      "Organizations can equip their own providers and, where appropriate, explore LoveJoy-affiliated clinicians. Added capacity depends on provider availability, licensing, credentialing, and applicable requirements.",
  },
  {
    question: "How does LoveJoy support primary care behavioral health referrals?",
    answer:
      "Care teams can create and track referrals, assign navigators, coordinate outreach, and follow appointment and engagement activity. A referral does not guarantee a completed appointment.",
  },
  {
    question: "What clinical documentation capabilities are available?",
    answer:
      "Providers can document encounters with SOAP notes and complete clinical sign-off. Assistive SOAP drafts may be generated for clinician review. A clinician must review and sign documentation. LoveJoy does not e-prescribe.",
  },
  {
    question: "How does LoveJoy support care navigation?",
    answer:
      "Navigators have a dedicated workspace for caseloads, referrals, outreach, tasks, and follow-up, including practical and social needs coordination.",
  },
  {
    question: "How can patients stay connected between appointments?",
    answer:
      "Patients can message their care team, complete assessments and mood check-ins, and use Osiris and The Porch for between-visit engagement. These tools do not replace clinical care.",
  },
  {
    question: "What behavioral health assessments are available?",
    answer:
      "LoveJoy supports evidence-based screenings and ongoing measurement, including PHQ-9, GAD-7, PCL-5, AUDIT-C, DAST-10, C-SSRS, and social needs check-ins. Assessment use is configured for the organization.",
  },
  {
    question: "What reporting capabilities are available to healthcare organizations?",
    answer:
      "Authorized organizational users can review appointment activity, engagement, referral-related operations, assessment trends, navigator activity, and available outcomes. LoveJoy does not currently provide automated HEDIS reporting, claims processing, or regulatory reporting.",
  },
  {
    question: "How does LoveJoy protect patient information?",
    answer:
      "LoveJoy uses role-based access, encryption in transit and at rest, and organization-level data separation. Organizational administrators do not receive unrestricted access to individual clinical records.",
  },
  {
    question: "What is Osiris, and how is AI used responsibly?",
    answer:
      "Osiris is LoveJoy’s AI wellbeing companion. It can help people reflect, check in, and identify a next step. Osiris is not emergency care and does not replace a clinician. Care teams do not see Osiris conversations.",
  },
  {
    question: "Does LoveJoy provide emergency or crisis services?",
    answer:
      "No. LoveJoy Health is not an emergency or crisis service. If someone is in immediate danger, call 911. For mental health crisis support, call or text 988.",
  },
  {
    question: "How does implementation work?",
    answer:
      "Implementation is scoped to the organization’s workflows, populations, clinical resources, security requirements, and program objectives. Timelines are not fixed in advance.",
  },
  {
    question: "How can our organization request a demonstration?",
    answer:
      "Use the contact page or email business@lovejoy.health to request a demonstration or partnership conversation. Do not include patient health information in a business inquiry.",
  },
] as const;

export const healthSystemsAudiences = [
  {
    id: "hospitals",
    label: "Hospitals and health systems",
    body: "Support outpatient behavioral healthcare, referral coordination, patient engagement, and program visibility across appropriate organizational settings.",
    useCases: [
      "Outpatient behavioral health workflows",
      "Referral coordination after a clinical visit",
      "Authorized program activity reporting",
    ],
    image: "/images/health-systems/hs-hospital.jpg",
    alt: "People walking through a contemporary medical campus lobby",
  },
  {
    id: "primary-care",
    label: "Primary care and outpatient clinics",
    body: "Help care teams connect patients with behavioral health services and coordinate ongoing support.",
    useCases: [
      "Behavioral health referral pathways",
      "Between-visit engagement tools",
      "Navigator outreach and follow-up",
    ],
    image: "/images/health-systems/hs-outpatient.jpg",
    alt: "Nurse practitioner speaking with a patient in an outpatient exam room",
  },
  {
    id: "bh-practices",
    label: "Behavioral health practices",
    body: "Equip clinicians with connected scheduling, virtual care, documentation, assessments, and communication tools.",
    useCases: [
      "Provider scheduling and virtual visits",
      "SOAP documentation and clinical sign-off",
      "Assessment review and patient messaging",
    ],
    image: "/images/health-systems/hs-practice.jpg",
    alt: "Therapist seated in a behavioral health practice office",
  },
  {
    id: "medical-groups",
    label: "Medical groups and specialty practices",
    body: "Explore behavioral health referral pathways and patient engagement programs aligned with existing care services.",
    useCases: [
      "Referral intake and status tracking",
      "Patient messaging between visits",
      "Organization-level utilization visibility",
    ],
    image: "/images/health-systems/hs-medical-group.jpg",
    alt: "Two physicians reviewing information together in a medical group office",
  },
  {
    id: "networks",
    label: "Integrated care networks",
    body: "Explore coordinated workflows across participating organizations, with appropriate access controls and organizational reporting.",
    useCases: [
      "Shared navigation workflows for participating teams",
      "Role-based access across organizations",
      "Authorized reporting for participating programs",
    ],
    image: "/images/health-systems/hs-network.jpg",
    alt: "Clinicians and a care navigator reviewing a care plan together",
  },
] as const;

export const healthSystemsJourney = [
  {
    step: "01",
    title: "Identify a need",
    body: "A healthcare professional identifies a behavioral health concern or a patient completes an assessment.",
    image: "/images/health-systems/hs-journey.jpg",
    alt: "Clinician speaking with an older adult patient in an outpatient exam room",
    kind: "photo" as const,
  },
  {
    step: "02",
    title: "Refer and coordinate",
    body: "The care team creates a referral and coordinates appropriate next steps.",
    image: "/images/deck-navigator.png",
    alt: "LoveJoy navigator workspace with demonstration data",
    kind: "product" as const,
  },
  {
    step: "03",
    title: "Connect to care",
    body: "The patient schedules and attends an available behavioral health appointment.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "04",
    title: "Stay engaged",
    body: "Messaging, assessments, mood check-ins, Osiris, and The Porch support continued engagement.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "05",
    title: "Monitor and follow up",
    body: "Authorized care teams review relevant activity and coordinate ongoing support.",
    image: "/images/deck-organization.png",
    alt: "LoveJoy organization overview with demonstration data",
    kind: "product" as const,
  },
] as const;
