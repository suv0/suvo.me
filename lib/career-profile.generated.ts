// Generated from career-profile.yaml — do not edit by hand.
// Run: npm run build (in career-data) or npm run sync:career (in suvo.me)

export const CAREER_START_YEAR = 2009;
export const CHALDAL_START_YEAR = 2017;
export const DWETECH_URL = "https://dwetech.com";
export const FREELANCER_PROFILE_URL = "https://www.freelancer.com/u/N0B0DY";

export const profileCore = {
  "name": "Abdul Hamid Shuvo",
  "title": "Lead Full Stack Software Engineer",
  "roleStack": "TypeScript · Next.js · NestJS · Payments · AI agent tooling",
  "location": "Dhaka, Bangladesh. Open to remote roles.",
  "email": "me@suvo.me",
  "website": "https://suvo.me",
  "linkedin": "https://www.linkedin.com/in/shuv0",
  "github": "https://github.com/suv0",
  "heroSummary": "I am Lead Full Stack Software Engineer at AllChrono, a luxury-watch marketplace for cross-border trades, where I own Payments, Billing and the marketplace frontend and lead engineering hiring. I also build open-source tools that run AI coding agents under rules written in code, so their work is checked before anyone sees it.",
  "about": "I started freelancing in 2009 and later co founded Dwetech. From 2009 to 2016, we delivered more than 60 projects for clients in the USA, UK, Canada, and Australia. In January 2017, I joined Chaldal (YC S15, about 2,200 staff) when the company had only a minimal desktop site and no production mobile web or native shopper apps. I built the mobile web from zero, rebuilt the desktop experience, and shipped Android and iOS shopper apps as primary engineer."
} as const;

export const strengths = [
  "Frontend and mobile product ownership across React, React Native, Next.js, TypeScript, and accessibility-minded UI.",
  "Production systems judgment from grocery, logistics, payments, dispatch, and unstable-network field operations.",
  "Backend and platform fluency with F#, .NET, Node.js, NestJS, REST APIs, PostgreSQL, Prisma, Redis, PHP, and MySQL.",
  "Cross-functional delivery: product shaping, release management, code review, mentoring, regulatory documentation, and stakeholder communication.",
  "Lead engineering hiring loops and assessments across senior, lead, and other engineering levels, plus product and design interviews."
] as const;

export const experiencesCore = [
  {
    "id": "allchrono",
    "role": "Lead Full Stack Software Engineer",
    "company": "AllChrono",
    "period": "Jul 2026 to Present",
    "location": "Dhaka, Bangladesh (remote)",
    "url": "https://allchrono.com",
    "current": true,
    "highlights": [
      "Own Payments and Billing at AllChrono, a luxury-watch marketplace anchored in Saudi Arabia for cross-border trades. Built Tap card checkout end to end, dealer payout bank accounts with operator checks and two-approval changes, refunds, and the fee, commission and tax engine (NestJS, PostgreSQL, Prisma).",
      "Lead engineering hiring at AllChrono. I run interviews and assessments across engineering levels, including senior and lead, owning the loop and the hiring bar even when other interviewers join. I have also interviewed product and design candidates.",
      "Own the marketplace buyer and dealer frontend in Next.js: checkout, dealer onboarding, payouts and listing a watch, built to the drawn designs at desktop, tablet and phone sizes."
    ]
  },
  {
    "id": "chaldal",
    "role": "Senior Software Engineer",
    "company": "Chaldal (YC S15)",
    "period": "Jan 2017 to 2026",
    "location": "Dhaka, Bangladesh",
    "current": false,
    "highlights": [
      "Joined Chaldal in January 2017 when the platform had a limited desktop experience and no production mobile web or native shopper apps. Built mobile web from zero, modernized desktop, and shipped Android and iOS shopper apps as primary engineer (1M+ Android downloads at 4.4 stars, 4.8 stars on iOS).",
      "Built Chalao ride-sharing under Chaldal licensing. Shipped the app and led BRTA and government-side work, including meetings, documentation, and enlistment.",
      "Owned Chalao Driver for logistics operations. Built and maintained the React Native app used by last-mile drivers in production conditions.",
      "Built and maintained GogoBangla, a merchant fulfillment app for ecommerce and f-commerce workflows across picking, warehousing, and shipping.",
      "Shipped Protocol for over 1,000 internal users, maintained multiple operations apps, and shaped early frontend architecture on Subject and EggShell."
    ]
  },
  {
    "id": "dwetech",
    "role": "Co-founder & Lead Developer",
    "company": "Dwetech",
    "period": "Jun 2009 to Dec 2016",
    "location": "Bangladesh (remote client delivery)",
    "current": false,
    "highlights": [
      "Co-founded a software company and delivered 60+ projects for clients across the USA, UK, Canada, and Australia.",
      "Built product and client systems across PHP, JavaScript, CMS ecosystems, integrations, and automation-heavy workflows.",
      "Built in-house SaaS products, including a CRM and mobile credit recharge tools, alongside client delivery. Maintained a 5.0 rating across 63 completed projects on Freelancer.com, including multi-year engagements with repeat enterprise clients."
    ]
  }
] as const;

