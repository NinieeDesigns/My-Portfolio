export interface MediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  aspect?: "16/10" | "16/9" | "4/3";
}

export type CaseStudyIconName =
  | "layers"
  | "shield"
  | "search"
  | "bell"
  | "smartphone"
  | "sliders"
  | "sparkles"
  | "utensils"
  | "check"
  | "compass"
  | "map"
  | "lock"
  | "layout"
  | "message"
  | "globe";

export interface CaseStudyRow {
  index?: string;
  icon: CaseStudyIconName;
  color: string;
  title: string;
  detail: string;
}

export interface TapedQuote {
  label: string;
  text: string;
  bg: string;
  ink: string;
  tilt?: number;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCollaborator {
  name: string;
  role: string;
  href: string;
}

export interface CaseStudySection {
  id: string;
  tocLabel: string;
  title: string;
  paragraphs: string[];
  rows?: CaseStudyRow[];
  tapedQuotes?: TapedQuote[];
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
  year: string;
  status: string;
  platform: string;
  collaborators?: ProjectCollaborator[];
  links?: ProjectLink[];
  linksNote?: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  landingImage: string;
  landingWidth: number;
  landingHeight: number;
  landingAlt: string;
  summary: string;
  openingHook: string[];
  challenge: string;
  outcome: string;
  outcomePoints: string[];
  learnings: string[];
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
    subtitle:
      "Organizing live surveillance, AI alerts, and field reporting into three calm workspaces.",
    landingShortDescription:
      "AI-powered security platform for monitoring environments, managing operations, and identifying potential threats.",
    company: "Avzdax",
    role: "Product Design Lead",
    year: "2025",
    status: "Enterprise platform",
    platform: "Web and mobile",
    links: [
      {
        label: "Request a demo",
        href: "https://www.avzdax.com/contact",
      },
    ],
    linksNote: "Private enterprise product. Available by demo request.",
    cover: "/media/teletraan/cover-hd.jpg",
    coverWidth: 1152,
    coverHeight: 864,
    coverAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    landingImage: "/media/teletraan/cover-hd.jpg",
    landingWidth: 1152,
    landingHeight: 864,
    landingAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    summary:
      "Organizing live surveillance, AI threat alerts, people analytics, and multi-branch oversight into three focused security workspaces.",
    openingHook: [
      "Most CCTV software gives you a silent grid of video feeds. When something happens across ten bank branches, operators end up scrubbing recordings and chasing updates across calls.",
      "At Avzdax, there were almost no comparable AI security tools to reference. I built the flow structure from scratch, testing ideas until dense operations felt calm.",
    ],
    challenge:
      "Combine live feeds, AI alerts, behavior search, and field reporting without overwhelming operators or exposing internal investigations.",
    outcome:
      "Split the platform into three role-scoped workspaces so headquarters, branches, and field staff only see what their job requires.",
    outcomePoints: [
      "Demoed to major banks, the Airport Association, NIMSI, and other enterprise teams.",
      "Separated headquarters oversight, branch monitoring, and field reporting into three focused interfaces.",
      "Turned live alerts and camera feeds into a scannable daily workflow.",
    ],
    learnings: [
      "With few reference products to lean on, mapping the operator’s real day beat chasing clever visuals.",
      "Giving each role its own door made a heavy security platform feel readable immediately.",
    ],
    sections: [
      {
        id: "workspaces",
        tocLabel: "Three workspaces",
        title: "Three workspaces instead of one crowded console",
        paragraphs: [
          "Putting admins, branch operators, and guards inside one screen buried everyone under controls they never touched. We split Teletraan by real responsibility.",
        ],
        rows: [
          {
            icon: "layers",
            color: "#d99bff",
            title: "Main and Branch Dashboard",
            detail:
              "Daily operator view for live feeds, recorded footage, People Analytics, alerts, and SOUNDWAVE reports.",
          },
          {
            icon: "shield",
            color: "#7dd3fc",
            title: "Organization Dashboard",
            detail:
              "Headquarters view for managing branches, provisioning staff, and tracking threat activity across locations.",
          },
          {
            icon: "smartphone",
            color: "#facc15",
            title: "Teletraan Mobile App",
            detail:
              "Focused field reporting with text, voice notes, photos, and editable location checks.",
          },
        ],
        tapedQuotes: [
          {
            label: "Core solution",
            text: "Instead of cramming headquarters, branches, and guards into one heavy console, Teletraan splits into three focused workspaces matched to each person’s role.",
            bg: "#6e2282",
            ink: "#ffffff",
            tilt: -0.7,
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/dashboard.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan main overview dashboard showing security status, active cameras, operations timeline, and live feeds",
            caption: "Main dashboard with live camera health and daily threat timeline.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "analytics",
        tocLabel: "People analytics",
        title: "Finding one person across dozens of feeds",
        paragraphs: [
          "People Analytics filters sightings by face, camera zone, and behavior highlights like loitering or restricted entry, so investigations start from clues instead of blind rewinding.",
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/people-analytics.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan People Analytics view showing sightings count, behavior highlights, and recent sightings list",
            caption: "People Analytics filtered by sightings and behavior highlights.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/teletraan/smart-search-popup.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan smart search and quick alert popup inspection UI",
            caption: "Smart Search filtering people, alerts, and camera zones.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "alerts",
        tocLabel: "Alert triage",
        title: "Triaging threats without losing the room",
        paragraphs: [
          "A single alert popup keeps active cameras visible during inspection. When several alerts hit at once, a clean queue stops modals from piling over each other.",
        ],
        media: [
          {
            type: "video",
            src: "/media/teletraan/alert-popup.mp4",
            alt: "Interactive alert popup workflow video",
            caption: "Inspecting a live alert without leaving active camera feeds.",
            aspect: "16/9",
          },
          {
            type: "video",
            src: "/media/teletraan/multiple-alert.mp4",
            alt: "Handling multiple simultaneous security alerts",
            caption: "Reviewing multiple branch alerts in a single queue.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "mobile",
        tocLabel: "Field reporting",
        title: "Field reporting with a clear privacy wall",
        paragraphs: [
          "On mobile, one primary action leads the screen: Report Observation. Staff attach notes, voice clips, or photos and verify their location, while internal escalation stays inside SOUNDWAVE for authorized operators.",
        ],
        media: [
          {
            type: "video",
            src: "/media/teletraan/mobile-app.mp4",
            alt: "Teletraan mobile app observation reporting walkthrough",
            caption: "Mobile observation reporting and location check.",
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
    subtitle:
      "Turning daily nutrition, budget, and pantry habits into a wellness app people can live with.",
    landingShortDescription:
      "AI-powered health and wellness app combining personalized nutrition, fitness tracking, and community circles.",
    company: "Kulawise",
    role: "Founding Product Designer",
    year: "2025",
    status: "Live on stores",
    platform: "iOS and Android",
    collaborators: [
      {
        name: "Wisdom Umanah",
        role: "Collaborator",
        href: "https://www.linkedin.com/in/wisdomumanah/",
      },
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/kulawise/id6761377214",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.kulawise.app",
      },
    ],
    cover: "/media/kulawise/cover-hd.jpg",
    coverWidth: 1152,
    coverHeight: 864,
    coverAlt: "Kulawise mobile app screens showing onboarding goal summary, home dashboard, and activity log",
    landingImage: "/media/kulawise/cover-hd.jpg",
    landingWidth: 1152,
    landingHeight: 864,
    landingAlt: "Kulawise mobile app screens showing onboarding goal summary, home dashboard, and activity log",
    summary:
      "Designing personalized onboarding, AI meal planning, pantry-aware cooking, and trustworthy daily health tracking for a shipped wellness app.",
    openingHook: [
      "Most health apps feel like rigid spreadsheets that ignore what is in your kitchen or what you can spend this week.",
      "Kulawise ties personal goals, meal ideas, pantry items, and daily activity into one calm mobile habit.",
    ],
    challenge:
      "Keep setup meaningful, make meal suggestions realistic for everyday cooking, and stop accidental taps from ruining daily logs.",
    outcome:
      "Shipped live on the App Store and Google Play with clear onboarding, pantry-aware meal planning, and plainspoken safety checks.",
    outcomePoints: [
      "Connected onboarding answers directly to a clear daily target summary.",
      "Separated instant meal ideas from full 30-day plans so choices stay unmistakable.",
      "Added plain fasting confirmations and pantry toggles grounded in everyday routines.",
    ],
    learnings: [
      "Small pieces of UX writing prevent bad data better than extra settings.",
      "Keeping explored concepts separate from shipped flows kept version one sharp.",
    ],
    sections: [
      {
        id: "onboarding",
        tocLabel: "Onboarding",
        title: "Onboarding that earns every question",
        paragraphs: [
          "Weight, height, body goals (Wise Lean, Chubby, Bulky), food preferences, and budget all feed directly into a single summary card showing weekly pace and daily calorie target.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise onboarding screens for weight ruler, height slider, and personalized target summary",
            caption: "Weight, height, and goal screens leading into a daily target.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "meal-planning",
        tocLabel: "Meal planning",
        title: "Quick ideas versus a 30-day plan",
        paragraphs: [
          "People either wanted one dinner idea right now or a structured month ahead. We split those paths clearly and linked meal ideas to what is already at home.",
        ],
        rows: [
          {
            icon: "sparkles",
            color: "#67e8f9",
            title: "Generate Recommendation",
            detail: "Fast single-meal suggestions without committing to a schedule.",
          },
          {
            icon: "layout",
            color: "#93c5fd",
            title: "30-day Plan",
            detail: "Structured monthly plan clearly separated from quick ideas.",
          },
          {
            icon: "utensils",
            color: "#facc15",
            title: "Pantry Matching",
            detail: "Toggle to generate meals from ingredients already in the kitchen.",
          },
          {
            icon: "compass",
            color: "#c4b5fd",
            title: "Menu Scan (explored concept)",
            detail: "An eight-second restaurant menu scan idea surfacing top three matches.",
          },
        ],
        tapedQuotes: [
          {
            label: "Core solution",
            text: "Every onboarding answer shapes a realistic daily target, while pantry matching turns ingredients already at home into meals people actually cook.",
            bg: "#00c3d0",
            ink: "#141414",
            tilt: 0.6,
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/pantry.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise pantry and grocery management UI screens",
            caption: "Pantry matching turns kitchen ingredients into meal ideas.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "logging",
        tocLabel: "Daily logging",
        title: "Microcopy that prevents accidental logs",
        paragraphs: [
          "Inside Activities, Fasted Today locks once meals are logged. With zero meals logged, tapping it asks “You mean you didn’t eat at all today?” with two plain choices (“I did” and “I did not”) to prevent accidental logs.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/activity-food-logging.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise activity log, calorie intake ring, and meal logging interface",
            caption: "Daily calories, macros, gym check-in, and fasting log.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "ecosystem",
        tocLabel: "Ecosystem & story",
        title: "Product modules and App Store story",
        paragraphs: [
          "Alongside core flows, I collaborated on connected screens, Kula Circles, Family Plus, and App Store launch creatives built around Gym Check-in, Meal Recommendations, and Meal Logging.",
        ],
        media: [
          {
            type: "video",
            src: "/media/kulawise/collaborated-ui.mp4",
            alt: "Walkthrough of collaborated UI modules in Kulawise",
            caption: "Connected mobile flows designed across the Kulawise app.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/kulawise/social-creatives.jpg",
            width: 2151,
            height: 860,
            alt: "Kulawise App Store and social feature presentation creatives",
            caption: "Launch and App Store visuals built around everyday habits.",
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
    subtitle:
      "Global food discovery, hands-free cooking guidance, and live kitchen battles.",
    landingShortDescription:
      "A global cooking community for discovering recipes, sharing food, and exploring AI-assisted cooking.",
    company: "Fuudi",
    role: "Product Designer (Contract)",
    year: "2026",
    status: "Design concept (not yet built)",
    platform: "iOS and Android",
    cover: "/media/fuudi/cover.jpg",
    coverWidth: 1189,
    coverHeight: 876,
    coverAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    landingImage: "/media/fuudi/cover.jpg",
    landingWidth: 1189,
    landingHeight: 876,
    landingAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    summary:
      "Contract mobile product design for a North American cooking audience, pairing 146+ global cuisines with AI cooking mode and live battles.",
    openingHook: [
      "Designed on contract for a North American cooking audience. Saving recipe clips takes one tap, yet cooking from a fast video with messy hands is frustrating.",
      "Fuudi brings global discovery, step-by-step guidance, and social cooking into one thumb-friendly app.",
    ],
    challenge:
      "Shift smoothly between energetic short-form food discovery and calm, readable instructions you can follow next to a stove.",
    outcome:
      "Delivered a complete mobile product design and interactive prototype. The product has not yet been built.",
    outcomePoints: [
      "Designed a dark photography-first feed paired with an interactive country map across 146+ cuisines.",
      "Created a hands-free AI Cooking Mode with scalable servings, shopping lists, voice prompts, and per-step timers.",
      "Added cuisine group chats, creator profiles, and split-screen live cooking battles.",
    ],
    learnings: [
      "Browsing and cooking need different tempos: bold visuals in the feed, big calm targets in cooking mode.",
    ],
    sections: [
      {
        id: "discovery",
        tocLabel: "Discovery",
        title: "Visual discovery across 146+ cuisines",
        paragraphs: [
          "Short onboarding drops users straight into food photography and video clips on a dark, thumb-friendly canvas.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi authentication and onboarding screens",
            caption: "Quick cuisine onboarding straight into the recipe feed.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/home-page-bold.mp4",
            alt: "Fuudi animated home feed prototype",
            caption: "Thumb-friendly home feed motion and quick saves.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "cooking-mode",
        tocLabel: "AI cooking mode",
        title: "From watching a clip to cooking step by step",
        paragraphs: [
          "Recipe screens stay structured and scannable, then switch into guided cooking mode once you pick up a pan.",
        ],
        rows: [
          {
            icon: "globe",
            color: "#fdba74",
            title: "Country Map",
            detail: "Explore regional dishes visually across more than 146 countries.",
          },
          {
            icon: "utensils",
            color: "#facc15",
            title: "Structured Recipe View",
            detail: "Scalable servings, Ingredients, Shorts, Tips, and one-tap shopping lists.",
          },
          {
            icon: "sparkles",
            color: "#93c5fd",
            title: "AI Cooking Mode",
            detail: "Floating or full-screen guidance with voice prompts and per-step timers.",
          },
        ],
        tapedQuotes: [
          {
            label: "Core solution",
            text: "Fuudi pairs an energetic visual feed for exploring 146+ cuisines with a calm, hands-free AI cooking mode built for real kitchen pace.",
            bg: "#ff8d28",
            ink: "#141414",
            tilt: -0.6,
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/home-recipe-view.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi home feed, recipe detail screen, and Explore Map view",
            caption: "Recipe detail alongside the interactive country map.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/recipe-viewed.mp4",
            alt: "Interactive recipe detail and cooking flow prototype",
            caption: "Moving through ingredients, shorts, and step-by-step cooking.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "community",
        tocLabel: "Live & community",
        title: "Turning home cooking into a live event",
        paragraphs: [
          "Cuisine groups keep conversations going after dinner, while split-screen live cooking battles pair two cooks with real-time reactions and voting.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/community.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi community groups and chat screens",
            caption: "Cuisine groups and chat for sharing dishes and tips.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/live-and-social.mp4",
            alt: "Fuudi live streaming and cooking battle interface prototype",
            caption: "Split-screen live cooking battle with reactions and voting.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/fuudi/profile-analytics.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi creator profile and recipe engagement analytics",
            caption: "Creator profile and saved recipe engagement.",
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
    subtitle:
      "Map-first land discovery with honest verification badges and spam-free inspections.",
    landingShortDescription:
      "A land discovery platform for exploring property listings, checking details, and booking inspections.",
    company: "Landrush",
    role: "Product Designer",
    year: "2026",
    status: "MVP design (not yet built)",
    platform: "Mobile app",
    cover: "/media/landrush/cover.jpg",
    coverWidth: 1189,
    coverHeight: 1080,
    coverAlt: "Landrush mobile app cover showing splash screen, onboarding map arcs, and home land listings",
    landingImage: "/media/landrush/cover.jpg",
    landingWidth: 1189,
    landingHeight: 1080,
    landingAlt: "Landrush mobile app cover showing splash screen, onboarding map arcs, and home land listings",
    summary:
      "Designing a lean, map-first land discovery and inspection booking MVP focused on honest status badges and private contact reveal.",
    openingHook: [
      "Finding land usually means scattered listings, unclear documents, and spam calls the moment an owner’s phone number goes public.",
      "Landrush trims version one down to clean map browsing, clear document states, and real inspection booking.",
    ],
    challenge:
      "Build buyer trust and protect listers from spam inside a lean first release without overpromising full legal verification.",
    outcome:
      "Designed a focused mobile MVP for discovery, listings, and inspection booking. The product has not yet been built.",
    outcomePoints: [
      "Separated buyer and lister onboarding so each role sees the right home screen right away.",
      "Replaced vague trust labels with two honest states: Unverified or Document Uploaded.",
      "Protected lister privacy by revealing contact details only after an inspection slot is confirmed.",
    ],
    learnings: [
      "Honest labels build more trust than overbuilt promises. Calling a listing Document Uploaded sets accurate expectations.",
    ],
    sections: [
      {
        id: "discovery",
        tocLabel: "Map discovery",
        title: "Map-first browsing with clear roles",
        paragraphs: [
          "Onboarding tailors entry for viewers and land listers. Inside the app, buyers switch smoothly between listing cards and color-coded map pins for Buy, Lease, and Distress sale plots.",
        ],
        media: [
          {
            type: "image",
            src: "/media/landrush/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush authentication and onboarding screens",
            caption: "Role-based onboarding for buyers and land listers.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/home-map-search.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush home listing cards, farmland detail view, and interactive map pins",
            caption: "Switching between land cards, plot details, and map pins.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "trust",
        tocLabel: "Trust & booking",
        title: "Honest badges and spam-free inspections",
        paragraphs: [
          "Every decision around uploading, badges, and booking focuses on reducing guesswork for buyers and noise for owners.",
        ],
        rows: [
          {
            icon: "map",
            color: "#86efac",
            title: "Simple Listing Creation",
            detail: "Straightforward form for plot details, photos, location picker, and documents.",
          },
          {
            icon: "shield",
            color: "#facc15",
            title: "Honest Status Badges",
            detail: "Plain two-state indicators showing Unverified or Document Uploaded.",
          },
          {
            icon: "lock",
            color: "#67e8f9",
            title: "Post-Booking Contact Reveal",
            detail: "Phone and contact details appear only after a viewer confirms an inspection.",
          },
        ],
        tapedQuotes: [
          {
            label: "Core solution",
            text: "Instead of overpromising full verification in version one, Landrush pairs honest document badges with private owner contacts revealed only after an inspection is booked.",
            bg: "#34c759",
            ink: "#141414",
            tilt: -0.6,
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/landrush/popups-verification.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush popup states and verification indicator UI components",
            caption: "Clear document status badges and confirmation prompts.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/inspection-booking.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush inspection booking date and time flow",
            caption: "Booking an inspection slot before revealing lister contact.",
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
    subtitle:
      "A guided AI landing page builder from first brand choice to custom domain.",
    landingShortDescription:
      "An AI-powered landing page builder for creating, customizing, and publishing websites.",
    company: "Jellosite",
    role: "UI/UX Designer (Contract)",
    year: "2025",
    status: "Product redesign",
    platform: "Web application",
    cover: "/media/jellopages/cover.jpg",
    coverWidth: 1480,
    coverHeight: 970,
    coverAlt: "Jellopages multi-step setup showing Visual Identity and Layout and Structure selection",
    landingImage: "/media/jellopages/cover.jpg",
    landingWidth: 1480,
    landingHeight: 970,
    landingAlt: "Jellopages multi-step setup showing Visual Identity and Layout and Structure selection",
    summary:
      "Redesigning onboarding, template discovery, conversational AI editing, and publishing flows for Jellopages at Jellosite.",
    openingHook: [
      "Founders want a branded landing page live today, not a blank canvas of nested boxes. Basic AI generators swing too far and leave users stuck after one generic draft.",
      "Following a UX audit at Jellosite, I redesigned the flow to capture brand direction visually before AI generates the page.",
    ],
    challenge:
      "Give non-technical teams fast AI generation with real visual control, plain-language editing, and a clean path to publish.",
    outcome:
      "Restructured Jellopages into a guided four-step setup paired with template switching, conversational edits, and unified publishing flows.",
    outcomePoints: [
      "Replaced a blank prompt box with a visual four-step onboarding flow.",
      "Placed template selection in both onboarding and the dashboard so users can switch directions later.",
      "Designed clear loading feedback, tool connection states, and domain selection flows inside one workspace.",
    ],
    learnings: [
      "Letting people point at a layout structure saves far more time than asking them to describe design taste in text.",
    ],
    sections: [
      {
        id: "setup",
        tocLabel: "Guided setup",
        title: "Capturing brand taste before AI builds a draft",
        paragraphs: [
          "Setup breaks brand direction into four quick visual steps. Template switching also lives inside the main dashboard so users never have to start over.",
        ],
        rows: [
          {
            index: "01",
            icon: "message",
            color: "#93c5fd",
            title: "Brand Essentials",
            detail: "Captures the business offer, audience, and main page goal.",
          },
          {
            index: "02",
            icon: "sliders",
            color: "#facc15",
            title: "Visual Identity",
            detail: "Logo upload, brand colors, and visual direction before generation.",
          },
          {
            index: "03",
            icon: "layout",
            color: "#c4b5fd",
            title: "Layout and Structure",
            detail: "Visual picker with Z-pattern, F-pattern, Cards, Alternating, and Asymmetrical layouts.",
          },
          {
            index: "04",
            icon: "check",
            color: "#67e8f9",
            title: "Review and Generate",
            detail: "Quick check of every choice before AI builds the draft.",
          },
        ],
        tapedQuotes: [
          {
            label: "Core solution",
            text: "Four quick visual setup steps capture brand identity and layout structure upfront, so AI starts from real taste instead of a blank prompt box.",
            bg: "#2845d6",
            ink: "#ffffff",
            tilt: 0.6,
          },
        ],
      },
      {
        id: "editing",
        tocLabel: "AI editing",
        title: "Conversational edits with honest loading states",
        paragraphs: [
          "Drawing inspiration from Lovable, users describe page updates in plain language while clear generation feedback shows progress during assembly.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/generating-screen.mp4",
            alt: "Jellopages AI landing page generation loading and preview state",
            caption: "Live generation feedback while the page builds.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "publishing",
        tocLabel: "Publishing flow",
        title: "From draft to published page in one flow",
        paragraphs: [
          "The dashboard brings connection flows for Facebook Pixel, Lead Generation Forms, and AI Customer Support alongside domain search and purchase screens.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/landing-page.mp4",
            alt: "Completed Jellopages generated landing page and editor walkthrough",
            caption: "Reviewing and refining the generated landing page.",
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
