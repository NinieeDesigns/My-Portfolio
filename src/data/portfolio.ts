export interface MediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  aspect?: "16/10" | "16/9" | "4/3";
}

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callouts?: {
    label: string;
    value: string;
  }[];
  media?: MediaItem[];
}

export interface ProjectCaseStudy {
  slug: "teletraan" | "kulawise" | "jellopages" | "fuudi" | "landrush";
  tabNumber: string;
  tabColor: string;
  tabLeftPx: number;
  title: string;
  subtitle: string;
  landingShortDescription: string;
  company: string;
  role: string;
  timeline: string;
  status: string;
  platform: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  landingImage: string;
  landingWidth: number;
  landingHeight: number;
  landingAlt: string;
  summary: string;
  challenge: string;
  outcome: string;
  sections: CaseStudySection[];
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const SKILL_PILLS: string[] = [
  "Product Thinking",
  "User Research",
  "Problem Solving",
  "Interface Design",
  "AI Exploration",
  "UX Strategy",
  "Visual Design",
  "Creative Direction",
  "Prototyping",
  "Design Systems",
];

export const PROFILE = {
  name: "Aniebiet Peter",
  pronunciation: "Ah-ni-eh-bi-et",
  audioSrc: "/media/audio/name-pronunciation.m4a",
  avatarSrc: "/media/avatar.png",
  role: "Product Designer",
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  email: "aniebietfp@gmail.com",
  resumeUrl:
    "https://docs.google.com/document/d/1v8DXBZu9-tMoo0NERp2mfTOTMwFEvaOoIpzcq5vcFtY/edit?usp=sharing",
  taglineBefore:
    "I design digital experiences from how a product is structured down to the ",
  taglineMark: "smallest things people interact with",
  taglineAfter: ".",
  bioParagraphs: [
    "I like asking questions, figuring things out, and getting into the details, without losing sight of the bigger picture.",
    "5 years of experience, plenty still to learn, and always another detail to obsess over.",
  ],
  socials: [
    {
      label: "Resume",
      href: "https://docs.google.com/document/d/1v8DXBZu9-tMoo0NERp2mfTOTMwFEvaOoIpzcq5vcFtY/edit?usp=sharing",
      external: true,
    },
    {
      label: "Linkedin",
      href: "https://www.linkedin.com/in/aniebiet-peter-5ba80323a/",
      external: true,
    },
    {
      label: "Github",
      href: "https://github.com/NinieeDesigns",
      external: true,
    },
    {
      label: "Twitter",
      href: "https://x.com/aniebietpeter_",
      external: true,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/nii_bie/",
      external: true,
    },
  ],
  approach: {
    heading: "How I approach design",
    lead: "I like to understand the problem before deciding what the solution should look like.",
    body: [
      "That means asking questions, looking at how people actually use a product, exploring different directions, and working through the details. Sometimes the answer is a new feature. Sometimes it’s making an existing one less confusing.",
      "Either way, the decisions should have a reason behind them.",
    ],
  },
  capabilities: {
    disciplines: [
      "Product Strategy and Architecture",
      "Information Architecture",
      "User Flows and Wireframing",
      "High-Fidelity UI and Design Systems",
      "Interaction and Motion Prototyping",
      "UX Writing and Microcopy",
    ],
    tools: [
      "Figma",
      "Framer",
      "Jitter",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Affinity",
    ],
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    role: "Product Design Lead",
    company: "Avzdax",
    period: "Mar 2025 - Present",
    location: "Remote",
    summary:
      "Leading interface design across the Avzdax security ecosystem, shaping Teletraan across web and mobile.",
    highlights: [
      "Structured a multi-experience security platform separating Main and Branch monitoring, Organization administration, and Mobile field reporting.",
      "Built reusable UI patterns and alert workflows for live surveillance, People Analytics, and SOUNDWAVE intelligence review.",
      "Partnered with product and engineering teams to simplify high-density operational states without hiding critical context.",
    ],
  },
  {
    index: "02",
    role: "Founding Product Designer",
    company: "Kulawise",
    period: "May 2025 - 2026",
    location: "Remote",
    summary:
      "Shaped the end-to-end mobile experience for a shipped AI health, meal planning, and wellness platform.",
    highlights: [
      "Designed personalized onboarding around TDEE, body-goal categories (Wise Lean, Chubby, Bulky), dietary preferences, and budget inputs.",
      "Defined interaction rules for Smart Meal Planning, Pantry-based meal generation, Gym Check-in, and fasting confirmation microcopy.",
      "Produced high-fidelity mobile screens, clickable prototypes, design system components, and App Store feature storytelling.",
    ],
  },
  {
    index: "03",
    role: "UI/UX Designer",
    company: "Jellosite",
    period: "Nov 2025 - Jan 2026",
    location: "Remote",
    summary:
      "Conducted a platform UX audit and designed Jellopages, an AI-powered landing page builder, alongside Jello Studio.",
    highlights: [
      "Audited existing flows to surface usability friction and restructured onboarding-to-publish user journeys.",
      "Designed a guided four-step setup (Brand Essentials, Visual Identity, Layout and Structure, Review) paired with conversational AI editing.",
      "Unified template discovery, third-party integrations (Facebook Pixel, Lead Forms, AI Support), and domain purchase into one creator dashboard.",
    ],
  },
  {
    index: "04",
    role: "UI/UX Designer",
    company: "Hiprofeet",
    period: "Aug 2025 - Dec 2026",
    location: "Remote",
    summary:
      "Designed clear digital product flows, responsive interfaces, and interactive user journeys.",
    highlights: [
      "Translated product requirements into structured flows and high-fidelity UI screens.",
      "Collaborated across engineering and product stakeholders to ship cohesive user experiences.",
    ],
  },
  {
    index: "05",
    role: "Graphics Designer",
    company: "Fhenix Africa",
    period: "Oct 2023 - Dec 2023",
    location: "Remote",
    summary:
      "Crafted visual campaign assets, brand graphics, and communication design for digital channels.",
    highlights: [
      "Delivered consistent social and campaign visuals aligned with brand tone and audience clarity.",
    ],
  },
  {
    index: "06",
    role: "UI/UX Designer & Design Lead",
    company: "Parakletus, Dalens AI",
    period: "2022 & 2023",
    location: "Remote",
    summary:
      "Led product design across AI-powered farm monitoring products and client-facing digital platforms.",
    highlights: [
      "Designed product workflows for animal detection and counting, feeding schedules, health monitoring, and perimeter security.",
      "Coordinated design delivery across cross-functional teams and aligned interface decisions with product milestones.",
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "teletraan",
    tabNumber: "1",
    tabColor: "#cb30e0",
    tabLeftPx: 27,
    title: "Teletraan",
    subtitle: "AI-Powered Security and Intelligence Platform",
    landingShortDescription:
      "AI-powered security platform for monitoring environments, managing operations, and identifying potential threats.",
    company: "Avzdax",
    role: "Product Design Lead",
    timeline: "2025 to present",
    status: "Active Platform",
    platform: "Web Dashboards and Mobile App",
    cover: "/media/teletraan/cover.jpg",
    coverWidth: 530,
    coverHeight: 398,
    coverAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    landingImage: "/media/teletraan/cover.jpg",
    landingWidth: 530,
    landingHeight: 398,
    landingAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    summary:
      "Organizing live surveillance, AI threat alerts, people analytics, and multi-branch oversight into a focused three-experience security platform.",
    challenge:
      "Conventional CCTV software only passively plays camera feeds. Teletraan needed to combine live monitoring, AI detection, face and behavior search, and multi-branch escalation without close industry templates to copy and without burying operators under noisy panels.",
    outcome:
      "Separated the product into three clear environments (Main and Branch Dashboard, Organization Dashboard, and Teletraan Mobile App) so headquarters, branch operators, and field personnel each see only the controls their job requires.",
    sections: [
      {
        title: "Going beyond passive CCTV monitoring",
        paragraphs: [
          "Most local CCTV interfaces act like a passive grid of video feeds: they show footage, and little else. At Avzdax, Teletraan was built as a bulk operational security application where organizations needed real-time alerts, recorded footage investigation, people analytics, and intelligence reporting in one place.",
          "Because few comparable products existed with this combined scope, there were no ready-made patterns to lean on. The central design challenge was organizing dense security workflows, from a ten-branch bank headquarters down to a single guard on mobile, so information stayed clear, scannable, and free of clutter.",
        ],
        callouts: [
          { label: "Core Experiences", value: "Three Environments" },
          { label: "Surveillance Scope", value: "Live, Recorded, and AI" },
          { label: "Reporting Channel", value: "SOUNDWAVE Inbox" },
        ],
      },
      {
        title: "Three role-scoped experiences instead of one overloaded dashboard",
        paragraphs: [
          "Rather than forcing admins, operators, and field staff into the same crowded UI, we split Teletraan by operational responsibility and access boundaries. Personnel accounts are provisioned strictly by their organization, never self-registered, with explicit account states (Active, Pending, Suspended, Deactivated).",
        ],
        bullets: [
          "Main and Branch Teletraan Dashboard: Primary operational workspace for live camera feeds, recorded footage review, People Analytics, security alerts, alert logs, device status, and SOUNDWAVE intelligence review.",
          "Organization Dashboard: Headquarters-level oversight for managing branches (for example, ten branches under one bank), provisioning personnel, assigning locations, and monitoring threat activity across the whole organization.",
          "Teletraan Mobile App: Purpose-built field reporting experience where staff submit suspicious observations with text, voice recordings, photos, and verified GPS location, intentionally hiding internal escalation status once submitted.",
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/dashboard.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan main overview dashboard showing security status, active cameras, operations timeline, and live feeds",
            caption:
              "Main Overview: consolidating active cameras (20 of 24), operations timeline, threat distribution, and live feeds into a single glanceable state.",
            aspect: "4/3",
          },
        ],
      },
      {
        title: "Smart search, people analytics, and real-time alert triage",
        paragraphs: [
          "Drafting and testing user flows repeatedly helped turn raw telemetry into actionable paths. Operators can trace individuals across cameras using People Analytics, searching by face, appearance, behavior highlights (loitering, running, restricted entry, crowd detection), or location, and jump straight to recorded footage.",
          "When threats surface, real-time alert popups and multi-alert queues let branch operators inspect the incident and escalate it upward without losing sight of active camera feeds.",
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/people-analytics.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan People Analytics view showing sightings count, behavior highlights, and recent sightings list",
            caption:
              "People Analytics: filter detected individuals by face, behavior highlights, camera location, or alert history.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/teletraan/smart-search-popup.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan smart search and quick alert popup inspection UI",
            caption:
              "Smart Search and Popups: fast cross-filtering across people, alerts, and camera locations.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/teletraan/alert-popup.mp4",
            alt: "Interactive alert popup workflow video",
            caption:
              "Real-time Alert Popup: reviewing a single triggered threat event and taking immediate action.",
            aspect: "16/9",
          },
          {
            type: "video",
            src: "/media/teletraan/multiple-alert.mp4",
            alt: "Handling multiple simultaneous security alerts",
            caption:
              "Multi-Alert Queue: managing concurrent branch alerts without overwhelming the operator.",
            aspect: "16/9",
          },
        ],
      },
      {
        title: "Built for smaller screens and strict reporting boundaries",
        paragraphs: [
          "The mobile app does not shrink the desktop dashboard. It centers on one prominent action, Report Observation, with guided prompts, voice or written descriptions, optional photos or audio, and automatic location detection that reporters can verify before submitting.",
          "A deliberate boundary governs the My Reports view: personnel can review what they submitted, while internal escalation, investigation progress, and feedback stay inside the SOUNDWAVE Reports Inbox for authorized operators only.",
        ],
        media: [
          {
            type: "video",
            src: "/media/teletraan/mobile-app.mp4",
            alt: "Teletraan mobile app observation reporting walkthrough",
            caption:
              "Teletraan Mobile App: field observation capture, location verification, and submission confirmation.",
            aspect: "16/9",
          },
        ],
      },
    ],
  },
  {
    slug: "kulawise",
    tabNumber: "2",
    tabColor: "#00c3d0",
    tabLeftPx: 185,
    title: "Kulawise",
    subtitle: "AI-Powered Health, Nutrition, and Wellness App",
    landingShortDescription:
      "AI-powered health and wellness app combining personalized nutrition, fitness tracking, and community circles.",
    company: "Kulawise",
    role: "Founding Product Designer",
    timeline: "May 2025 to 2026",
    status: "Shipped and Live",
    platform: "iOS and Android Mobile App",
    cover: "/media/kulawise/cover.jpg",
    coverWidth: 530,
    coverHeight: 398,
    coverAlt: "Kulawise mobile app screens showing onboarding goal summary, home dashboard, and activity log",
    landingImage: "/media/kulawise/cover.jpg",
    landingWidth: 530,
    landingHeight: 398,
    landingAlt: "Kulawise mobile app screens showing onboarding goal summary, home dashboard, and activity log",
    summary:
      "Designing personalized onboarding, AI meal planning, pantry-aware cooking, and trustworthy daily health tracking for a shipped wellness app.",
    challenge:
      "Health apps often feel like rigid spreadsheets or vague AI chatbots. Kulawise needed to connect personal body metrics, food budgets, existing pantry ingredients, gym activity, and fasting states into everyday decisions people could actually stick with.",
    outcome:
      "Shipped a live mobile product combining personalized TDEE-based onboarding, distinct recommendation versus 30-day plan flows, smart pantry matching, clear interaction microcopy, and App Store feature storytelling.",
    sections: [
      {
        title: "Collecting context to personalize, not just create an account",
        paragraphs: [
          "Rather than treating onboarding as a sign-up gate, each step establishes the inputs Kula AI needs to tailor daily calories and meals: weight, height, target goals, body-goal categories (Wise Lean, Chubby, Bulky), eating preferences, food budget considerations, and TDEE calculations.",
          "The summary card closes the loop immediately, showing weekly loss or gain pace, daily deficit or surplus, and target calories per day so users see why every question mattered.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise onboarding screens for weight ruler, height slider, and personalized target summary",
            caption:
              "Personalized Onboarding: tactile weight and height selectors culminating in an actionable daily calorie and target summary.",
            aspect: "4/3",
          },
        ],
      },
      {
        title: "Clarifying instant recommendations versus structured 30-day plans",
        paragraphs: [
          "Early explorations showed users got confused between asking Kula AI for a quick meal idea and committing to a full schedule. We separated “Generate Recommendation” from “30-day Plan” so the commitment and output of each path stayed unmistakable.",
          "To make recommendations practical at home, Pantry Management lets users toggle whether AI should build meals around ingredients they already own. We also explored an eight-second restaurant menu video scan concept that surfaces the top three matching dishes without manual research.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/pantry.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise pantry and grocery management UI screens",
            caption:
              "Pantry and Ingredient Matching: connecting available kitchen inventory directly to AI meal suggestions.",
            aspect: "4/3",
          },
        ],
      },
      {
        title: "Preventing accidental fasting logs with conversational logic",
        paragraphs: [
          "Beyond screens, UX writing shaped how daily health actions behave. For the “Fasted Today” action inside Activities, I mapped strict state rules: if meals are already logged for the day, the fasting action is disabled.",
          "If no meals are logged and a user taps “Fasted Today”, the app asks a plain confirmation, “You mean you didn’t eat at all today?” with two clear answers (“I did” and “I did not”), to prevent accidental or misleading records.",
        ],
        bullets: [
          "Ecosystem touchpoints designed: AI Health Coach (Kula AI), Smart Meal Planning, Pantry and Grocery, Activity and Meal Logging, Gym Check-in, Kula Circles, Family Plus, and Health Credits.",
          "Pricing clarity explored across $7 and $10 monthly and $70 and $100 annual tiers alongside Family Plus.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/activity-food-logging.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise activity log, calorie intake ring, and meal logging interface",
            caption:
              "Activity and Food Logging: tracking calorie intake rings, macros, steps, gym check-ins, and fasting states.",
            aspect: "4/3",
          },
        ],
      },
      {
        title: "Communicating product value beyond isolated screens",
        paragraphs: [
          "Alongside core product flows and design system components, I collaborated on additional UI modules and helped plan App Store feature creatives highlighting Gym Check-in, Meal Recommendations, and Meal Logging.",
        ],
        media: [
          {
            type: "video",
            src: "/media/kulawise/collaborated-ui.mp4",
            alt: "Walkthrough of collaborated UI modules in Kulawise",
            caption:
              "Collaborated UI and Prototypes: interactive flow explorations across the Kulawise mobile ecosystem.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/kulawise/social-creatives.jpg",
            width: 2151,
            height: 860,
            alt: "Kulawise App Store and social feature presentation creatives",
            caption:
              "App Store and Feature Storytelling: framing core capabilities around real user outcomes.",
            aspect: "4/3",
          },
        ],
      },
    ],
  },
  {
    slug: "fuudi",
    tabNumber: "3",
    tabColor: "#ff8d28",
    tabLeftPx: 343,
    title: "Fuudi",
    subtitle: "Global Cooking and Social Discovery App",
    landingShortDescription:
      "A global cooking community for discovering recipes, sharing food, and exploring AI-assisted cooking.",
    company: "Personal Project",
    role: "UI/UX Designer",
    timeline: "2024 to 2025",
    status: "Concept and Prototype",
    platform: "Mobile App (iOS and Android)",
    cover: "/media/fuudi/cover.jpg",
    coverWidth: 1189,
    coverHeight: 876,
    coverAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    landingImage: "/media/fuudi/cover.jpg",
    landingWidth: 1189,
    landingHeight: 876,
    landingAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    summary:
      "A mobile-first cooking platform blending recipes from 146+ countries, hands-free AI cooking guidance, community groups, and live split-screen cooking battles.",
    challenge:
      "Recipe apps are usually static, text-heavy blogs, while social video apps make it awkward to actually cook from a clip in the kitchen. Fuudi set out to merge cultural food discovery, real-time cooking assistance, and social competition in one thumb-friendly app.",
    outcome:
      "Designed a mobile system spanning a vertical discovery feed, country map exploration, step-by-step recipe mode with per-step timers, an AI cooking assistant, community chat, and live battle voting.",
    sections: [
      {
        title: "Exploring 146+ cuisines with low friction",
        paragraphs: [
          "Built around a focused dark mobile visual system, Fuudi leads with photography and video rather than dense text. Users can browse a fast vertical discovery feed, filter cuisines by region, or explore recipes across an interactive country map.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi authentication and onboarding screens",
            caption:
              "Onboarding and Auth: setting cuisine interests and getting straight into discovery.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/home-page-bold.mp4",
            alt: "Fuudi animated home feed prototype",
            caption:
              "Home Feed Motion: thumb-friendly recipe browsing and quick saves.",
            aspect: "16/9",
          },
        ],
      },
      {
        title: "Structured ingredients, embedded shorts, and voice-ready guidance",
        paragraphs: [
          "Inside a recipe, cooks can scale servings dynamically, switch between Ingredients, Watch Shorts, and Tips, generate a shopping list, or tap Start Cooking to launch AI Cooking Mode, featuring step-by-step instructions, integrated timers per step, and voice or text prompts when your hands are busy.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/home-recipe-view.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi home feed, recipe detail screen, and Explore Map view",
            caption:
              "Recipe Detail and Explore Map: combining clear prep metadata with regional cuisine discovery.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/recipe-viewed.mp4",
            alt: "Interactive recipe detail and cooking flow prototype",
            caption:
              "Recipe Interaction Prototype: navigating ingredients, steps, and cooking controls.",
            aspect: "16/9",
          },
        ],
      },
      {
        title: "Turning cooking into a shared live event",
        paragraphs: [
          "Beyond solo cooking, Fuudi introduces community cooking groups with chat, creator profiles with post analytics, and live streaming, including reaction overlays and split-screen live cooking battles where audiences vote in real time.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/community.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi community groups and chat screens",
            caption:
              "Communities and Chat: cuisine-based groups for sharing tips, dishes, and discussions.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/live-and-social.mp4",
            alt: "Fuudi live streaming and cooking battle interface prototype",
            caption:
              "Live Streams and Cooking Battles: split-screen host views, live reaction overlays, and audience voting.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/fuudi/profile-analytics.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi creator profile and recipe engagement analytics",
            caption:
              "Creator Profile and Analytics: tracking saved recipes, posts, and engagement.",
            aspect: "4/3",
          },
        ],
      },
    ],
  },
  {
    slug: "landrush",
    tabNumber: "4",
    tabColor: "#34c759",
    tabLeftPx: 501,
    title: "Landrush",
    subtitle: "Map-First Land Marketplace and Inspection Booking",
    landingShortDescription:
      "A land discovery platform for exploring property listings, checking details, and booking inspections.",
    company: "MVP Product Design",
    role: "Product Designer",
    timeline: "2025",
    status: "Lean MVP",
    platform: "Mobile App",
    cover: "/media/landrush/cover.jpg",
    coverWidth: 1189,
    coverHeight: 1080,
    coverAlt: "Landrush mobile app cover showing splash screen, onboarding map arcs, and home land listings",
    landingImage: "/media/landrush/cover.jpg",
    landingWidth: 1189,
    landingHeight: 1080,
    landingAlt: "Landrush mobile app cover showing splash screen, onboarding map arcs, and home land listings",
    summary:
      "Designing a lean, map-first land discovery and inspection booking MVP with honest verification indicators and decentralized document storage.",
    challenge:
      "Searching for land to buy or lease often involves scattered listings, unverified claims, and premature phone-number sharing. For an MVP, the product needed to build trust without bloating version one with complex payment rails or full legal adjudication.",
    outcome:
      "Focused the MVP around four core pillars (role-based Auth, Map and List Discovery, Sia-backed Listings, and Inspection Booking) using transparent document badges and post-booking contact reveal.",
    sections: [
      {
        title: "Disciplined boundaries for a first release",
        paragraphs: [
          "Working from the MVP feature specification, the scope was split strictly between Must-Have workflows (authentication, discovery, listing creation, inspection booking), Nice-to-Have polish (offline caching, background upload feedback), and explicitly deferred items (in-app payments and advanced legal verification).",
        ],
        bullets: [
          "Role-aware onboarding and auth: email or phone login separating Viewer (buyer or lessee) and Lister workflows.",
          "Map and List Discovery: toggle smoothly between listing cards and color-coded map pins (Buy, Lease, Distress sale) with location and category filters.",
        ],
        media: [
          {
            type: "image",
            src: "/media/landrush/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush authentication and onboarding screens",
            caption:
              "Auth and Role Onboarding: tailoring entry for viewers and land listers.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/home-map-search.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush home listing cards, farmland detail view, and interactive map pins",
            caption:
              "Discovery and Map Search: switching between verified cards, plot metadata, and color-coded map pins.",
            aspect: "4/3",
          },
        ],
      },
      {
        title: "Honest verification states and gated contact reveal",
        paragraphs: [
          "Listing creation pairs location picking with Sia-backed media and document hashing in the background. Rather than overpromising “fully verified” legal status in version one, the UI displays honest, clear states (“Unverified” or “Document Uploaded”) so expectations stay accurate.",
          "To reduce spam for listers while keeping discovery effortless, lister contact details are revealed only after a viewer confirms an inspection date and time.",
        ],
        media: [
          {
            type: "image",
            src: "/media/landrush/inspection-booking.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush inspection booking date and time flow",
            caption:
              "Inspection Booking Flow: selecting date and time, confirming inspection, and unlocking lister contact details.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/popups-verification.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush popup states and verification indicator UI components",
            caption:
              "Verification States and Modals: clear status indicators and upload feedback components.",
            aspect: "4/3",
          },
        ],
      },
    ],
  },
  {
    slug: "jellopages",
    tabNumber: "5",
    tabColor: "#0088ff",
    tabLeftPx: 638,
    title: "Jellopages",
    subtitle: "AI-Powered Landing Page Builder",
    landingShortDescription:
      "An AI-powered landing page builder for creating, customizing, and publishing websites.",
    company: "Jellosite",
    role: "UI/UX Designer (Contract)",
    timeline: "Nov 2025 to Jan 2026",
    status: "Product Redesign",
    platform: "Web Application",
    cover: "/media/jellopages/cover.jpg",
    coverWidth: 1480,
    coverHeight: 970,
    coverAlt: "Jellopages multi-step setup showing Visual Identity and Layout and Structure selection",
    landingImage: "/media/jellopages/cover.jpg",
    landingWidth: 1480,
    landingHeight: 970,
    landingAlt: "Jellopages multi-step setup showing Visual Identity and Layout and Structure selection",
    summary:
      "Evolving a simple page generator into an end-to-end AI landing page platform, from guided onboarding and prompt-based editing to integrations and domain publishing.",
    challenge:
      "Businesses wanted to launch branded landing pages quickly without wrestling with manual page builders, yet an overly basic generator left users stuck after the first draft with no clean path to customize styles, connect tracking, or buy a domain.",
    outcome:
      "Audited the platform and designed a five-stage creator experience: Getting started, Creating, Customizing via conversational AI prompts, Integrating growth tools, and Publishing on a custom domain.",
    sections: [
      {
        title: "Capturing brand taste before AI generates a single pixel",
        paragraphs: [
          "Following a platform UX audit at Jellosite, I restructured the Jellopages setup into four focused steps: Brand Essentials, Visual Identity (logo upload, brand colors, style direction), Layout and Structure (choosing from Z-pattern, F-pattern, Grid-breaking, Content-focused, Alternating, Asymmetrical, Single-Column, or Cards layouts), and Review.",
          "Template discovery was placed both inside onboarding, tailored to the setup answers, and inside the main dashboard so creators can switch directions later without restarting.",
        ],
        media: [
          {
            type: "image",
            src: "/media/jellopages/cover.jpg",
            width: 1480,
            height: 970,
            alt: "Jellopages steps 2 and 3 showing Visual Identity color picker and Layout and Structure diagrams",
            caption:
              "Guided Setup (Steps 2 and 3): Visual Identity and visual Layout and Structure selection before AI generation.",
            aspect: "16/10",
          },
        ],
      },
      {
        title: "Natural-language page iteration with clear processing states",
        paragraphs: [
          "Instead of forcing non-technical founders to tweak padding and nested blocks manually, Jellopages lets users describe what they want changed in plain language, referencing conversational AI editing patterns like Lovable.",
          "Because AI generation takes noticeable time, designing clear feedback states during page synthesis and live preview transitions was essential so users always know what the system is updating.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/generating-screen.mp4",
            alt: "Jellopages AI landing page generation loading and preview state",
            caption:
              "AI Generation State: communicating progress and live page assembly clearly while the layout builds.",
            aspect: "16/9",
          },
        ],
      },
      {
        title: "One workspace from first prompt to live custom domain",
        paragraphs: [
          "To make Jellopages a complete publishing platform rather than a toy demo, the creator dashboard connects directly to growth integrations (Facebook Pixel, Lead Generation Forms, and AI Customer Support) alongside in-flow domain search, availability check, and purchase.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/landing-page.mp4",
            alt: "Completed Jellopages generated landing page and editor walkthrough",
            caption:
              "Generated Output and Publishing Flow: reviewing, refining, and preparing the landing page for a custom domain.",
            aspect: "16/9",
          },
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectCaseStudy {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
