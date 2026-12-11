// Every word on the page lives here. Edit this file, not the components.
const repo = "https://github.com/narasimhasn06/servicedesk";
const caseStudy = (file: string) => `${repo}/blob/main/${file}`;

export const site = {
  name: "Narasimha Murthy SN",
  role: "AI Generalist & Automation Developer",
  url: "https://narasimha-automation.vercel.app", // set after Step 7
  banner: {
    title: "Forms, CRM, database and AI,",
    accent: "connected with n8n and .NET.",
  },
  photo: "/profile.jpg",
  headline:
    "I help small businesses stop copy-pasting: forms, CRM, database and AI connected with n8n and .NET.",
  offer:
    "For 25 years I've built the software behind business workflows. Today I connect your tools with n8n, build the APIs behind them in .NET, and add AI only where it saves real time, with clear limits on what data it sees.",
  bookingUrl: "https://cal.com/narasimha-murthy-sn/intro-call",
  email: "narasimha.automation@outlook.com",
  github: "https://github.com/narasimhasn06",
  linkedin: "https://www.linkedin.com/in/narasimha-murthy-sn",
  repo,
  apiDocs: "https://servicedesk-api-tpzr.onrender.com/scalar",
  youtube: "https://www.youtube.com/@narasimha-automation",
  walkthrough: { youtubeId: "DUWLKxACOVs", thumb: "/work/yt-walkthrough.jpg", minutes: 6 },
  proofPoints: [
    "25 years building business software",
    "Live API with 24 documented endpoints",
    "47 automated tests on every push",
    "5 case studies with measured results",
  ],
  principles: [
    {
      title: "Fixed scope, fixed price",
      text: "We agree what done means and the price before I start, so there are no surprise hours.",
    },
    {
      title: "AI with clear limits",
      text: "You get a one-page spec: what data the AI sees, what it may output, and what happens when it fails.",
    },
    {
      title: "Yours to keep",
      text: "Code, workflows and docs live in your accounts, with tests and a handover call.",
    },
  ],
  experience: [
    {
      title: "Enterprise workflows",
      text: "Approval workflows (leave, travel, exit, recruitment, quotations) for Honeywell, HP and Hindustan Lever.",
    },
    {
      title: "Payments & integrations",
      text: "Payment gateways since 2004 (ICICI, PayPal, VeriSign, Razorpay), plus SAP and PeopleSoft data interfaces.",
    },
    {
      title: "US healthcare",
      text: "EHR, revenue cycle, telemedicine and EDI X12 claims (837, 999, 270/271) with Navicure and Waystar.",
    },
  ],
  credentials: "Microsoft Certified Professional · Lean Six Sigma Green Belt",
  testimonial: {
    quote:
      "His ability to untangle complex requirements and turn them into structured, reliable workflows stood out every day. He approaches technical challenges with a practical mindset—always looking at how systems, APIs, and processes connect end-to-end rather than just fixing surface-level issues.",
    name: "Shanth Kumar Sampath",
    role: "AI-Driven Dev & Automation Lead · reported to Narasimha at Skycliff IT",
    source: "Recommendation on LinkedIn",
  },
};

export type Accent = "sky" | "violet" | "emerald" | "amber";

export type Service = {
  title: string;
  short: string;
  pitch: string;
  examples: string[];
  caseId: string;
  accent: Accent;
};

export const services: Service[] = [
  {
    title: "Workflow automation",
    short: "n8n automation",
    pitch:
      "I connect your forms, email, CRM, spreadsheets and databases with n8n so leads, bookings and reports move automatically, with error alerts so nothing fails silently.",
    examples: [
      "Website form → CRM sheet → instant reply email",
      "Owner alerts on Telegram",
      "Daily summary report by email",
    ],
    caseId: "automation",
    accent: "sky",
  },
  {
    title: ".NET development",
    short: "ASP.NET Core APIs",
    pitch:
      "I build and extend ASP.NET Core Web APIs and internal business apps: clean structure, documented endpoints, authentication, and deployment you can hand to any developer.",
    examples: [
      "REST APIs with docs, auth and tests",
      "Internal business apps and admin tools",
      "Docker deploys with CI on every push",
    ],
    caseId: "api",
    accent: "violet",
  },
  {
    title: "Database & API work",
    short: "SQL & integrations",
    pitch:
      "I fix broken integrations, speed up slow SQL queries, and connect your app to services like payment gateways, CRMs and messaging APIs.",
    examples: [
      "Payment gateway webhooks (Razorpay)",
      "Slow SQL queries made fast",
      "Broken integrations found and fixed",
    ],
    caseId: "payments",
    accent: "emerald",
  },
  {
    title: "AI integration",
    short: "AI with guardrails",
    pitch:
      "I add one focused AI feature to your existing app, with clear limits on what data the AI can see, a fixed output format, and a fallback when it fails.",
    examples: [
      "Lead or ticket triage with a fixed output format",
      "Contact details masked before the AI sees text",
      "Measured accuracy and a human fallback",
    ],
    caseId: "ai",
    accent: "amber",
  },
];

