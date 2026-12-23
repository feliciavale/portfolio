// ─────────────────────────────────────────────────────────────
//  All the words in the book live here. Edit freely.
// ─────────────────────────────────────────────────────────────

export const author = {
  name: "Felicia Valerin",
  first: "Felicia",
  last: "Valerin",
  role: "Backend & Full-Stack Developer",
  study: "Computer Science · Software Engineering, BINUS University",
  city: "Jakarta Barat, Indonesia",
  email: "felicia300606@gmail.com",
  phone: "+62 813 8691 7071",
  phoneHref: "+6281386917071",
  github: "github.com/feliciavale",
  githubUrl: "https://github.com/feliciavale",
  linkedin: "linkedin.com/in/feliciavalerin",
  linkedinUrl: "https://www.linkedin.com/in/feliciavalerin",
  seeking: "Part-time, Full-time or freelance roles",
};

export const cv = {
  src: "/cv/felicia-valerin-cv.png",
  caption: "Felicia Valerin — Curriculum Vitae",
};

export const preface = {
  heading: "A builder of quiet, dependable systems",
  lede:
    "I am a Software Engineering student at BINUS University and a Backend Developer Intern building production workflow systems for enterprise clients — after a remote internship with an app company in New Zealand.",
  body:
    "My work leans on SQL-heavy backend services, API integrations and document automation. Alongside it, I build and deploy full-stack applications, and have trained an explainable machine-learning platform for fraud detection.",
  particulars: [
    ["Presently", "Backend Developer Intern, PT ELO Digital Office Indonesia"],
    ["Studying", "B.Sc. Computer Science, BINUS University (2023 – 2027)"],
    ["Based in", "Jakarta Barat, Indonesia"],
    ["Seeking", "Part-time, Full-time or freelance roles"],
  ] as [string, string][],
};

export const experience = [
  {
    id: "elo",
    ordinal: "Apprenticeship the first",
    summary: "Workflow systems on an enterprise document platform.",
    role: "Backend Developer Intern",
    org: "PT ELO Digital Office Indonesia",
    dates: "Feb 2026 – Jan 2027",
    points: [
      "Built <b>80+ modules</b> in server-side JavaScript (JVM / Rhino) on an enterprise document-management platform, serving four clients.",
      "Designed a <b>40+ step contract-lifecycle workflow</b>: templated Word generation, auto-numbering, multi-level review and approval, budget checks, document merging, Word-to-PDF conversion, versioning and read-only protection.",
      "Integrated <b>Peruri e-signature and e-Meterai</b> (digital stamp duty) REST APIs end to end — JWT auth with token caching, OTP verification, multipart PDF upload, signature placement and error handling.",
      "Wrote complex <b>T-SQL</b> on Microsoft SQL Server (CTEs, CROSS APPLY, dynamic approver chains) behind 15+ internal REST endpoints for routing, SLA monitoring, budget tracking and document status.",
      "Built analytics dashboards (Chart.js, Tailwind CSS, Excel export) for contracts, SLA, procurement and records, plus automated email reminders for approvals and contract expiry.",
    ],
    figures: [
      ["80+", "modules built"],
      ["40+", "workflow steps"],
      ["15+", "REST endpoints"],
    ] as [string, string][],
  },
  {
    id: "megabliss",
    ordinal: "Apprenticeship the second",
    summary: "New features for Challenz, a mobile app.",
    role: "Application Developer Intern",
    org: "MegaBliss Worldwide · Remote, New Zealand",
    dates: "Oct 2025 – Jan 2026",
    points: [
      "Built new features for <b>Challenz</b>, the company’s recently launched mobile app — React Native on the front end; Node.js, Express.js and Supabase behind it.",
      "Worked on video-processing features and Real Estate NFT user interfaces, and helped optimise app performance while collaborating remotely with the New Zealand team.",
    ],
    tech: ["React Native", "Node.js", "Express", "Supabase"],
  },
];

export type Plate = { src: string; alt: string; caption: string; position?: string };

export type Project = {
  id: string;
  ordinal: string;
  name: string;
  subtitle: string;
  tech: string[];
  intro: string;
  points: string[];
  figures?: [string, string][];
  live?: string;
  source?: string;
  plates?: Plate[];
  summary: string;
};