export const skillGroupsCore = [
  {
    "title": "Frontend",
    "items": [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Accessibility",
      "Performance"
    ]
  },
  {
    "title": "Mobile",
    "items": [
      "React Native",
      "Android Releases",
      "iOS Releases",
      "Location Systems",
      "Field operations"
    ]
  },
  {
    "title": "Backend & Data",
    "items": [
      "F#",
      ".NET",
      "Node.js",
      "NestJS",
      "REST APIs",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "PHP",
      "MySQL"
    ]
  },
  {
    "title": "Engineering practice",
    "items": [
      "System Design",
      "Release Management",
      "Code Review",
      "CI/CD",
      "Docker",
      "Mentorship",
      "Technical interviews",
      "Hiring"
    ]
  },
  {
    "title": "Payments & AI tooling",
    "items": [
      "Card checkout",
      "Payouts",
      "Fees and tax",
      "Agent orchestration",
      "Claude Code",
      "Codex",
      "Multi-model review"
    ]
  }
] as const;

export const projectsCore = [
  {
    "id": "chaldal-shopper",
    "name": "Chaldal Shopper App",
    "description": "Consumer grocery app for Chaldal national delivery platform. Primary engineer on the original Android and iOS build from the ground up, with ongoing releases and production ownership across the shopper stack.",
    "impact": "Android: 1M+ downloads and 4.4 stars. iOS: 4.8 stars. Supports national scale traffic, payments, and fulfillment in a regulated retail environment.",
    "links": {
      "playStore": "https://play.google.com/store/apps/details?id=com.chaldal.poached",
      "appStore": "https://apps.apple.com/us/app/chaldal-online-grocery/id1104493220"
    }
  },
  {
    "id": "gogobangla",
    "name": "GogoBangla",
    "description": "Merchant facing fulfillment app for Chaldal B2B logistics platform. Ecommerce and f commerce sellers use it for picking, storage, and last mile delivery on the same network used for national grocery scale.",
    "impact": "Live on Google Play with ongoing releases. Supports merchant order fulfillment, pickups, and exchanges across Chaldal logistics footprint, including dozens of large stores and hundreds of online merchants.",
    "links": {
      "playStore": "https://play.google.com/store/apps/details?id=com.gogobangla"
    }
  },
  {
    "id": "chalao-rideshare",
    "name": "Chalao (ride-sharing)",
    "description": "Consumer ride-hailing app licensed under Chaldal. I built the application and owned the regulatory path: BRTA meetings, documentation, and enlistment so we could operate in that category.",
    "impact": "Chaldal was listed among operators receiving BRTA enlistment certificates in The Daily Star (Dec 2019). The ride sharing line did not continue.",
    "links": {
      "press": "https://www.thedailystar.net/country/news/uber-pathao-and-shohoz-get-brta-certificate-1835719"
    }
  },
  {
    "id": "chalao-driver",
    "name": "Chalao Driver (logistics)",
    "description": "Production React Native app for Chaldal own last mile drivers. Covers dispatch, navigation, earnings, and field operations.",
    "impact": "Designed for real world constraints such as unstable connectivity, location reliability, and battery limits. Full product ownership from specification through production.",
    "links": {
      "playStore": "https://play.google.com/store/apps/details?id=app.chalao.driver"
    }
  },
  {
    "id": "protocol",
    "name": "Protocol by Chaldal",
    "description": "Internal and mobile collaboration platform used by operations, finance, HR, and engineering teams.",
    "impact": "Improved task visibility and coordination at scale with a practical workflow model used by 1,000+ internal users.",
    "links": {
      "playStore": "https://play.google.com/store/apps/details?id=com.chaldal.protocol"
    }
  },
  {
    "id": "subject-eggshell",
    "name": "Subject / EggShell",
    "description": "Open-source application stack contribution focused on frontend layer APIs and foundational component patterns.",
    "impact": "Shaped early architecture decisions and reusable building blocks for the frontend layer.",
    "links": {
      "github": "https://github.com/chaldal/subject"
    }
  }
] as const;

