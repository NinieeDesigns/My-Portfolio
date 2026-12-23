export interface MediaItem {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  aspect?: "16/10" | "16/9" | "4/3";
}

export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudySection {
  id: string;
  tocLabel: string;
  title: string;
  paragraphs: string[];
  pullQuote?: string;
  decisions?: CaseStudyDecision[];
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
  openingHook: string[];
  roleSummary: string;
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
    timeline: "2025 to present",
    status: "Active platform",
    platform: "Web dashboards and mobile app",
    cover: "/media/teletraan/cover.jpg",
    coverWidth: 530,
    coverHeight: 398,
    coverAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    landingImage: "/media/teletraan/cover.jpg",
    landingWidth: 530,
    landingHeight: 398,
    landingAlt: "Teletraan security camera monitoring dashboard displayed on a laptop",
    summary:
      "Organizing live surveillance, AI threat alerts, people analytics, and multi-branch oversight into three focused security workspaces.",
    openingHook: [
      "Open a typical local CCTV app and you get a wall of silent video boxes. You can watch a room, rewind a clip, and not much else.",
      "Now picture a bank with ten branches. Security operators have to spot unusual behavior across dozens of cameras, track someone who walked past three different exits, review recorded footage, and read reports sent by guards on the ground.",
      "At Avzdax, Teletraan was built to bring all of that into one operational platform. The catch was simple to state and hard to design: there were almost no public products doing this kind of AI security work to learn from.",
      "I had to build the structure mostly from scratch by drafting user flows, testing ideas repeatedly, and trying to think like the person watching the screen during a real incident.",
    ],
    roleSummary:
      "As Product Design Lead, I shaped the architecture, user flows, alert states, and interface system across the Main and Branch Dashboard, the Organization Dashboard, and the Teletraan Mobile App.",
    challenge:
      "Standard CCTV tools only show passive camera grids. Teletraan needed live monitoring, AI detection, face and behavior search, multi-branch administration, and field reporting without drowning operators in crowded panels or giving staff access to internal investigations.",
    outcome:
      "We separated the platform into three distinct workspaces matched to operational responsibility, so headquarters admins, branch operators, and field personnel each see only what their job requires.",
    outcomePoints: [
      "Separated headquarters oversight, branch monitoring, and field reporting into three purpose-built interfaces instead of one crowded console.",
      "Gave branch operators a clear path from live alert popup to recorded footage and People Analytics without losing sight of active cameras.",
      "Enforced strict role boundaries around account provisioning and field report visibility through the SOUNDWAVE Reports Inbox.",
    ],
    learnings: [
      "Designing a product without familiar reference apps forces you to stay close to the actual sequence of a user’s day. Every time a screen started feeling clever, mapping the real flow exposed where an operator would hesitate or miss an alert.",
      "The biggest win was subtraction. Giving headquarters, branches, and field staff separate doors made a dense security platform feel readable instead of intimidating.",
    ],
    sections: [
      {
        id: "passive-grids",
        tocLabel: "Why CCTV breaks",
        title: "Why passive grids break down under pressure",
        paragraphs: [
          "Most surveillance software stops at showing feeds. When something goes wrong, the real work happens outside the grid: someone scrubs through old footage, calls another branch, and pastes updates into a chat thread.",
          "Teletraan sits closer to a bulk operational tool than a video viewer. It combines live camera feeds, recorded footage investigation, automated threat alerts, people analytics, device monitoring, and field intelligence reporting inside one system.",
          "The hard part was not putting all of those features in the navigation bar. It was keeping the workspace calm enough that an operator could tell what matters right now in two seconds.",
        ],
        callouts: [
          { label: "Core workspaces", value: "Three environments" },
          { label: "Monitoring scope", value: "Live, recorded, and AI" },
          { label: "Field inbox", value: "SOUNDWAVE reports" },
        ],
      },
      {
        id: "architecture",
        tocLabel: "Three workspaces",
        title: "Splitting one heavy tool into three role-scoped workspaces",
        paragraphs: [
          "Putting an executive bank admin, a branch operator, and a security guard inside the same interface would have buried every one of them under irrelevant controls. Instead, we split Teletraan along real operational boundaries.",
          "Personnel accounts are provisioned strictly by their organization, never through public self-signup. Every account carries a clear lifecycle state: Active, Pending, Suspended, or Deactivated.",
        ],
        decisions: [
          {
            title: "Main and Branch Dashboard",
            detail:
              "The daily workspace for branch operators. It brings together live surveillance feeds, recorded footage review, People Analytics, real-time alerts, the alert log, device status, and the SOUNDWAVE Reports Inbox.",
          },
          {
            title: "Organization Dashboard",
            detail:
              "Built for headquarters oversight across multiple locations, such as ten branches under one bank. Admins manage branches, provision personnel, assign locations, and monitor threat patterns across the whole network.",
          },
          {
            title: "Teletraan Mobile App",
            detail:
              "Focused on field personnel who spot something unusual away from a desk. Staff capture structured observations with text, voice, photo, audio, and location data without carrying desktop complexity onto a phone.",
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/dashboard.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan main overview dashboard showing security status, active cameras, operations timeline, and live feeds",
            caption:
              "Main overview bringing active camera health (20 of 24), operations timeline, threat breakdown, and live feeds into a single glanceable view.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "analytics",
        tocLabel: "People analytics",
        title: "Finding one person across dozens of feeds",
        paragraphs: [
          "Watching every camera at once does not scale. When an incident happens, operators need to narrow down who was where, what they were doing, and which camera caught them.",
          "People Analytics organizes detections by face, appearance, camera location, alert history, and behavior highlights such as loitering, running, restricted entry, and crowd detection. From any result, Smart Search lets operators jump straight into matching footage instead of scrubbing blind.",
        ],
        media: [
          {
            type: "image",
            src: "/media/teletraan/people-analytics.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan People Analytics view showing sightings count, behavior highlights, and recent sightings list",
            caption:
              "People Analytics groups sightings by behavior highlights, camera location, and alert history so investigations start from filtered clues.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/teletraan/smart-search-popup.jpg",
            width: 1189,
            height: 879,
            alt: "Teletraan smart search and quick alert popup inspection UI",
            caption:
              "Smart Search cross-filters people, alerts, and camera locations without kicking operators out of their current context.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "alerts",
        tocLabel: "Alert triage",
        title: "Triaging threats without losing sight of the room",
        paragraphs: [
          "Real incidents rarely arrive one at a time. A single triggered threat needs immediate inspection without blanking out the rest of the floor, and a busy shift can produce several alerts within minutes.",
          "I designed the alert popup for fast single-event review and paired it with a multi-alert queue so concurrent branch alerts stack cleanly instead of competing for attention across overlapping modals.",
        ],
        media: [
          {
            type: "video",
            src: "/media/teletraan/alert-popup.mp4",
            alt: "Interactive alert popup workflow video",
            caption:
              "Single alert popup: inspecting a triggered threat event and acting on it while active camera context stays close.",
            aspect: "16/9",
          },
          {
            type: "video",
            src: "/media/teletraan/multiple-alert.mp4",
            alt: "Handling multiple simultaneous security alerts",
            caption:
              "Multi-alert queue: stepping through concurrent alerts across a branch without losing track of what is still open.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "mobile",
        tocLabel: "Field reporting",
        title: "Field reporting built around a deliberate privacy wall",
        paragraphs: [
          "The mobile app does not try to shrink the dashboard onto a phone. It centers on one main action, Report Observation, guided with quick prompts for text descriptions, voice notes, photos, or audio clips alongside auto-detected location that the reporter can verify and edit before sending.",
          "Just as important is what the mobile app refuses to show. Once an observation is sent, the reporter can see their submission history inside My Reports, while internal escalation, review status, and follow-up stay restricted to authorized operators inside the SOUNDWAVE Reports Inbox.",
        ],
        pullQuote:
          "“Field staff can confirm what they reported. Internal escalation stays inside the SOUNDWAVE inbox for authorized operators.”",
        media: [
          {
            type: "video",
            src: "/media/teletraan/mobile-app.mp4",
            alt: "Teletraan mobile app observation reporting walkthrough",
            caption:
              "Teletraan mobile flow: capturing a field observation, verifying location, and confirming submission.",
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
    timeline: "May 2025 to 2026",
    status: "Shipped and live",
    platform: "iOS and Android mobile app",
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
    openingHook: [
      "Most health apps ask you to behave like a spreadsheet. Weigh every gram, log every snack, and try to keep up with generic meal plans that ignore what is actually sitting in your kitchen or what you can afford this week.",
      "AI chat wrappers swing to the opposite extreme. They give fast suggestions with no memory of your daily calories, your workout check-ins, or your habits.",
      "Kulawise was built to live in the middle as an everyday health and wellness app combining personalized nutrition, fitness tracking, behavioral nudges, and social accountability.",
    ],
    roleSummary:
      "As Founding Product Designer, I worked across onboarding, Kula AI interactions, smart meal planning, pantry matching, activity logging, UX writing, design system components, and App Store storytelling for a live mobile app. Where a feature was explored as a concept rather than shipped, it is noted clearly below.",
    challenge:
      "Health routines fall apart when setup feels intrusive, AI suggestions feel unrealistic for home cooking or budgets, and one accidental tap corrupts a whole day of tracking.",
    outcome:
      "Shipped a live mobile product grounded in clear personalization, unmistakable distinctions between quick suggestions and 30-day plans, pantry-aware meals, and plainspoken safety checks in daily logging.",
    outcomePoints: [
      "Built an onboarding flow where every body, diet, and budget input directly feeds an immediate daily target summary.",
      "Separated instant meal recommendations from structured 30-day plans so users never commit by accident.",
      "Added explicit fasting confirmation rules and pantry toggles to keep daily AI suggestions grounded in real life.",
    ],
    learnings: [
      "In health software, tiny copy decisions carry as much weight as visual polish. One clear question before logging a fast prevents a day of misleading data far better than an extra settings toggle.",
      "It also helped to stay honest about what belongs in version one versus what stays an explored idea. Separating shipped flows from concepts like menu video scanning kept the product focused and easier to build.",
    ],
    sections: [
      {
        id: "onboarding",
        tocLabel: "Onboarding",
        title: "Onboarding that earns every question it asks",
        paragraphs: [
          "Nobody enjoys a long sign-up quiz that disappears into a generic home screen. Every input in Kulawise onboarding was framed around what Kula AI needs to build a useful plan: weight, height, target goal, TDEE calculations, body-goal categories (Wise Lean, Chubby, Bulky), dietary preferences, and food budget considerations.",
          "The final card closes the loop immediately. Before asking users to do anything else, it shows their weekly pace, daily calorie deficit or surplus, and daily target so the reason behind every question is visible right away.",
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise onboarding screens for weight ruler, height slider, and personalized target summary",
            caption:
              "Personalized onboarding pairing tactile weight and height pickers with an immediate calorie and pace summary.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "meal-planning",
        tocLabel: "Meal planning",
        title: "Separating quick ideas from a 30-day commitment",
        paragraphs: [
          "When we looked at how people ask an AI coach for food help, two very different moments showed up. Sometimes you just want one dinner idea right now. Other times you want a full structured schedule for the month.",
          "Putting both behind the same button created confusion, so we separated Generate Recommendation from 30-day Plan. Inside Pantry and Grocery Management, a dedicated toggle lets Kula AI build meals around ingredients already at home rather than inventing a new shopping list every night.",
        ],
        decisions: [
          {
            title: "Shipped: Pantry-aware meal planning",
            detail:
              "Users toggle whether Kula AI should draw from saved kitchen ingredients first, turning pantry inventory directly into practical suggestions.",
          },
          {
            title: "Explored concept: Menu video scanning",
            detail:
              "We explored an eight-second restaurant menu video scan where Kula AI reads the options and highlights the top three matches for the user’s goal. It stayed documented as a concept exploration rather than a shipped flow.",
          },
        ],
        media: [
          {
            type: "image",
            src: "/media/kulawise/pantry.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise pantry and grocery management UI screens",
            caption:
              "Pantry and grocery management connecting what is already in the kitchen directly to AI meal generation.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "logging",
        tocLabel: "Daily logging",
        title: "Microcopy that stops accidental data before it happens",
        paragraphs: [
          "Daily health logs get messy fast when buttons accept contradictory states. Inside Activities, the Fasted Today action follows two strict rules rather than trusting a single tap blindly.",
          "If the user has already logged meals for the day, Fasted Today is disabled. If zero meals are logged and they tap it, the app pauses and asks a plain question with two clear answers before recording the fast.",
        ],
        pullQuote:
          "“You mean you didn’t eat at all today?” with two plain choices: “I did” and “I did not.”",
        media: [
          {
            type: "image",
            src: "/media/kulawise/activity-food-logging.jpg",
            width: 1189,
            height: 876,
            alt: "Kulawise activity log, calorie intake ring, and meal logging interface",
            caption:
              "Activity and food logging combining calorie intake rings, macros, steps, gym check-ins, and safeguarded fasting states.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "ecosystem",
        tocLabel: "Ecosystem & story",
        title: "Extending the product into community, pricing, and App Store story",
        paragraphs: [
          "Beyond individual screens, I collaborated on additional UI modules and worked across the wider Kulawise ecosystem: Kula Circles for accountability, Family Plus, Health Credits, and early pricing discussions comparing $7 and $10 monthly plans against $70 and $100 annual tiers.",
          "I also planned App Store feature creatives centered on real everyday actions, spotlighting Gym Check-in, Meal Recommendations, and Meal Logging so first-time visitors immediately see what the app helps them do.",
        ],
        media: [
          {
            type: "video",
            src: "/media/kulawise/collaborated-ui.mp4",
            alt: "Walkthrough of collaborated UI modules in Kulawise",
            caption:
              "Collaborated UI and prototype walkthroughs spanning connected flows across the Kulawise mobile app.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/kulawise/social-creatives.jpg",
            width: 2151,
            height: 860,
            alt: "Kulawise App Store and social feature presentation creatives",
            caption:
              "App Store and social presentation frames highlighting Gym Check-in, meal recommendations, and daily logging.",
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
      "Bridging global food discovery, hands-free AI cooking guidance, and live kitchen battles.",
    landingShortDescription:
      "A global cooking community for discovering recipes, sharing food, and exploring AI-assisted cooking.",
    company: "Personal Project",
    role: "UI/UX Designer",
    timeline: "2024 to 2025",
    status: "Concept and prototype",
    platform: "iOS and Android mobile app",
    cover: "/media/fuudi/cover.jpg",
    coverWidth: 1189,
    coverHeight: 876,
    coverAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    landingImage: "/media/fuudi/cover.jpg",
    landingWidth: 1189,
    landingHeight: 876,
    landingAlt: "Fuudi mobile app cover showing global recipe discovery and Cheesy tteokbokki recipe details",
    summary:
      "A mobile-first cooking platform pairing recipes from 146+ countries with hands-free AI guidance, community groups, and live split-screen cooking battles.",
    openingHook: [
      "Saving a recipe video takes one tap. Actually cooking from it is a different story.",
      "Your hands are covered in oil, the clip moves too fast, and you end up scrubbing back ten seconds over and over while a pan heats up on the stove. Traditional recipe blogs solve the pacing problem, only to bury ingredients beneath three screens of text.",
      "Fuudi started from one question: what happens if food discovery, step-by-step AI guidance, and social cooking live inside one thumb-friendly mobile experience?",
    ],
    roleSummary:
      "I designed the end-to-end visual system, discovery feed, interactive country exploration, recipe and AI Cooking Mode flows, community chat, creator analytics, and live cooking battle prototypes.",
    challenge:
      "Short-form food videos are fun to watch but awkward to cook from, while recipe databases feel quiet and solitary. Fuudi needed to shift smoothly from high-energy discovery into calm, readable kitchen instructions.",
    outcome:
      "Created a cohesive mobile concept and interactive prototype spanning 146+ country cuisines, per-step AI cooking timers, group communities, and live battle voting.",
    outcomePoints: [
      "Designed a dark, photography-first discovery feed paired with an interactive Country Map for browsing 146+ cuisines.",
      "Built a structured Recipe Detail and AI Cooking Mode with dynamic serving scaling, shopping list generation, voice prompts, and per-step timers.",
      "Connected solo cooking to social energy through cuisine groups, creator analytics, and split-screen live cooking battles.",
    ],
    learnings: [
      "Social feeds and stove-side instructions ask for completely different tempos. The feed can stay energetic and full-bleed, while cooking mode needs big tap targets, short lines, and timers you can hear instead of watch.",
      "Designing both sides in one prototype helped me notice when visual flair gets in the way of a practical action.",
    ],
    sections: [
      {
        id: "discovery",
        tocLabel: "Discovery",
        title: "Visual-first discovery across 146+ cuisines",
        paragraphs: [
          "Onboarding stays quick so people get straight to food rather than filling out long preference walls. Built on a focused dark canvas, photography and short videos lead every screen while navigation stays comfortably within thumb reach.",
          "Instead of locking discovery to a single search box, Fuudi lets users bounce between a vertical discovery feed, cuisine filters, and a regional country map covering 146+ countries.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi authentication and onboarding screens",
            caption:
              "Onboarding and authentication designed to capture cuisine interests quickly and drop users straight into the feed.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/home-page-bold.mp4",
            alt: "Fuudi animated home feed prototype",
            caption:
              "Home feed motion prototype showing thumb-friendly recipe browsing and quick saves.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "cooking-mode",
        tocLabel: "AI cooking mode",
        title: "From watching a dish to cooking it step by step",
        paragraphs: [
          "Every recipe screen breaks down what cooks actually need before turning on a burner: scalable servings, clean Ingredients, Watch Shorts, and Tips tabs, and one-tap shopping list generation.",
          "Tapping Start Cooking shifts the screen into AI Cooking Mode. It runs either floating or full-screen with voice and text prompts, next-step guidance, context-aware suggestions, and dedicated timer alerts per step so your hands can stay on the knife and pan.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/home-recipe-view.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi home feed, recipe detail screen, and Explore Map view",
            caption:
              "Recipe detail and interactive country map connecting visual browsing to clear prep structure.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/recipe-viewed.mp4",
            alt: "Interactive recipe detail and cooking flow prototype",
            caption:
              "Recipe interaction prototype moving through ingredients, embedded video shorts, and cooking controls.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "community",
        tocLabel: "Live & community",
        title: "Making home cooking social and live",
        paragraphs: [
          "Cooking gets better when people compare plates and share shortcuts. Fuudi adds cuisine-based communities with group chat, creator profiles with post analytics, and live streaming built around interactive play.",
          "For head-to-head fun, split-screen cooking battles pair two live cooks on one screen with real-time reaction overlays and audience voting.",
        ],
        media: [
          {
            type: "image",
            src: "/media/fuudi/community.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi community groups and chat screens",
            caption:
              "Cuisine communities and group chat for sharing attempts, substitutions, and everyday tips.",
            aspect: "4/3",
          },
          {
            type: "video",
            src: "/media/fuudi/live-and-social.mp4",
            alt: "Fuudi live streaming and cooking battle interface prototype",
            caption:
              "Live streams and split-screen cooking battles with live reaction overlays and real-time audience voting.",
            aspect: "16/9",
          },
          {
            type: "image",
            src: "/media/fuudi/profile-analytics.jpg",
            width: 1189,
            height: 876,
            alt: "Fuudi creator profile and recipe engagement analytics",
            caption:
              "Creator profile and engagement analytics tracking saved dishes, posts, and community reach.",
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
      "A lean, map-first land marketplace built around honest verification and spam-free inspections.",
    landingShortDescription:
      "A land discovery platform for exploring property listings, checking details, and booking inspections.",
    company: "MVP Product Design",
    role: "Product Designer",
    timeline: "2025",
    status: "Lean MVP",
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
      "Designing a lean, map-first land discovery and inspection booking MVP with honest document badges and decentralized Sia storage.",
    openingHook: [
      "Searching for land to buy or lease rarely feels straightforward. Listings live across scattered chats, buyers have no easy way to tell whether documents exist, and owners start fielding random calls the moment their phone number goes public.",
      "When scoping a first release for Landrush, the temptation was to design everything at once: escrow payments, full legal verification portals, and dispute tooling.",
      "Instead, we trimmed version one down to seven core MVP capabilities that help a buyer find a plot, check what has been uploaded, and book a real inspection without inviting spam.",
    ],
    roleSummary:
      "Working directly from the Landrush MVP Feature Document, I designed role-aware onboarding, map and list discovery, listing creation, Sia-backed document upload feedback, verification badges, and the inspection booking flow.",
    challenge:
      "How do you help buyers trust land listings and protect listers from spam in a lean v1, without overpromising legal verification or building complex payment rails before the marketplace proves itself?",
    outcome:
      "Delivered a focused mobile MVP centered on four core pillars: role-based Auth, Map and List Discovery, Sia-backed Listings, and post-booking contact reveal.",
    outcomePoints: [
      "Kept MVP scope tight around Must-Have core flows while explicitly deferring in-app payments and advanced legal adjudication.",
      "Replaced vague trust claims with two honest states: Unverified or Document Uploaded.",
      "Protected lister privacy by revealing contact details only after a buyer confirms an inspection date and time.",
    ],
    learnings: [
      "Honest constraints build more trust than pretend certainty. Calling a listing Document Uploaded instead of Verified respects what a version-one product can genuinely prove.",
      "Separating Must-Have from Deferred early kept every screen sharper and easier to ship.",
    ],
    sections: [
      {
        id: "scope",
        tocLabel: "MVP scope",
        title: "Cutting version one down to what actually builds trust",
        paragraphs: [
          "Early scoping drew hard lines around what belonged in launch one. Rather than burying the product under legal dashboards and checkout flows, every screen maps cleanly to a real step in getting two serious people to an inspection.",
        ],
        decisions: [
          {
            title: "Must-have core",
            detail:
              "Role-aware email or phone authentication (Viewer and Lister), map and list discovery with filters, listing creation with document upload, and date/time inspection booking.",
          },
          {
            title: "Nice-to-have polish",
            detail:
              "Offline caching for browsed listings and background upload status feedback so slow connections never stall listing creation.",
          },
          {
            title: "Explicitly deferred",
            detail:
              "In-app payment rails and advanced legal title verification were kept out of v1 so the team could validate real discovery and booking behavior first.",
          },
        ],
      },
      {
        id: "discovery",
        tocLabel: "Map discovery",
        title: "Switching cleanly between map pins and land details",
        paragraphs: [
          "Authentication separates Viewers (buyers and lessees) from Listers right from entry using email or phone sign-in. Once inside, browsing flips smoothly between clean listing cards and color-coded map pins for Buy, Lease, and Distress sale plots.",
          "Location and category filters stay close at hand so users can inspect plot size, gallery photos, land metadata, and verification state before committing to a site visit.",
        ],
        media: [
          {
            type: "image",
            src: "/media/landrush/auth-onboarding.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush authentication and onboarding screens",
            caption:
              "Onboarding and authentication tailoring entry cleanly for viewers and land listers.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/home-map-search.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush home listing cards, farmland detail view, and interactive map pins",
            caption:
              "Discovery and map search letting users switch between listing cards, plot details, and color-coded map pins.",
            aspect: "4/3",
          },
        ],
      },
      {
        id: "trust",
        tocLabel: "Trust & booking",
        title: "Honest document badges and post-booking contact reveal",
        paragraphs: [
          "Listing creation pairs a location picker with decentralized media and document storage powered by Sia, hashing uploaded files in the background so proofs stay intact without freezing the form.",
          "Because automated checking cannot replace a lawyer in version one, every listing carries one of two plain badges: Unverified or Document Uploaded. And to cut spam calls for owners, contact details stay hidden until a viewer actually picks a date, picks a time, and confirms an inspection booking.",
        ],
        pullQuote:
          "“Unverified or Document Uploaded. Contact details unlock only after an inspection date and time are confirmed.”",
        media: [
          {
            type: "image",
            src: "/media/landrush/popups-verification.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush popup states and verification indicator UI components",
            caption:
              "Verification indicators and upload modal states keeping document status honest and easy to read.",
            aspect: "4/3",
          },
          {
            type: "image",
            src: "/media/landrush/inspection-booking.jpg",
            width: 1189,
            height: 876,
            alt: "Landrush inspection booking date and time flow",
            caption:
              "Inspection booking flow: picking a slot, confirming the visit, and revealing lister contact details afterward.",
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
      "Evolving a simple page generator into a guided AI landing page creation and publishing platform.",
    landingShortDescription:
      "An AI-powered landing page builder for creating, customizing, and publishing websites.",
    company: "Jellosite",
    role: "UI/UX Designer (Contract)",
    timeline: "Nov 2025 to Jan 2026",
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
      "Evolving a basic page generator into an end-to-end AI landing page platform, from guided onboarding and prompt-based editing to integrations and domain publishing.",
    openingHook: [
      "Most business owners do not want to spend an afternoon adjusting padding inside a blank web builder. They want a sharp landing page live today.",
      "Basic AI generators promise speed, then drop you onto a generic first draft with no clean path to adjust the brand look, attach tracking, capture leads, or buy a real domain.",
      "At Jellosite, Jellopages needed to grow beyond a quick generator into a full creation and management workspace where non-technical teams can go from first idea to published domain in one place.",
    ],
    roleSummary:
      "Working on contract as UI/UX Designer across Jellopages and Jello Studio, I ran a platform UX audit, mapped user flows and information architecture, designed the guided four-step creator setup, and shaped the AI generation and conversational editing experience.",
    challenge:
      "People wanted fast AI output without surrendering brand taste, and once a draft appeared, they needed plain-language editing, tracking integrations, and domain setup without hopping across external tools.",
    outcome:
      "Restructured Jellopages around five connected stages: Getting started, Creating with AI, Customizing via natural-language prompts, Integrating growth tools, and Publishing on a custom domain.",
    outcomePoints: [
      "Turned a vague prompt box into a guided four-step setup capturing Brand Essentials, Visual Identity, Layout and Structure, and Review before generation.",
      "Placed template discovery in both Onboarding and the Dashboard so users can switch directions later without starting from zero.",
      "Connected editing, Facebook Pixel, Lead Generation Forms, AI Customer Support, and domain purchase into one unified workspace.",
    ],
    learnings: [
      "AI generation works best when the product captures a little taste upfront. Letting people point at a visual layout structure instead of typing layout jargon saves minutes of back-and-forth prompts.",
      "Clear processing states matter just as much as the final output. Showing what is being assembled keeps users calm while AI builds the page.",
    ],
    sections: [
      {
        id: "audit",
        tocLabel: "Guided setup",
        title: "Auditing the funnel and capturing brand taste upfront",
        paragraphs: [
          "Following a platform UX audit at Jellosite, the biggest gap showed up right at the start. Asking users for a blank prompt forced them to describe visual taste and page layout in prose before seeing any structure.",
          "I reorganized setup into four focused steps so Jellopages gathers brand direction visually before generating a single pixel. Template styles live in two places: inside onboarding (shaped by setup answers) and inside the main dashboard so creators can try another direction later without rebuilding everything.",
        ],
        decisions: [
          {
            title: "1. Brand Essentials",
            detail:
              "Captures what the business offers, who it speaks to, and the core page goal so generated copy starts relevant.",
          },
          {
            title: "2. Visual Identity",
            detail:
              "Collects logo upload, brand colors, and visual tone so the generated page reflects the brand rather than a default preset.",
          },
          {
            title: "3. Layout and Structure",
            detail:
              "Offers visual structure diagrams including Z-pattern, F-pattern, Grid-breaking, Content-focused, Alternating, Asymmetrical, Single-Column, and Cards layouts.",
          },
          {
            title: "4. Review and Generate",
            detail:
              "Gives a clean summary before generation starts so users can tweak any detail before AI assembles the draft.",
          },
        ],
      },
      {
        id: "ai-editing",
        tocLabel: "AI editing",
        title: "Conversational editing and clear generation feedback",
        paragraphs: [
          "After the first draft builds, non-technical founders should not have to hunt through nested container panels to change a headline or tighten a section. Drawing inspiration from Lovable’s conversational editing workflow, Jellopages lets users describe edits in plain language.",
          "Because AI page assembly takes noticeable time, designing calm, honest progress states was critical. Showing live generation feedback reassures the user that the system is working through their exact layout and identity choices rather than stalling.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/generating-screen.mp4",
            alt: "Jellopages AI landing page generation loading and preview state",
            caption:
              "AI generation state giving clear visual feedback while the landing page assembles from guided setup inputs.",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "publishing",
        tocLabel: "Integrations & domains",
        title: "Closing the loop from first prompt to custom domain",
        paragraphs: [
          "A landing page is only useful once it can collect leads, measure campaigns, answer visitors, and live at a real web address. Bringing custom integrations and domain purchasing into the same dashboard turned Jellopages from a demo-friendly generator into a working publishing tool.",
        ],
        bullets: [
          "Facebook Pixel integration for tracking visitor activity and measuring ad performance.",
          "Lead Generation Forms for capturing visitor details directly from the published page.",
          "AI Customer Support setup for automated visitor assistance with clear connection states.",
          "Domain search, availability check, and in-flow purchase so teams publish on their own web address without switching platforms.",
        ],
        media: [
          {
            type: "video",
            src: "/media/jellopages/landing-page.mp4",
            alt: "Completed Jellopages generated landing page and editor walkthrough",
            caption:
              "Generated landing page output and editor flow preparing the page for integrations and custom-domain publishing.",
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