export const projects: Project[] = [
  {
    id: "chatterbox",
    ordinal: "Work the first",
    name: "Chatter Box",
    subtitle: "Real-Time Chat, Run Like a Service",
    tech: ["Docker", "Kubernetes", "Argo\u00a0CD", "OpenTofu", "Node.js", "Vue"],
    summary: "A real-time chat app, built, shipped and watched like a live service.",
    intro:
      "A real-time chat app with boxes, channels and private messages, and everything a live service needs around it: checked on every push, deployed to Kubernetes from Git, watched on dashboards, and rebuilt from code with one command.",
    figures: [
      ["0", "failed of 47,866 requests"],
      ["2 → 5", "API copies, on demand"],
      ["50 ms", "p95 with 300 users"],
    ],
    points: [
      "Vue front end; Node.js and Socket.IO API in several copies, joined through Redis.",
      "GitHub Actions on every push: tests on real PostgreSQL and Redis, a trial deploy, a Trivy scan.",
      "Helm chart with an autoscaler; Argo CD deploys from Git; Prometheus, Grafana and Loki watch it.",
      "Platform kept as code in OpenTofu; the live cluster was imported without a reinstall.",
    ],
    source: "https://github.com/feliciavale/chatterbox",
    plates: [
      { src: "/img/chatterbox-chat.png", alt: "Chatter Box: a box's #general channel with messages, the box list and members", caption: "A box’s channel.", position: "left top" },
      { src: "/img/chatterbox-mobile.png", alt: "Chatter Box chat on a phone-sized screen", caption: "On a phone." },
      { src: "/img/chatterbox-autoscaling.png", alt: "Grafana dashboard during a 300-user load test: API copies rise from 2 to 5 and fall back to 2", caption: "The autoscaler at work." },
      { src: "/img/chatterbox-pipeline.png", alt: "Diagram: git push, GitHub repository, GitHub Actions, container registry, Argo CD, Chatter Box in Kubernetes", caption: "From git push to the cluster." },
    ],
  },
  {
    id: "cafelingo",
    ordinal: "Work the second",
    name: "Cafélingo",
    subtitle: "A Cafe Finder for Jabodetabek",
    tech: ["Next.js", "Supabase", "PostGIS", "MapLibre", "Python"],
    summary: "Every cafe in an area of Jabodetabek, on one map.",
    intro:
      "A live map of the cafes of Jakarta, Bogor, Depok, Tangerang and Bekasi. Search an area by name, or use your own location, for addresses and directions.",
    figures: [
      ["16,565", "cafes on the map"],
      ["1,839", "confirmed by OpenStreetMap"],
      ["970", "kelurahan and desa"],
    ],
    points: [
      "Whole-area search in PostGIS: “Tanjung Duren” finds every cafe inside its official boundary.",
      "Forgiving search with pg_trgm: “alam sutra” still finds Alam Sutera, and areas with more cafes rank first.",
      "A Python and DuckDB pipeline merges duplicates and checks Overture Maps pins against OpenStreetMap.",
      "Visitors can report a wrong pin or a closed cafe, in a table only the owner can read.",
    ],
    live: "https://cafelingo.vercel.app",
    source: "https://github.com/feliciavale/cafelingo",
    plates: [
      { src: "/img/cafelingo-map.png", alt: "Cafélingo showing the 136 cafes in Tanjung Duren, as a list and as pins on a map", caption: "The map and its list.", position: "left top" },
      { src: "/img/cafelingo-area.png", alt: "The boundary of Tanjung Duren drawn on the map with a pin for every cafe inside it", caption: "A whole area, outlined." },
      { src: "/img/cafelingo-search.png", alt: "Cafélingo search box, quick areas, radius setting and list of cafes", caption: "Search and results." },
      { src: "/img/cafelingo-cafe.png", alt: "Details of one cafe: its address, a note that OpenStreetMap confirms the location, and a directions button", caption: "One cafe, confirmed.", position: "right bottom" },
    ],
  },
  {
    id: "sentinel",
    ordinal: "Work the third",
    name: "Sentinel",
    subtitle: "Fraud Detection Platform",
    tech: ["Python", "FastAPI", "XGBoost", "SHAP", "Next.js", "TypeScript"],
    summary: "An explainable fraud-scoring API and dashboard.",
    intro:
      "A multi-model fraud-detection API with a dashboard that explains itself. Every score arrives with the features that moved it, so a reviewer sees not only that a payment was flagged, but why.",
    figures: [
      ["0.994", "PR-AUC, XGBoost"],
      ["1,263", "of 1,264 frauds caught"],
      ["~0.2%", "false-alarm rate"],
    ],
    points: [
      "Separate detectors for phone-wallet transfers and online card payments, trained on public fraud datasets.",
      "Found and removed data leakage; SHAP explanations attached to every score.",
      "Next.js dashboard with a private history of checks, analytics and a plain-language model report.",
      "pytest suite run on every push with GitHub Actions CI.",
    ],
    source: "https://github.com/feliciavale/fraud-detection-platform",
    plates: [
      { src: "/img/sentinel-landing.png", alt: "Sentinel scoring a payment at 0.9999 and listing the factors that raised the risk", caption: "A scored payment.", position: "left top" },
      { src: "/img/sentinel-history.png", alt: "Sentinel history of checks with the explanation for one result", caption: "The history of checks." },
      { src: "/img/sentinel-performance.png", alt: "Sentinel model performance page in plain words", caption: "Model performance." },
      { src: "/img/sentinel-analytics.png", alt: "Sentinel analytics: checks per day and score distribution", caption: "Analytics." },
    ],
  },
  {
    id: "brokebuddies",
    ordinal: "Work the fourth",
    name: "BrokeBuddies",
    subtitle: "Split the Bill",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Gemini API"],
    summary: "Split a restaurant bill by what each person ordered.",
    intro:
      "A live web app for splitting a restaurant bill by what each person actually ordered. Snap the receipt and the items fill themselves in; tax and service are shared in proportion; everyone sees exactly how to pay back the one who paid.",
    points: [
      "AI receipt scanning with the Gemini API, and an OCR fallback.",
      "Google OAuth, or a name-only guest sign-in kept in an encrypted cookie.",
      "Groups with invite links, per-group balances and a settle-up algorithm that suggests the fewest transfers.",
      "Pay-back by bank account or QRIS with the amount already filled in; dark mode throughout.",
    ],
    live: "https://brokebuddies.vercel.app",
    source: "https://github.com/feliciavale/brokebuddies",
    plates: [
      { src: "/img/brokebuddies-landing.png", alt: "BrokeBuddies landing page with Google and guest sign-in", caption: "The front door.", position: "left top" },
      { src: "/img/brokebuddies-group.png", alt: "BrokeBuddies group page with settle-up, bills and members", caption: "A group, settling up." },
      { src: "/img/brokebuddies-result.png", alt: "BrokeBuddies bill result showing each person's share and how to pay back", caption: "Each share, and how to pay." },
      { src: "/img/brokebuddies-mobile-dark.png", alt: "BrokeBuddies bill result in dark mode on a phone", caption: "Dark mode, on a phone." },
    ],
  },
  {
    id: "tweetie",
    ordinal: "Work the fifth",
    name: "Tweetie",
    subtitle: "A Social Network",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod"],
    summary: "A full-stack Twitter/X clone with real-time notifications.",
    intro:
      "A full-stack Twitter/X clone, built to learn a modern web application from start to finish — from the first schema to a deployed product with a managed Postgres database.",
    points: [
      "A relational schema for a social network — follows, likes, reposts, nested comments, notifications — evolved through migrations.",
      "An authenticated REST-style API on Next.js route handlers, with every input validated by Zod and JWT auth.",
      "Privacy rules enforced on the server: private accounts and follow requests.",
      "Real-time notifications delivered with Server-Sent Events; deployed to Vercel.",
    ],
    live: "https://tweetie-app.vercel.app",
    source: "https://github.com/feliciavale/tweetie-app",
  },
  {
    id: "leafy",
    ordinal: "Work the sixth",
    name: "Leafy",
    subtitle: "Plant Detection",
    tech: ["React Native", "Expo", "TensorFlow.js", "Wikipedia API"],
    summary: "Identify a plant from a photograph, on the phone.",
    intro:
      "A mobile app that names a plant from a single photograph and then tells you about it — order, family, genus and a short description — with the model running on the phone itself.",
    points: [
      "Take a photo with the camera (front or back) or choose one from the gallery.",
      "A pre-trained CNN, bundled as a TensorFlow.js graph model, classifies the image after resizing it to 224 × 224.",
      "The prediction is mapped to one of seven species the model was trained on.",
      "A description is fetched from Wikipedia and the order, family and genus from Wikidata, with a link to read more.",
    ],
  },
];

