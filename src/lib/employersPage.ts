export const employersSeo = {
  title: "Employee Mental Health Solutions for Employers",
  description:
    "Support employee mental health with LoveJoy Health's connected platform for behavioral healthcare, everyday wellbeing, care navigation and employee engagement.",
  path: "/for-organizations/employers",
} as const;

export const employersFaqs = [
  {
    question: "How does LoveJoy support employee mental health?",
    answer:
      "LoveJoy gives employees a connected experience for check-ins, assessments, virtual appointments, messaging, Osiris, and The Porch. It is designed to complement existing benefits, not to replace a full employee assistance program.",
  },
  {
    question: "Is LoveJoy an employee assistance program?",
    answer:
      "No. LoveJoy is a connected behavioral health platform. It can sit alongside an existing EAP, health plan, or workplace wellbeing program. It is not a comprehensive EAP replacement.",
  },
  {
    question: "Can LoveJoy complement our existing EAP?",
    answer:
      "Yes. Organizations can explore LoveJoy as additional digital engagement, virtual care access, and care navigation alongside current benefits. This page does not claim an integration with a specific EAP vendor.",
  },
  {
    question: "Can employees access licensed mental health professionals?",
    answer:
      "Employees can find available licensed behavioral health professionals and schedule virtual appointments when a clinician is available. Availability depends on licensing, location, and program design. Same-day appointments are not guaranteed.",
  },
  {
    question: "How does LoveJoy support employees between appointments?",
    answer:
      "Employees can complete mood check-ins and assessments, message their care team, schedule visits, and use Osiris and The Porch. These tools do not provide continuous clinical monitoring or 24/7 human support.",
  },
  {
    question: "What is Osiris?",
    answer:
      "Osiris is LoveJoy’s AI wellbeing companion. It can help employees reflect, check in, and identify a next step. Osiris is not emergency care and does not replace a licensed clinician.",
  },
  {
    question: "What is The Porch?",
    answer:
      "The Porch is LoveJoy’s community experience. It supports shared experiences and ongoing engagement. It is not clinical care.",
  },
  {
    question: "Can employers see individual employee health information?",
    answer:
      "Employers should not receive clinical notes, diagnoses, private messages, assessment responses, or individual treatment histories. Current organization tools are clinical and program operations tools. Privacy-preserving employer reporting is an agreed implementation requirement, not a reason to give HR the clinical organization administrator role.",
  },
  {
    question: "What information can employers receive through program reporting?",
    answer:
      "Any employer reporting should be appropriately aggregated and scoped during implementation. LoveJoy does not currently offer a validated employer-only dashboard. Proposed reporting areas include participation, engagement, and appointment utilization, subject to privacy controls.",
  },
  {
    question: "Can small businesses partner with LoveJoy?",
    answer:
      "Yes. Small and midsize businesses can explore a focused employee mental health program aligned with workforce size, resources, and existing benefits.",
  },
  {
    question: "Can LoveJoy support remote and distributed workforces?",
    answer:
      "Yes. The employee experience is digital, including virtual appointments, messaging, check-ins, Osiris, and The Porch. Access still depends on licensing and available clinicians.",
  },
  {
    question: "Can LoveJoy work with healthcare and frontline employers?",
    answer:
      "LoveJoy can explore programs for healthcare staff, shift workers, and frontline teams. This page does not claim existing employer relationships in those industries.",
  },
  {
    question: "Can benefits consultants partner with LoveJoy?",
    answer:
      "LoveJoy welcomes conversations with benefits consultants, brokers, and strategic partners. This page does not claim existing broker distribution agreements, commissions, or reseller programs.",
  },
  {
    question: "Does LoveJoy provide emergency mental health services?",
    answer:
      "No. LoveJoy is not an emergency or crisis service. People in crisis should call or text 988, or call 911.",
  },
  {
    question: "How does implementation work?",
    answer:
      "Implementation is scoped with the organization: workforce needs, existing benefits, privacy requirements, configuration, launch communications, and agreed evaluation measures. Timelines are not fixed in advance.",
  },
  {
    question: "How can our organization request a demonstration?",
    answer:
      "Use the contact page or email business@lovejoy.health to request a demonstration or partnership conversation. Do not include employee health information in a business inquiry.",
  },
] as const;

