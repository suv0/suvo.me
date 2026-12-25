export type ProjectEnrichment = {
  brand?: string;
  brandLogo?: string;
  link?: string;
  linkLabel?: string;
  extraLinks?: { label: string; href: string }[];
  coverImage: string;
  coverAlt: string;
  badge: string;
};

/** UI-only fields keyed by project id from career-profile.yaml */
export const projectEnrichment: Record<string, ProjectEnrichment> = {
  "chaldal-shopper": {
    brand: "Chaldal",
    brandLogo: "/logos/chaldal.png",
    link: "https://play.google.com/store/apps/details?id=com.chaldal.poached",
    linkLabel: "Google Play →",
    extraLinks: [{ label: "App Store →", href: "https://apps.apple.com/us/app/chaldal-online-grocery/id1104493220" }],
    coverImage: "/projects/chaldal-shopper.png",
    coverAlt: "Chaldal shopper consumer grocery app for national delivery",
    badge: "Production app",
  },
  gogobangla: {
    brand: "GogoBangla",
    brandLogo: "/logos/gogobangla.png",
    link: "https://play.google.com/store/apps/details?id=com.gogobangla",
    linkLabel: "Google Play →",
    coverImage: "/projects/gogobangla.png",
    coverAlt: "GogoBangla merchant fulfillment app for ecommerce and f commerce",
    badge: "B2B Live",
  },
  "chalao-rideshare": {
    brand: "Chalao",
    brandLogo: "/logos/chaldal.png",
    link: "https://www.thedailystar.net/country/news/uber-pathao-and-shohoz-get-brta-certificate-1835719",
    linkLabel: "Read press mention →",
    coverImage: "/projects/chalao-rideshare.png",
    coverAlt: "Chalao ride sharing project under Chaldal",
    badge: "Regulatory",
  },
  "chalao-driver": {
    brand: "Chalao Driver",
    brandLogo: "/logos/chalao-driver.png",
    link: "https://play.google.com/store/apps/details?id=app.chalao.driver",
    coverImage: "/projects/chalao-driver.png",
    coverAlt: "Chalao Driver React Native app for Chaldal logistics",
    badge: "Live app",
  },
  protocol: {
    brand: "Protocol",
    brandLogo: "/logos/protocol.png",
    link: "https://play.google.com/store/apps/details?id=com.chaldal.protocol",
    coverImage: "/projects/protocol.png",
    coverAlt: "Protocol by Chaldal internal operations collaboration platform",
    badge: "Internal Live",
  },
  "subject-eggshell": {
    brand: "Subject / EggShell",
    brandLogo: "/logos/github.png",
    link: "https://github.com/chaldal/subject",
    linkLabel: "View on GitHub →",
    coverImage: "/projects/opensource.png",
    coverAlt: "Subject and EggShell open source frontend stack contribution",
    badge: "Open source",
  },
};

export type ExperienceEnrichment = {
  logo?: string;
  linkLabel?: string;
};

/**
 * UI-only fields keyed by experience id from career-profile.yaml.
 * Do not put company, role, dates, or job copy here.
 */
export const experienceEnrichment: Record<string, ExperienceEnrichment> = {
  allchrono: {
    // Official AllChrono mark (ivory) from the company brand kit.
    // Site: https://allchrono.com/logo/log-only-deep-green.svg
    // Repo: ac-lockfix/packages/ui/brand/logo/logo-only-ivory.svg
    logo: "/logos/allchrono.svg",
    linkLabel: "Website",
  },
};

export type FoundedDiagramId = "precious-key" | "prsm-angles";

/** Animated product demo in public/founded, mirrored from the repo's docs/demo.svg. */
export type FoundedDemo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * product: a general tool anyone can install for their own use.
 * tool: built to run my own (and my team's) daily work; public, but shaped around that workflow.
 */
export type FoundedKind = "product" | "tool";

export type FoundedEnrichment = {
  badge: string;
  kind: FoundedKind;
  /** Shown instead of the diagram when present. */
  demo?: FoundedDemo;
  diagram?: FoundedDiagramId;
  linkLabel?: string;
};

/** UI-only fields keyed by founded product id from career-profile.yaml */
export const foundedEnrichment: Record<string, FoundedEnrichment> = {
  precious: {
    badge: "Founded",
    kind: "product",
    demo: {
      src: "/founded/precious-demo.svg",
      width: 760,
      height: 360,
      alt: "Precious in action: Groq hits a rate limit, Precious fails over to Gemini, and the answer arrives with the whole chat carried over",
    },
    diagram: "precious-key",
    linkLabel: "View on GitHub →",
  },
  prsm: {
    badge: "Founded",
    kind: "product",
    demo: {
      src: "/founded/prsm-demo.svg",
      width: 760,
      height: 360,
      alt: "PRism in action: a PR link is pasted, three review passes run in parallel, then one finding is triaged with a suggested comment",
    },
    diagram: "prsm-angles",
    linkLabel: "View on GitHub →",
  },
  utter: {
    badge: "Founded",
    kind: "product",
    demo: {
      src: "/founded/utter-demo.svg",
      width: 760,
      height: 330,
      alt: "Utter in action: spoken words type into Claude's message box, the message is sent, and Claude's answer is read aloud",
    },
    linkLabel: "View on GitHub →",
  },
  deputy: {
    badge: "Founded",
    kind: "tool",
    demo: {
      src: "/founded/deputy-demo.svg",
      width: 760,
      height: 400,
      alt: "deputy in action: checks run on timers, the PR check finds a review request, facts, review and challenge run on outside models, the review is posted, and a pop-up says so",
    },
    linkLabel: "View on GitHub →",
  },
  pitwall: {
    badge: "Founded",
    kind: "tool",
    demo: {
      // Animated WebP recorded from the real panel in demo mode (made-up data); next/image passes animated files through.
      src: "/founded/pitwall-demo.webp",
      width: 960,
      height: 600,
      alt: "Pitwall in demo mode: needs-you cards, Pause all and Undo, a question answered by picking an option, Reviews in Selective mode with a pick, a job log as plain steps, the Builder tabs, Accounts and Settings",
    },
    linkLabel: "View on GitHub →",
  },
};

export const portfolioUi = {
  cvPdfPath: "/cv.pdf",
  profileImage: "/hero-portrait-editorial.png",
} as const;

/** Founded products shown in the short home preview, in order. The rest live on /projects. */
export const foundedHomePreviewIds = ["pitwall", "precious", "prsm"] as const;

/** How each kind is labelled on cards and as a section on /projects. Tools lead: they run real work every day. */
export const foundedKindSections: { kind: FoundedKind; label: string; heading: string; blurb: string }[] = [
  {
    kind: "tool",
    label: "Workflow tool",
    heading: "Tools I run my work on",
    blurb: "Built for my own daily engineering work and in use every day. Public, so others can run them too.",
  },
  {
    kind: "product",
    label: "Product",
    heading: "Products for anyone",
    blurb: "General tools anyone can install: open source, MIT, and running on your own machine or server.",
  },
];