export const tweetieFeatures = [
  "Posts", "Likes", "Reposts", "Quote posts", "Threaded comments",
  "Follows", "Private accounts", "Follow requests", "Profile stats",
  "Direct messages", "Live notifications", "Server-side privacy",
];

export const leafySpecies = [
  "Common guava", "Ivy tree", "Garden geranium", "Painter’s palette",
  "Ti", "Callistemon hybridus", "Sago cycad",
];

export const education = [
  { school: "BINUS University", detail: "Bachelor of Computer Science — Software Engineering", dates: "2023 – 2027", place: "Tangerang Selatan, Indonesia" },
  { school: "Gandhi School Ancol", detail: "Cambridge — IGCSE, O Level, A Level", dates: "2010 – 2023", place: "Jakarta Utara, Indonesia" },
];

export const honours = ["<b>Finalist</b>, SoCS Hackathon — BINUS × Microsoft (2024)."];
export const service = [
  "Volunteer at Panti Lansia Santa Anna (PKM, KMK BINUS) and at Depo Pelestarian Lingkungan Tzu Chi, Banten (2024).",
];

export const skills: { title: string; items: string[] }[] = [
  { title: "Languages of code", items: ["JavaScript", "TypeScript", "Python", "T-SQL", "PostgreSQL", "Java", "C#"] },
  { title: "Frameworks & craft", items: ["Node.js", "Express.js", "Next.js", "React", "React Native", "FastAPI", "REST APIs", "JWT / OAuth", "Prisma", "Tailwind CSS", "Chart.js", "MapLibre"] },
  { title: "Data, tools & delivery", items: ["SQL Server", "Supabase", "PostGIS", "DuckDB", "pandas", "scikit-learn", "XGBoost", "SHAP", "Git", "GitHub Actions", "pytest", "Docker", "Kubernetes", "Helm", "Argo CD", "Prometheus", "Grafana", "OpenTofu", "Vercel"] },
];

export const tongues: [string, string][] = [
  ["Indonesian", "native"],
  ["English", "professional"],
  ["Korean", "basic"],
  ["Chinese", "basic"],
];