export const employersAudiences = [
  {
    id: "healthcare",
    label: "Healthcare organizations",
    body: "Support the wellbeing of clinicians, nurses, care teams, and healthcare staff through accessible behavioral health resources.",
    useCases: [
      "Employee mental health support",
      "Care access",
      "Everyday wellbeing",
      "Ongoing engagement",
    ],
    image: "/images/employers/emp-healthcare.jpg",
    alt: "Nurse taking a quiet break in a hospital corridor",
  },
  {
    id: "frontline",
    label: "Industrial and frontline employers",
    body: "Explore accessible mental health programs for employees working across shifts, locations, and demanding environments, including energy, manufacturing, logistics, transportation, retail, and hospitality.",
    useCases: [
      "Shift-friendly digital access",
      "Virtual behavioral healthcare",
      "Everyday wellbeing",
      "Care navigation",
    ],
    image: "/images/employers/emp-frontline.jpg",
    alt: "Industrial worker in a hard hat at a manufacturing site",
  },
  {
    id: "professional",
    label: "Technology and professional services",
    body: "Support employees navigating demanding workloads, distributed teams, and changing workplace environments.",
    useCases: [
      "Virtual behavioral healthcare",
      "Everyday mental health engagement",
      "Community connection",
      "Flexible access",
    ],
    image: "/images/employers/emp-professional.jpg",
    alt: "Professional working from a modern apartment during a quiet break",
  },
  {
    id: "smb",
    label: "Small and midsize businesses",
    body: "Explore focused employee mental health programs aligned with organizational size, resources, and workforce needs.",
    useCases: [
      "Supplemental mental health benefits",
      "Digital wellbeing programs",
      "Targeted employee engagement",
      "Pilot deployments",
    ],
    image: "/images/employers/emp-smb.jpg",
    alt: "Small-business owner in a neighborhood cafe",
  },
  {
    id: "enterprise",
    label: "Large enterprises",
    body: "Explore coordinated behavioral health programs that complement existing benefits and organizational wellbeing strategies.",
    useCases: [
      "Benefits-aligned employee access",
      "Virtual care pathways",
      "Care navigation",
      "Privacy-scoped program evaluation",
    ],
    image: "/images/employers/emp-hero-team.jpg",
    alt: "Coworkers collaborating in a contemporary workplace",
  },
] as const;

export const employersJourney = [
  {
    step: "01",
    title: "Check in",
    body: "Reflect on wellbeing through assessments, mood check-ins, and available digital tools.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app home screen with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "02",
    title: "Find support",
    body: "Explore appropriate resources, available clinicians, and care navigation.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy Assessment Center with demonstration data",
    kind: "phone" as const,
  },
  {
    step: "03",
    title: "Connect to care",
    body: "Schedule and attend an available behavioral health appointment when appropriate.",
    image: "/images/employers/emp-virtual-care.jpg",
    alt: "Employee joining a virtual behavioral health visit from home",
    kind: "photo" as const,
  },
  {
    step: "04",
    title: "Stay connected",
    body: "Use messaging, Osiris, and The Porch to support ongoing engagement.",
    image: "/images/universities/patient-home-dashboard.png",
    alt: "LoveJoy patient app with Osiris and care tools",
    kind: "phone" as const,
  },
  {
    step: "05",
    title: "Continue the journey",
    body: "Review personal progress, complete follow-up assessments, and remain connected to appropriate support.",
    image: "/images/deck-patient-app.png",
    alt: "LoveJoy assessment progress with demonstration data",
    kind: "phone" as const,
  },
] as const;
