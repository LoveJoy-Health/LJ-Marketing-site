export type SolutionFaq = {
  question: string;
  answer: string;
};

export type SolutionCard = {
  title: string;
  body: string;
};

export type SolutionPage = {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  challengeTitle: string;
  challengeIntro: string;
  challenges: readonly SolutionCard[];
  helpTitle: string;
  helpIntro: string;
  help: readonly SolutionCard[];
  howTitle: string;
  how: readonly SolutionCard[];
  related: readonly { href: string; label: string }[];
  faqs: readonly SolutionFaq[];
  ctaTitle: string;
  ctaDescription: string;
};

export const solutionPages: readonly SolutionPage[] = [
  {
    slug: "health-systems",
    title: "Health Systems & Clinics",
    description: "Extend your behavioral health capabilities",
    seoTitle: "Behavioral Health for Health Systems and Clinics",
    seoDescription:
      "LoveJoy helps health systems and clinics extend behavioral health with connected referrals, between-visit support, care navigation, and visibility into engagement and progress.",
    eyebrow: "Health systems & clinics",
    heroTitle: "Extend behavioral health across your clinics and care pathways.",
    heroDescription:
      "LoveJoy helps health systems and clinics connect referrals, clinical care, navigation, and everyday support — so patients are not left with a phone number after the visit.",
    challengeTitle: "Where behavioral health often breaks down",
    challengeIntro:
      "Most systems can identify a need. Fewer can keep the person moving from referral to ongoing support.",
    challenges: [
      {
        title: "The handoff stalls",
        body: "A clinician identifies a behavioral health need, then the patient leaves with a referral that never becomes a visit.",
      },
      {
        title: "Care stops at the appointment",
        body: "Symptoms, barriers, and missed follow-ups often happen between visits, when the care team has the least visibility.",
      },
      {
        title: "Leaders cannot see the path",
        body: "Without a shared view of access, engagement, and progress, it is hard to know who started care and who dropped off.",
      },
    ],
    helpTitle: "How LoveJoy extends your capabilities",
    helpIntro:
      "Use LoveJoy with your own clinicians, the LoveJoy network, or both. The goal is continuity, not another disconnected tool.",
    help: [
      {
        title: "Connected referral pathways",
        body: "Give clinics, PCPs, and programs a clear way to send someone to LoveJoy, then keep the loop visible after the referral.",
      },
      {
        title: "Support beyond the visit",
        body: "Patients can book care, message their team, complete check-ins, and stay connected between appointments.",
      },
      {
        title: "Navigation that closes gaps",
        body: "Care navigators can track follow-ups, missed visits, and barriers such as transportation so people keep moving forward.",
      },
      {
        title: "Measurement teams can use",
        body: "See access, engagement, needs, and progress — including assessments, mood check-ins, and social needs — in one place.",
      },
    ],
    howTitle: "Built for the way systems already deliver care",
    how: [
      {
        title: "Your providers",
        body: "Equip employed or affiliated clinicians with scheduling, telehealth, documentation, assessments, and secure messaging.",
      },
      {
        title: "Added capacity",
        body: "LoveJoy-affiliated clinicians can add capacity when your teams need more behavioral health reach.",
      },
      {
        title: "One operating picture",
        body: "Providers, navigators, and organization leaders work from the same journey: access, coordinate, engage, and understand.",
      },
    ],
    related: [
      { href: "/for-organizations/platform", label: "Platform" },
      { href: "/for-organizations/navigation", label: "Care Navigation" },
      { href: "/for-organizations/access", label: "CMS ACCESS" },
    ],
    faqs: [
      {
        question: "Can a health system use LoveJoy with its own clinicians?",
        answer:
          "Yes. Organizations can use LoveJoy with their own patients and providers. LoveJoy-affiliated clinicians can also add capacity when a system needs more behavioral health reach.",
      },
      {
        question: "How does LoveJoy help after a referral is made?",
        answer:
          "Clinics and programs can refer someone to LoveJoy, and care teams can follow engagement, appointments, check-ins, and navigation needs so the referral does not disappear after the handoff.",
      },
      {
        question: "Does LoveJoy replace emergency or crisis services?",
        answer:
          "No. LoveJoy Health is not an emergency service. If someone is in immediate danger, call 911. For mental health crisis support, call or text 988.",
      },
    ],
    ctaTitle: "See how LoveJoy can extend behavioral health in your system.",
    ctaDescription:
      "Request a demo to walk through referrals, clinical workflows, navigation, and reporting for your clinics and care pathways.",
  },
  {
    slug: "health-plans",
    title: "Health Plans",
    description: "Improve member engagement and coordinated care",
    seoTitle: "Behavioral Health Engagement for Health Plans",
    seoDescription:
      "LoveJoy helps health plans connect members to behavioral healthcare, coordinate referrals and engagement, and see participation and progress across the care journey.",
    eyebrow: "Health plans",
    heroTitle: "Help more members start care and stay connected.",
    heroDescription:
      "LoveJoy gives health plans a clearer path from first outreach to ongoing behavioral health support, with navigation and visibility into whether members actually engage.",
    challengeTitle: "What plans are trying to solve",
    challengeIntro:
      "A behavioral health benefit only helps if members can find it, start it, and stay with it.",
    challenges: [
      {
        title: "Members do not know where to begin",
        body: "People often delay care because the path is unclear, the directory is hard to use, or the first step feels too heavy.",
      },
      {
        title: "Engagement drops after the first contact",
        body: "A referral or intake is not the same as ongoing care. Follow-up, barriers, and missed visits decide whether support continues.",
      },
      {
        title: "Participation is hard to see",
        body: "Plans need a practical view of access, engagement, and progress — not only whether a benefit exists on paper.",
      },
    ],
    helpTitle: "How LoveJoy supports member engagement",
    helpIntro:
      "LoveJoy is built around the member journey: find a starting point, coordinate the next step, stay connected, and understand what happened.",
    help: [
      {
        title: "A clearer front door",
        body: "Members can find care, book visits, and use support tools in one connected experience instead of piecing together separate apps.",
      },
      {
        title: "Coordinated referrals",
        body: "Plans and partner programs can send members into care, then follow whether outreach, appointments, and next steps actually happen.",
      },
      {
        title: "Support between visits",
        body: "Check-ins, messaging, Osiris, and The Porch help members stay connected when they are not in a scheduled appointment.",
      },
      {
        title: "Visibility into participation",
        body: "Organization reporting covers access, engagement, needs, and progress so teams can see where members need more support.",
      },
    ],
    howTitle: "Designed for plan and partner teams",
    how: [
      {
        title: "Member experience",
        body: "Give members professional care, everyday wellbeing tools, and community support in one place.",
      },
      {
        title: "Care coordination",
        body: "Navigators can track follow-ups, care gaps, and barriers that keep members from staying in care.",
      },
      {
        title: "Program oversight",
        body: "Leaders can review engagement trends, program activity, and where support is helping most.",
      },
    ],
    related: [
      { href: "/for-organizations/platform", label: "Platform" },
      { href: "/for-organizations/insights", label: "Insights & Reporting" },
      { href: "/for-organizations/navigation", label: "Care Navigation" },
    ],
    faqs: [
      {
        question: "How does LoveJoy help health plans improve member engagement?",
        answer:
          "LoveJoy connects members to care, supports them between visits, and gives plan and partner teams visibility into referrals, participation, and follow-through.",
      },
      {
        question: "Can a plan refer a member without a login?",
        answer:
          "Yes. Programs can refer someone to LoveJoy without a login, and LoveJoy can follow the loop from there.",
      },
      {
        question: "What can plan teams measure?",
        answer:
          "LoveJoy organization insights cover access, engagement, needs, and progress, including entry points, referral completion, check-ins, appointments kept, and social barriers.",
      },
    ],
    ctaTitle: "Talk through a health plan partnership.",
    ctaDescription:
      "Request a demo to see how LoveJoy supports member access, coordinated care, and visibility into behavioral health engagement.",
  },
  {
    slug: "employers",
    title: "Employers",
    description: "Build a healthier, more resilient workforce",
    seoTitle: "Employee Mental Health Support for Employers",
    seoDescription:
      "LoveJoy helps employers offer professional mental healthcare, everyday wellbeing support, and aggregate program engagement — without exposing individual employee conversations.",
    eyebrow: "Employers",
    heroTitle: "Make mental healthcare easier to start and easier to stay with.",
    heroDescription:
      "LoveJoy helps employers offer professional care, everyday wellbeing tools, and human connection — with an aggregate view of program engagement for the organization.",
    challengeTitle: "Why workplace mental health programs stall",
    challengeIntro:
      "Employees need a private, practical way to get support. Employers need to know the program is being used, without seeing personal details.",
    challenges: [
      {
        title: "The benefit is hard to start",
        body: "A phone tree or a static directory is a high bar on a busy workday. Many people never take the first step.",
      },
      {
        title: "Support is only available at appointments",
        body: "Stress, sleep, and hard days happen between sessions. Employees need ways to stay connected in ordinary weeks.",
      },
      {
        title: "Leaders lack a useful view",
        body: "Employers need aggregate engagement, not individual clinical details. Without that, it is hard to tell whether the program is reaching people.",
      },
    ],
    helpTitle: "How LoveJoy supports a healthier workplace",
    helpIntro:
      "LoveJoy combines professional care with everyday tools, so support is not limited to a scheduled visit.",
    help: [
      {
        title: "Access to professional care",
        body: "Employees can find support such as therapy, medication support, coaching, and navigation through one connected experience.",
      },
      {
        title: "Everyday wellbeing",
        body: "Check-ins, Osiris, and The Porch give people private ways to reflect, reset, and connect between appointments.",
      },
      {
        title: "Human follow-through",
        body: "Care teams and navigators can help people keep moving when a visit is missed or a practical barrier gets in the way.",
      },
      {
        title: "Aggregate program insight",
        body: "Employers can understand combined program engagement without turning the workplace into a clinical record.",
      },
    ],
    howTitle: "What employees and employers each get",
    how: [
      {
        title: "For employees",
        body: "A private path to care, messaging, check-ins, and community support that fits around work and life.",
      },
      {
        title: "For people leaders",
        body: "A clearer benefit story: professional care plus everyday support, not only a crisis number.",
      },
      {
        title: "For the organization",
        body: "An aggregate view of engagement so the program can be improved without exposing individual conversations.",
      },
    ],
    related: [
      { href: "/for-individuals", label: "For Individuals" },
      { href: "/osiris", label: "Osiris" },
      { href: "/the-porch", label: "The Porch" },
    ],
    faqs: [
      {
        question: "Can employers see what an employee shares in care?",
        answer:
          "LoveJoy is designed so employers can understand aggregate program engagement. Individual care conversations and clinical details stay with the care relationship, not the workplace.",
      },
      {
        question: "Is LoveJoy only a meditation or wellness app?",
        answer:
          "No. LoveJoy connects people to professional mental healthcare and also offers everyday tools such as check-ins, Osiris, and The Porch. Osiris and The Porch support people; they do not replace licensed care.",
      },
      {
        question: "How do employees get started?",
        answer:
          "Employees can use the LoveJoy app or patient experience to find care, book visits, message their team, and stay connected between appointments.",
      },
    ],
    ctaTitle: "Build a workplace mental health program people will actually use.",
    ctaDescription:
      "Request a demo to see the employee experience, care pathways, and aggregate engagement view for employers.",
  },
  {
    slug: "universities",
    title: "Universities & Colleges",
    description: "Support student mental health and wellbeing",
    seoTitle: "Student Mental Health Support for Universities and Colleges",
    seoDescription:
      "LoveJoy helps colleges and universities extend student mental health support beyond the counseling center with clearer paths to care, community, and campus engagement visibility.",
    eyebrow: "Universities & colleges",
    heroTitle: "Support students beyond the counseling center.",
    heroDescription:
      "LoveJoy helps campuses give students a clearer path to mental health resources, everyday support, and community — including first-year students and student-athletes.",
    challengeTitle: "Campus demand does not fit office hours",
    challengeIntro:
      "Counseling centers remain essential. Students also need support that starts earlier and continues outside the appointment.",
    challenges: [
      {
        title: "Students wait until things feel urgent",
        body: "Many students are unsure whether their stress, sleep, or mood is “serious enough” to seek help.",
      },
      {
        title: "The counseling center cannot be the only door",
        body: "Class schedules, stigma, and limited appointment times leave students looking for support elsewhere.",
      },
      {
        title: "Campus leaders need a clearer picture",
        body: "Without engagement visibility, it is hard to know whether students are finding support or falling out of the path.",
      },
    ],
    helpTitle: "How LoveJoy supports campus wellbeing",
    helpIntro:
      "LoveJoy is meant to sit alongside campus services, not replace them.",
    help: [
      {
        title: "A clearer path to care",
        body: "Students can find professional support, book visits, and stay connected with their care team in one experience.",
      },
      {
        title: "Support between appointments",
        body: "Check-ins, Osiris, and The Porch give students private ways to reflect and connect when the counseling center is closed or fully booked.",
      },
      {
        title: "Community that fits campus life",
        body: "The Porch includes student and student-athlete circles for belonging, shared experience, and peer support.",
      },
      {
        title: "Campus engagement visibility",
        body: "Organization teams can understand participation across the campus community and see where students need more support.",
      },
    ],
    howTitle: "Who campuses can support",
    how: [
      {
        title: "The wider student body",
        body: "Give students more than one way to start: care, check-ins, community, and a guided next step.",
      },
      {
        title: "Student-athletes",
        body: "Support performance pressure, identity, and wellbeing with care pathways and a dedicated community circle.",
      },
      {
        title: "Counseling and student affairs",
        body: "Extend reach while keeping licensed care, campus protocols, and crisis response in the right hands.",
      },
    ],
    related: [
      { href: "/for-organizations/student-athletes", label: "Student-Athlete Mental Health" },
      { href: "/the-porch", label: "The Porch" },
      { href: "/for-individuals", label: "For Individuals" },
    ],
    faqs: [
      {
        question: "Does LoveJoy replace a campus counseling center?",
        answer:
          "No. LoveJoy is designed to extend support beyond the counseling center. Licensed clinicians remain responsible for clinical care, and campus crisis protocols still apply.",
      },
      {
        question: "Can students use LoveJoy outside counseling hours?",
        answer:
          "Students can use check-ins, Osiris, and The Porch as everyday support. Osiris is not emergency care, and The Porch is not a crisis service. If a student is in immediate danger, call 911 or campus police. For crisis support, call or text 988.",
      },
      {
        question: "Does LoveJoy support student-athletes as well as the general student body?",
        answer:
          "Yes. Campuses can support student and student-athlete wellbeing, and The Porch includes a Student-Athletes circle focused on performance, pressure, and wellbeing.",
      },
    ],
    ctaTitle: "Build a more supported campus.",
    ctaDescription:
      "Request a demo to see how LoveJoy can extend student mental health support alongside your counseling and student affairs teams.",
  },
  {
    slug: "government",
    title: "Government & Public Health",
    description: "Modernize behavioral health delivery",
    seoTitle: "Behavioral Health Delivery for Government and Public Health",
    seoDescription:
      "LoveJoy helps government and public health organizations modernize behavioral health delivery with accessible community care, coordinated referrals, and program engagement visibility.",
    eyebrow: "Government & public health",
    heroTitle: "Modernize how communities reach and stay in care.",
    heroDescription:
      "LoveJoy helps public programs connect people to behavioral healthcare, coordinate referral pathways, and monitor whether community-based support is actually being used.",
    challengeTitle: "Public programs need delivery, not only policy",
    challengeIntro:
      "Agencies and public health teams are accountable for access across communities, often with fragmented vendors and limited visibility after a referral.",
    challenges: [
      {
        title: "People cannot find a starting point",
        body: "Community members may not know where to go, how to begin, or what support exists beyond a crisis line.",
      },
      {
        title: "Referrals cross too many systems",
        body: "A person may touch a clinic, a navigator, a community partner, and a plan without anyone seeing the full path.",
      },
      {
        title: "Program results are hard to follow",
        body: "Leaders need to know whether people enrolled, engaged, and stayed connected — not only whether a program launched.",
      },
    ],
    helpTitle: "How LoveJoy supports public behavioral health delivery",
    helpIntro:
      "LoveJoy is a connected care platform for access, coordination, engagement, and insight. It is not a Medicaid claims system or an EHR replacement.",
    help: [
      {
        title: "Accessible community-based care",
        body: "Give people a digital front door to professional care, navigation, and everyday support.",
      },
      {
        title: "Coordinated referral pathways",
        body: "Programs can refer someone to LoveJoy and follow the loop as care, outreach, and next steps happen.",
      },
      {
        title: "Support for practical barriers",
        body: "Navigators can track social needs such as transportation, housing, and follow-ups that often decide whether care continues.",
      },
      {
        title: "Program engagement visibility",
        body: "Public and partner teams can monitor access, engagement, needs, and progress across a program.",
      },
    ],
    howTitle: "Where LoveJoy fits in a public program",
    how: [
      {
        title: "Community access",
        body: "Help residents start care and stay connected between visits through web and mobile experiences.",
      },
      {
        title: "Partner coordination",
        body: "Align clinics, navigators, and program teams around one picture of the person’s journey.",
      },
      {
        title: "Accountable programs",
        body: "LoveJoy is a CMS ACCESS Model Behavioral Health Track participant and a Medicare and Texas Medicaid enrolled organization.",
      },
    ],
    related: [
      { href: "/for-organizations/access", label: "CMS ACCESS" },
      { href: "/for-organizations/community-health", label: "Community Health & FQHCs" },
      { href: "/for-organizations/insights", label: "Insights & Reporting" },
    ],
    faqs: [
      {
        question: "Is LoveJoy a Medicaid management or EHR system?",
        answer:
          "No. LoveJoy is a connected behavioral health platform for access, coordination, engagement, and program visibility. It is not a claims system or an electronic health record replacement.",
      },
      {
        question: "Can public programs refer people into LoveJoy?",
        answer:
          "Yes. Programs can refer someone to LoveJoy without a login, and care teams can follow engagement and next steps from there.",
      },
      {
        question: "Does LoveJoy work with Medicare and Medicaid populations?",
        answer:
          "LoveJoy Health is a Medicare enrolled organization and a Texas Medicaid enrolled organization. Coverage and eligibility still depend on the person’s plan and the specific service.",
      },
    ],
    ctaTitle: "Talk through a public health or government program.",
    ctaDescription:
      "Request a demo to see how LoveJoy can support community access, referral coordination, and program visibility.",
  },
  {
    slug: "community-health",
    title: "Community Health & FQHCs",
    description: "Connect underserved communities to care",
    seoTitle: "Behavioral Health for Community Health Centers and FQHCs",
    seoDescription:
      "LoveJoy helps FQHCs and community health centers connect underserved communities to behavioral healthcare, close referral gaps, and support people through social barriers.",
    eyebrow: "Community health & FQHCs",
    heroTitle: "Connect underserved communities to care that continues.",
    heroDescription:
      "LoveJoy helps community health centers and FQHCs turn a warm handoff into ongoing support, with navigation for the barriers that often keep patients from coming back.",
    challengeTitle: "Access is only the first barrier",
    challengeIntro:
      "Health centers already know the clinical need. The harder work is helping patients start care and stay connected when daily life gets in the way.",
    challenges: [
      {
        title: "The handoff does not stick",
        body: "A primary care visit identifies a need, then the patient leaves without a booked behavioral health visit.",
      },
      {
        title: "Social needs interrupt care",
        body: "Transportation, housing, food, cost, and safety often decide whether someone can keep an appointment.",
      },
      {
        title: "Lean teams cannot chase every gap",
        body: "Outreach, rescheduling, and follow-up take time that community health teams do not have in surplus.",
      },
    ],
    helpTitle: "How LoveJoy supports community health teams",
    helpIntro:
      "LoveJoy is built for the space between the referral and the next visit.",
    help: [
      {
        title: "A clearer path into care",
        body: "Patients can find support, book visits, and stay connected through a patient experience designed for ongoing care.",
      },
      {
        title: "Navigation for real barriers",
        body: "Care teams can track social needs, missed visits, and follow-ups so support does not end when the patient leaves the clinic.",
      },
      {
        title: "Screening and progress",
        body: "Validated assessments, wellbeing check-ins, and social needs screenings help teams see who needs attention.",
      },
      {
        title: "Added behavioral health reach",
        body: "Health centers can use their own providers, LoveJoy network capacity, or both, depending on the program.",
      },
    ],
    howTitle: "Built for community-based care",
    how: [
      {
        title: "Primary care handoff",
        body: "Give clinics a way to refer a patient and keep the next step visible.",
      },
      {
        title: "Between-visit support",
        body: "Check-ins, messaging, and community support help patients stay connected after they leave the health center.",
      },
      {
        title: "Program visibility",
        body: "Leaders can see referral progress, engagement, and where patients need more help.",
      },
    ],
    related: [
      { href: "/for-organizations/navigation", label: "Care Navigation" },
      { href: "/for-organizations/rural-health", label: "Rural Health" },
      { href: "/for-organizations/government", label: "Government & Public Health" },
    ],
    faqs: [
      {
        question: "Can an FQHC use LoveJoy with its own behavioral health staff?",
        answer:
          "Yes. Organizations can use LoveJoy with their own patients and providers. LoveJoy-affiliated clinicians can add capacity when a health center needs more reach.",
      },
      {
        question: "How does LoveJoy help with social needs?",
        answer:
          "LoveJoy supports social needs screening and navigation for barriers such as transportation, housing, food, utilities, safety, and cost, so care teams can see what is getting in the way.",
      },
      {
        question: "Does LoveJoy replace the health center EHR?",
        answer:
          "No. LoveJoy is a connected behavioral health platform for access, engagement, navigation, and reporting. It is not an EHR replacement.",
      },
    ],
    ctaTitle: "Bring behavioral health closer to the communities you serve.",
    ctaDescription:
      "Request a demo to see how LoveJoy supports referrals, navigation, and between-visit engagement for community health centers and FQHCs.",
  },
  {
    slug: "rural-health",
    title: "Rural Health",
    description: "Expand access and reduce barriers to care",
    seoTitle: "Rural Behavioral Health Access and Care Navigation",
    seoDescription:
      "LoveJoy helps rural clinics, hospitals, and community programs expand behavioral health access with virtual care, navigation for practical barriers, and support between visits.",
    eyebrow: "Rural health",
    heroTitle: "Expand access when distance and daily barriers get in the way.",
    heroDescription:
      "LoveJoy helps rural organizations connect people to behavioral healthcare, reduce the burden of travel and follow-up, and keep support going between visits.",
    challengeTitle: "Rural access is a logistics problem as much as a clinical one",
    challengeIntro:
      "Rural communities often have fewer local providers, longer travel, and practical barriers that make it hard to start care and even harder to stay with it.",
    challenges: [
      {
        title: "Specialty care is far away",
        body: "Patients may travel hours for a visit, then miss follow-up because the next trip is not possible.",
      },
      {
        title: "Local teams are stretched",
        body: "Rural clinics and hospitals often have limited behavioral health staffing and administrative support.",
      },
      {
        title: "Barriers show up after the referral",
        body: "Transportation, scheduling, and connectivity can break continuity even when a patient wants help.",
      },
    ],
    helpTitle: "How LoveJoy helps rural programs",
    helpIntro:
      "LoveJoy does not replace local clinicians or solve broadband by itself. It gives rural teams a connected way to extend care and follow through.",
    help: [
      {
        title: "Virtual visits and messaging",
        body: "Patients and providers can use telehealth and secure messaging so care is not limited to the next in-person opening.",
      },
      {
        title: "Navigation for travel and follow-up",
        body: "Care navigators can track missed visits, transportation barriers, and outreach so people are not lost after the first contact.",
      },
      {
        title: "Support between appointments",
        body: "Check-ins, Osiris, and The Porch help people stay connected on the days they cannot travel.",
      },
      {
        title: "Capacity beyond the local roster",
        body: "Organizations can use their own providers and add LoveJoy network capacity when local behavioral health staffing is limited.",
      },
    ],
    howTitle: "Who rural programs can support",
    how: [
      {
        title: "Rural clinics and hospitals",
        body: "Extend behavioral health reach without asking every patient to solve distance alone.",
      },
      {
        title: "Community and public programs",
        body: "Coordinate referrals and follow-up across clinics, navigators, and partner organizations.",
      },
      {
        title: "Patients and families",
        body: "Give people a way to start care, stay in touch, and get help with the next practical step.",
      },
    ],
    related: [
      { href: "/for-organizations/community-health", label: "Community Health & FQHCs" },
      { href: "/for-organizations/health-systems", label: "Health Systems & Clinics" },
      { href: "/for-providers", label: "For Providers" },
    ],
    faqs: [
      {
        question: "How does LoveJoy help rural patients who live far from care?",
        answer:
          "LoveJoy supports virtual visits, secure messaging, check-ins, and care navigation so follow-up does not depend only on the next long trip to a clinic.",
      },
      {
        question: "Can a rural clinic use LoveJoy if it has few behavioral health staff?",
        answer:
          "Yes. Organizations can use LoveJoy with their own providers, and LoveJoy-affiliated clinicians can add capacity when local staffing is limited.",
      },
      {
        question: "Does LoveJoy replace local rural providers?",
        answer:
          "No. LoveJoy is designed to extend local care. Community clinicians remain central, and LoveJoy helps with access, coordination, and between-visit support.",
      },
    ],
    ctaTitle: "Expand rural behavioral health access with LoveJoy.",
    ctaDescription:
      "Request a demo to see how virtual care, navigation, and between-visit support can help rural programs reduce barriers to care.",
  },
  {
    slug: "student-athletes",
    title: "Student-Athlete Mental Health",
    description: "Support wellbeing beyond the game",
    seoTitle: "Student-Athlete Mental Health Support",
    seoDescription:
      "LoveJoy helps athletic departments and campuses support student-athlete mental health with clearer paths to care, everyday check-ins, community, and licensed clinical support.",
    eyebrow: "Student-athlete mental health",
    heroTitle: "Support wellbeing beyond the game.",
    heroDescription:
      "LoveJoy helps campuses support student-athletes through performance pressure, injury, identity, and everyday stress — with care pathways, check-ins, and community that sit alongside athletics staff.",
    challengeTitle: "Athletes need support that fits sport and campus life",
    challengeIntro:
      "Student-athletes balance training, travel, academics, and public pressure. Many will not walk into a counseling office unless the path feels private and familiar.",
    challenges: [
      {
        title: "Pressure is constant, not seasonal",
        body: "Performance, selection, injury, and identity can affect wellbeing across the year, not only after a hard loss.",
      },
      {
        title: "Help-seeking can feel risky",
        body: "Athletes may worry that asking for support will affect playing time, status, or how coaches see them.",
      },
      {
        title: "Athletics and counseling can operate apart",
        body: "Without a clear referral path, a concern raised in the training room may never become connected support.",
      },
    ],
    helpTitle: "How LoveJoy supports student-athletes",
    helpIntro:
      "LoveJoy supports access, everyday wellbeing, and community. Licensed providers remain responsible for evaluation and treatment.",
    help: [
      {
        title: "A private path to care",
        body: "Student-athletes can find professional support, book visits, and message their care team without making the first step a public event.",
      },
      {
        title: "Check-ins between high-stress moments",
        body: "Wellbeing check-ins and assessments help people notice changes during travel, injury recovery, exams, and heavy training blocks.",
      },
      {
        title: "A community that understands sport",
        body: "The Porch includes a Student-Athletes circle for performance, pressure, and wellbeing alongside campus life.",
      },
      {
        title: "Support for campus teams",
        body: "Athletics, counseling, and student affairs can extend reach while keeping clinical decisions and emergency protocols with the right people.",
      },
    ],
    howTitle: "How this fits a campus athletics program",
    how: [
      {
        title: "Alongside existing staff",
        body: "LoveJoy is meant to complement sports medicine, counseling, and athletics mental health staff, not replace them.",
      },
      {
        title: "Clear next steps",
        body: "When a student-athlete needs more than everyday support, the path leads to licensed care and campus protocols.",
      },
      {
        title: "Whole-person wellbeing",
        body: "Support covers sport and life: academics, relationships, identity, and the pressure to perform.",
      },
    ],
    related: [
      { href: "/for-organizations/universities", label: "Universities & Colleges" },
      { href: "/the-porch", label: "The Porch" },
      { href: "/for-individuals", label: "For Individuals" },
    ],
    faqs: [
      {
        question: "Does LoveJoy replace campus or athletics mental health staff?",
        answer:
          "No. LoveJoy is designed to extend support. Licensed providers remain responsible for evaluation and treatment, and campus emergency protocols still apply.",
      },
      {
        question: "Is The Porch a crisis service for student-athletes?",
        answer:
          "No. The Porch is a moderated peer community. It is not a crisis service. If a student-athlete is in immediate danger, call 911 or campus police. For crisis support, call or text 988.",
      },
      {
        question: "Can LoveJoy help with screening and referral pathways?",
        answer:
          "LoveJoy includes validated assessments and wellbeing check-ins that care teams can use to identify needs and follow progress. Schools remain responsible for their own screening policies, referral protocols, and licensed care.",
      },
    ],
    ctaTitle: "Support student-athlete wellbeing beyond the game.",
    ctaDescription:
      "Request a demo to see how LoveJoy can support athletes, athletics staff, and campus counseling with connected care and community.",
  },
];

export function getSolutionPage(slug: string): SolutionPage | undefined {
  return solutionPages.find((page) => page.slug === slug);
}