export type CaseStudy = {
  id: string;
  service: string;
  title: string;
  problem: string;
  results: { value: string; label: string }[];
  stack: string[];
  link: string;
  youtubeId?: string;
  videoThumb?: string;
  videoMinutes?: number;
  loomId?: string; // recorded live demo, linked under the case study
  embedLoom?: boolean; // play the Loom in the card (when there is no YouTube video)
  moreLooms?: { label: string; loomId: string }[];
  moreVideos?: { label: string; youtubeId: string }[];
  image?: { src: string; width: number; height: number; alt: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "claims",
    service: "AI integration",
    title: "AI reads claims documents, then patients get a text and pay online",
    problem:
      "Billing teams retype claim details from EOB paperwork by hand, then chase patients for balances by phone. Phase 2 adds patient SMS/WhatsApp, Razorpay payments, an AI assistant for staff, PDF/Excel reports, and three databases.",
    results: [
      { value: "180/180", label: "fields correct on 15 generated test documents" },
      { value: "15/15", label: "AI assistant answers cited or refused correctly" },
      { value: "248 + 5", label: "unit and end-to-end tests in CI on every push" },
    ],
    stack: ["ASP.NET Core", "React", "PostgreSQL", "SQL Server", "MySQL", "Gemini", "Twilio", "Razorpay", "Playwright", "GitHub Actions"],
    link: "https://github.com/narasimhasn06/claimsdesk/blob/main/docs/case-studies/05-claimsdesk.md",
    videoThumb: "/work/yt-claimsdesk-phase2.jpg",
    videoMinutes: 4,
    youtubeId: "Zo57JuzoX4Q",
    moreVideos: [{ label: "Phase 1 walkthrough (4 min)", youtubeId: "K-hq3Y8hV0U" }],
    moreLooms: [
      { label: "Loom 1: upload and review", loomId: "2d36dfd02e91444d8430498a262521f0" },
      { label: "Loom 2: dashboard, alerts and audit trail", loomId: "204dba1d133e4189ad4167ea0ed00948" },
      { label: "Loom 3: architecture and results", loomId: "7fc140f7249b4d2287b93c5c0f0a4ab6" },
    ],
  },
  {
    id: "automation",
    service: "Workflow automation",
    title: "From website form to CRM, with no copy-paste",
    problem: "Enquiries were copied into a spreadsheet by hand, and replies took hours.",
    results: [
      { value: "< 1 min", label: "first reply to a new enquiry" },
      { value: "0", label: "leads copied into the CRM by hand" },
      { value: "Seconds", label: "until the owner gets a Telegram alert" },
    ],
    stack: ["n8n", "Gmail", "Telegram", "Google Sheets", "ASP.NET Core"],
    link: caseStudy("docs/case-studies/02-lead-automation.md"),
    youtubeId: "XG9QPA3W_bQ",
    videoThumb: "/work/yt-automation.jpg",
    videoMinutes: 3,
    loomId: "3dd8788069004ab7909ea9e9407cc0e3",
  },
  {
    id: "api",
    service: ".NET development",
    title: "A documented, tested backend, live with Docker",
    problem: "Lead and booking data lived in one spreadsheet that no other tool could use.",
    results: [
      { value: "24", label: "documented endpoints, live" },
      { value: "47", label: "automated tests on every push" },
      { value: "Auto", label: "deploy on every push (Docker → Render)" },
    ],
    stack: [".NET 10", "ASP.NET Core", "EF Core", "PostgreSQL", "Docker", "GitHub Actions"],
    link: caseStudy("docs/case-studies/01-servicedesk-api.md"),
    youtubeId: "DUWLKxACOVs",
    videoThumb: "/work/yt-walkthrough.jpg",
    videoMinutes: 6,
    loomId: "e965400f6e964281bf17b47d6e8a5820",
  },
  {
    id: "payments",
    service: "Database & API work",
    title: "Payments that can't be faked or counted twice",
    problem:
      "Payments were matched to bookings by hand, and the dashboard query slowed down as data grew.",
    results: [
      { value: "Seconds", label: "from test payment to booking marked Paid" },
      { value: "0", label: "forged or repeated webhooks accepted" },
      { value: "5×", label: "faster dashboard query (70 → 14 ms)" },
    ],
    stack: ["Razorpay", "Webhooks", "HMAC-SHA256", "PostgreSQL", "Dapper"],
    link: caseStudy("docs/case-studies/03-payment-webhook.md"),
    youtubeId: "qS0GRJHTNQM",
    videoThumb: "/work/yt-payments.jpg",
    videoMinutes: 3,
    loomId: "4fb56abe17c74f64b2d7421565192011",
    moreVideos: [{ label: "SQL tuning video (3 min)", youtubeId: "GZ09noZFDWU" }],
    image: {
      src: "/work/booking-paid.png",
      width: 2490,
      height: 1198,
      alt: "Booking marked Paid after a Razorpay test payment",
    },
  },
  {
    id: "ai",
    service: "AI integration",
    title: "AI lead triage a small business can trust",
    problem: "The owner read every enquiry to decide which one to answer first.",
    results: [
      { value: "20/20", label: "correct priority on a hand-labelled test set" },
      { value: "0", label: "prompt-injection attempts obeyed" },
      { value: "0", label: "phone numbers or emails sent to the AI" },
    ],
    stack: ["Microsoft.Extensions.AI", "Gemini", "n8n", "PII masking"],
    link: caseStudy("docs/case-studies/04-ai-lead-triage.md"),
    youtubeId: "97fQ33Jr8lo",
    videoThumb: "/work/yt-ai.jpg",
    videoMinutes: 3,
    loomId: "7b8b86872c714b698a29a50ed46adb8f",
    image: {
      src: "/work/hot-lead-alert.png",
      width: 655,
      height: 248,
      alt: "Telegram alert for a hot lead with AI summary and draft reply",
    },
  },
];