export const foundedCore = [
  {
    "id": "precious",
    "name": "Precious",
    "role": "Founder",
    "tagline": "One key to rule them all.",
    "status": "Public · MIT · self-hosted",
    "description": "Self-hosted LLM router. You add your own API keys from Groq, Gemini, OpenAI, and other providers. When one hits a rate limit, Precious fails over to the next and forwards the full conversation so chat does not start over.",
    "impact": "One prec_ key for Cursor, Python, LangChain, or any OpenAI-compatible client. Seventeen provider adapters. Keys encrypted at rest.",
    "links": {
      "github": "https://github.com/suv0/precious"
    }
  },
  {
    "id": "prsm",
    "name": "PRism",
    "role": "Founder",
    "tagline": "See every angle before you merge.",
    "status": "Public · MIT · local",
    "description": "Local multi-agent pull request review. Point the prsm CLI at a GitHub PR. Specialist passes (correctness, nitpick, devil's advocate) run through AI CLIs already on your machine.",
    "impact": "Agents run in parallel and merge into one triage queue. It never auto-posts to GitHub; you paste comments yourself. No PRism API key.",
    "links": {
      "github": "https://github.com/suv0/prsm"
    }
  },
  {
    "id": "utter",
    "name": "Utter",
    "role": "Founder",
    "tagline": "Talk to Claude. Hands free.",
    "status": "Public · MIT · Windows",
    "description": "Hands-free voice for Claude on Windows. Say \"Hey Claude\", talk, and your words type into Claude's message box as you speak. Say \"send it\" and the answer is read back aloud.",
    "impact": "Offline speech recognition, so your voice never leaves the PC. Voice commands to fix words, spell, stop or repeat. Built for access: no mouse, keyboard or screen needed.",
    "links": {
      "github": "https://github.com/suv0/utter"
    }
  },
  {
    "id": "deputy",
    "name": "deputy",
    "role": "Founder",
    "tagline": "Background agent jobs that wake only when there's work.",
    "status": "Public · MIT · Windows, macOS, Linux",
    "description": "Cheap checks run on timers, and a headless coding agent starts only when one finds work. The first built-in job reviews the pull requests you're asked to review: cheap models gather the facts, a trusted model drafts the review, and a second one tries to prove it wrong.",
    "impact": "Heals itself: a guard restarts it after a crash and loads new code on its own, and failed runs back off. The posting rules live in code, not in the prompt: a moved head, a comment outside the diff, a long paragraph or an untagged name is refused. Verdicts come only from Codex or Claude; legwork runs on the cheapest tool that answers.",
    "links": {
      "github": "https://github.com/suv0/deputy"
    }
  },
  {
    "id": "pitwall",
    "name": "Pitwall",
    "role": "Founder",
    "tagline": "The pit wall for my AI coding agents.",
    "status": "Public · MIT · Windows, macOS, Linux",
    "description": "A local control panel and tray app for background AI coding agents. It shows what needs me first, what is running, where each pull request stands and how close each AI account is to its limit. It ships with a starter builder that turns GitHub issues into pull requests and a starter reviewer, both on Claude Code or Codex.",
    "impact": "Every card says who is on it: fixing itself, waiting on someone, or needing me, with a button for the next step, and a decision is answered by picking an option. Pause, resume or stop each part from my desk or my phone over Tailscale. Reviews and builds can run on Auto or only on what I pick. The panel runs only checked commands against one controller, and a demo mode runs the whole thing on made-up data.",
    "links": {
      "github": "https://github.com/suv0/pitwall"
    }
  }
] as const;

export const educationCore = [
  {
    "credential": "B.Sc., Computer Science & Engineering",
    "institution": "Stamford University Bangladesh",
    "period": "2008 - 2012"
  }
] as const;
