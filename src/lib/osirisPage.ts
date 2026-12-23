export const osirisSeo = {
  title: "Osiris — Behavioral Health AI",
  absoluteTitle: "Osiris — Behavioral Health AI | LoveJoy Health",
  description:
    "Meet Osiris, LoveJoy Health's AI assistant for personal wellbeing, clinical documentation and care navigation across the behavioral healthcare journey.",
  path: "/osiris",
} as const;

export const osirisTalkHref = "/download/patient";
export const osirisDemoHref = "/about/contact";
export const osirisClinicalHref = "/for-providers/platform";
export const osirisNavigationHref = "/for-organizations/navigation";

export const osirisAudiences = [
  {
    id: "individuals",
    label: "Individuals",
    eyebrow: "For individuals",
    title: "Find clarity. Take the next step.",
    body: "Osiris helps you reflect, understand your wellbeing and explore a next step in the LoveJoy app.",
    cta: { href: osirisTalkHref, label: "Talk to Osiris" },
    image: "/images/osiris/patient-osiris-chat.png",
    alt: "Osiris conversation in the LoveJoy patient app with a safety banner and a care-team message action",
    frame: "phone" as const,
  },
  {
    id: "clinicians",
    label: "Clinicians",
    eyebrow: "For clinicians",
    title: "More time for the human side of care.",
    body: "Osiris helps clinicians prepare SOAP note drafts in the clinical workspace. The clinician reviews, edits and signs.",
    cta: { href: osirisClinicalHref, label: "Explore the Clinical Workspace" },
    image: "/images/osiris/osiris-clinician-portrait.jpg",
    alt: "Clinician in a calm office, representing human review of AI-assisted documentation",
    frame: "photo" as const,
  },
  {
    id: "navigators",
    label: "Care Navigators",
    eyebrow: "For care navigators",
    title: "Make the next connection easier.",
    body: "Osiris drafts outreach a navigator can review, copy and send. The navigator stays responsible for the conversation.",
    cta: { href: osirisNavigationHref, label: "Explore Care Navigation" },
    image: "/images/osiris/navigator-outreach-workspace.png",
    alt: "LoveJoy navigator workspace with an outreach draft for Jane Smith ready for human review",
    frame: "laptop" as const,
  },
] as const;

export const osirisIndividualCapabilities = [
  "Guided reflection",
  "Everyday wellbeing conversations",
  "Understanding behavioral health assessment results",
  "Exploring appropriate resources",
  "Preparing for appointments",
  "Identifying possible next steps",
] as const;

export const osirisConversationStarters = [
  "I've been feeling overwhelmed lately.",
  "Help me understand my assessment results.",
  "How can I prepare for my next appointment?",
  "I don't know where to start.",
] as const;

export const osirisClinicianCapabilities = [
  "SOAP note drafting",
  "AI-assisted clinical documentation",
  "Draft review and editing",
  "Clinician-controlled finalization",
] as const;

export const osirisNavigatorCapabilities = [
  "Patient outreach drafting",
  "Follow-up message preparation",
  "Contextual communication assistance",
  "Human review before sending",
] as const;

export const osirisTrustPrinciples = [
  {
    title: "Human oversight",
    body: "Clinicians and care teams remain responsible for professional decisions and for reviewing AI-assisted content.",
  },
  {
    title: "Privacy-conscious design",
    body: "Osiris conversations run through LoveJoy servers. Patients can view and delete their own sessions. Access follows existing role-based controls.",
  },
  {
    title: "Clear safety boundaries",
    body: "Osiris is not a licensed clinician, diagnostic service or emergency response service.",
  },
  {
    title: "Connected to care",
    body: "Osiris supports the LoveJoy care experience and the people already involved in it.",
  },
] as const;
