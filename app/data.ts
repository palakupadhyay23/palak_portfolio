// All portfolio content lives here, taken from the resume.
// Edit this file to update the site; components only render it.

export const profile = {
  name: "Palak Upadhyay",
  initials: "PU",
  title: "Senior Software Engineer",
  focus: ["Full Stack", "Backend", "AI Systems"],
  location: "Remote, India",
  email: "palakup1998@gmail.com",
  linkedin: "https://www.linkedin.com/in/palak23upadhyay",
  linkedinHandle: "in/palak23upadhyay",
  github: "https://github.com/palakupadhyay23",
  githubHandle: "palakupadhyay23",
  resume: "https://drive.google.com/file/d/1yGPv0MEm86fPz8skAuYSZL6MRBARFp4Y/view?usp=sharing",
  tagline:
    "I build full-stack, backend and AI-powered systems: semantic search on vector databases, data pipelines at catalog scale, and mobile and web apps people use every day.",
  about: [
    "I'm a Senior Software Engineer with 3.5+ years of experience across React Native, React.js, Next.js, TypeScript, Python, Node.js and AWS.",
    "Today I work on Cannabee, a multi-state product discovery app with AI chat, where I build semantic search on Qdrant with OpenAI embeddings, Python ETL pipelines for a 375K+ product catalog, and serverless APIs on AWS Lambda. I lead a team of three engineers and care about system design, CI/CD and performance.",
    "Before that I built offline-first field apps at Innovapptive and search and recommendation features for millions of viewers at Zee Entertainment.",
  ],
  keywords: [
    "LLM integration",
    "Semantic search",
    "Vector databases",
    "ETL pipelines",
    "React Native",
    "Next.js",
    "AWS serverless",
    "System design",
    "Team lead",
  ],
};

export const heroStats = [
  { value: 3.5, suffix: "+", decimals: 1, label: "Years experience" },
  { value: 375, suffix: "K+", label: "Products indexed" },
  { value: 30, suffix: "", label: "Lambda APIs built" },
  { value: 3, suffix: "", label: "Engineers led" },
];

export type Job = {
  role: string;
  company: string;
  place?: string;
  period: string;
  context?: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "SDE-3 (Software Development Engineer III)",
    company: "Sanvro Technologies",
    place: "Remote",
    period: "Jul 2025 — Present",
    context: "Client project: Cannabee, a multi-state product discovery app with AI chat.",
    points: [
      "Implemented AI semantic search on a shared Qdrant vector database with OpenAI embeddings; reconciled the index with MySQL to 0 missing, stale or orphaned vectors across 375,921 active products.",
      "Developed Python ETL pipelines ingesting 3 sources (Dutchie, Weedmaps, Leafly) on AWS (S3, EC2): ~447K products, ~704K listings, 1,546 stores, 4,439 brands; cut a projected 15-hour load to 13 minutes.",
      "Built 30 internal REST APIs on AWS Lambda (Python) to decouple the Go LLM chat service from MySQL.",
      "Automated data cleaning rules, tested on 66,839 product names with 0 unwanted records in a 9-dataset dry run.",
      "Built the in-app welcome experience across a React Native (TypeScript) app and the Go LLM chat service over WebSockets, plus GPS-based location access to meet App Store requirements.",
      "Set up CI/CD (Bitbucket Pipelines) to deploy the Go chat service to AWS EC2, and upgraded 40+ AWS Lambda functions to Python 3.12.",
    ],
    stack: ["Python", "Qdrant", "OpenAI", "MySQL", "AWS Lambda", "S3", "EC2", "React Native", "TypeScript", "Go", "WebSockets", "Bitbucket Pipelines"],
  },
  {
    role: "Full Stack Engineer",
    company: "Innovapptive Global Solutions",
    period: "Jun 2024 — Oct 2024",
    points: [
      "Built the Operations and Components modules of the mWorkOrder 2.0 React Native app (dynamic forms, SAP integration), cutting user interaction steps by 30%.",
      "Contributed to offline-first sync with Realm DB, letting field technicians work offline and sync to SAP on reconnect.",
      "Used Mixpanel analytics to find user pain points and reworked component handling, reducing sync errors by 25%.",
    ],
    stack: ["React Native", "Realm DB", "SAP", "Mixpanel", "Redux"],
  },
  {
    role: "SDE-I (Software Development Engineer I)",
    company: "Zee Entertainment Enterprises Limited",
    period: "Apr 2022 — Mar 2024",
    points: [
      "Built Hybrid Search (debounced suggestions, top/recent and voice search) in React, cutting API calls by 35%.",
      "Delivered the UpNext widget, recommending content from viewing history before end credits; retention up 20%.",
      "Built For You and Celebrity pages (Next.js, React, GraphQL, Emotion CSS): interaction +25%, data-fetch load -30%.",
      "Used Mixpanel insights to refine user flows and resolve production issues quickly.",
    ],
    stack: ["React", "Next.js", "GraphQL", "Emotion CSS", "Mixpanel"],
  },
];

export type ProjectCategory = "AI" | "Data" | "Backend" | "Frontend" | "Mobile";

export type Project = {
  title: string;
  org: string;
  icon: string;
  categories: ProjectCategory[];
  problem: string;
  solution: string;
  impact: string;
  metrics: { value: string; label: string }[];
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "AI Semantic Product Search",
    org: "Cannabee · Sanvro",
    icon: "🔎",
    categories: ["AI", "Backend"],
    problem:
      "Users searched a large multi-state catalog in natural language, and keyword search missed intent. The vector index also drifted from the source database.",
    solution:
      "Semantic search on a shared Qdrant vector database with OpenAI embeddings, plus a reconciliation job that compares every vector with MySQL.",
    impact: "Search by meaning across the whole catalog, with an index that matches the database exactly.",
    metrics: [
      { value: "375,921", label: "active products" },
      { value: "0", label: "missing / stale vectors" },
      { value: "1", label: "shared index" },
    ],
    stack: ["Qdrant", "OpenAI embeddings", "Python", "MySQL"],
  },
  {
    title: "Multi-Source ETL Pipeline",
    org: "Cannabee · Sanvro",
    icon: "🛠️",
    categories: ["Data", "Backend"],
    problem:
      "Product, store and brand data came from three marketplaces in different shapes, and a full load was projected to take 15 hours.",
    solution:
      "Python ETL pipelines on AWS S3 and EC2 that ingest, clean, validate and reconcile data from Dutchie, Weedmaps and Leafly, with automated cleaning rules.",
    impact: "One consistent catalog, loaded in minutes instead of hours.",
    metrics: [
      { value: "15h → 13m", label: "load time" },
      { value: "~704K", label: "listings" },
      { value: "4,439", label: "brands" },
    ],
    stack: ["Python", "AWS S3", "EC2", "Selenium", "MySQL"],
  },
  {
    title: "Serverless Data APIs for LLM Chat",
    org: "Cannabee · Sanvro",
    icon: "⚡",
    categories: ["Backend", "AI"],
    problem: "The Go LLM chat service read MySQL directly, tying chat releases to database changes.",
    solution:
      "30 internal REST APIs on AWS Lambda (Python) between the chat service and MySQL, CI/CD for the chat service to EC2, and 40+ Lambdas upgraded to Python 3.12.",
    impact: "Chat and data evolve independently, with automated deploys.",
    metrics: [
      { value: "30", label: "REST APIs" },
      { value: "40+", label: "Lambdas upgraded" },
      { value: "CI/CD", label: "to EC2" },
    ],
    stack: ["AWS Lambda", "API Gateway", "Python", "Go", "Bitbucket Pipelines"],
  },
  {
    title: "AI Chat Welcome Experience",
    org: "Cannabee · Sanvro",
    icon: "💬",
    categories: ["Mobile", "AI"],
    problem: "New users opened the AI chat with no guidance, and the app needed location access that met App Store rules.",
    solution:
      "An in-app welcome flow across the React Native (TypeScript) app and the Go LLM chat service over WebSockets, with GPS-based location access.",
    impact: "A guided first conversation and App Store-compliant location handling.",
    metrics: [
      { value: "RN + Go", label: "end to end" },
      { value: "WS", label: "real-time" },
      { value: "GPS", label: "location access" },
    ],
    stack: ["React Native", "TypeScript", "Go", "WebSockets"],
  },
  {
    title: "mWorkOrder 2.0",
    org: "Innovapptive",
    icon: "📱",
    categories: ["Mobile"],
    problem: "Field technicians lost connectivity on site and needed too many steps to complete work orders.",
    solution:
      "Operations and Components modules with dynamic forms and SAP integration, plus offline-first sync with Realm DB.",
    impact: "Fewer steps for technicians and fewer sync failures.",
    metrics: [
      { value: "-30%", label: "interaction steps" },
      { value: "-25%", label: "sync errors" },
      { value: "Offline", label: "first" },
    ],
    stack: ["React Native", "Realm DB", "SAP", "Mixpanel"],
  },
  {
    title: "Hybrid Search & UpNext",
    org: "Zee Entertainment",
    icon: "🎬",
    categories: ["Frontend"],
    problem: "Search fired too many API calls, and viewers left when a show ended.",
    solution:
      "Hybrid Search with debounced suggestions, top/recent and voice search; the UpNext widget recommending content from viewing history; For You and Celebrity pages in Next.js and GraphQL.",
    impact: "Lighter search traffic and more viewers staying for the next title.",
    metrics: [
      { value: "-35%", label: "API calls" },
      { value: "+20%", label: "retention" },
      { value: "+25%", label: "interaction" },
    ],
    stack: ["React", "Next.js", "GraphQL", "Emotion CSS"],
  },
];

export const skillGroups = [
  { icon: "🎨", title: "Frontend", items: ["React Native", "React.js", "Next.js", "Expo", "Redux Toolkit", "Redux-Saga", "React Query", "React Hooks", "GraphQL", "Emotion CSS", "HTML5", "CSS3"] },
  { icon: "⌨️", title: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "Go (working knowledge)"] },
  { icon: "🧩", title: "Backend", items: ["Node.js", "Sequelize", "REST APIs", "API design", "AWS Lambda", "WebSockets"] },
  { icon: "🤖", title: "AI & Search", items: ["LLM integration", "OpenAI embeddings", "Semantic search", "Vector search"] },
  { icon: "🗄️", title: "Databases", items: ["MySQL", "Qdrant", "Realm DB", "Schema migrations"] },
  { icon: "☁️", title: "Cloud & DevOps", items: ["AWS S3", "EC2", "Lambda", "API Gateway", "RDS", "Cognito", "AWS SAM", "CI/CD", "Bitbucket Pipelines", "Git"] },
  { icon: "🔁", title: "Data Engineering", items: ["ETL pipelines", "Data ingestion", "Selenium scraping", "Data validation", "Data reconciliation"] },
  { icon: "🧪", title: "Testing & Tools", items: ["Jest", "Python unittest", "ESLint", "Mixpanel", "Jira", "Figma"] },
];

export const impact = [
  { value: 98, suffix: "%", label: "Faster data load", desc: "A projected 15-hour catalog load cut to 13 minutes." },
  { value: 0, suffix: "", label: "Orphaned vectors", desc: "Qdrant index reconciled with MySQL across 375,921 products." },
  { value: 35, suffix: "%", label: "Fewer API calls", desc: "Debounced Hybrid Search at Zee Entertainment." },
  { value: 30, suffix: "%", label: "Fewer user steps", desc: "mWorkOrder 2.0 Operations and Components modules." },
  { value: 25, suffix: "%", label: "Fewer sync errors", desc: "Reworked component handling guided by Mixpanel." },
  { value: 20, suffix: "%", label: "Higher retention", desc: "UpNext widget recommending content before end credits." },
];

export const education = {
  degree: "B.E. in Computer Science",
  school: "BMS Institute of Technology & Management",
  period: "2018 — 2022",
  score: "CGPA 8.4",
};

export const achievements = [
  { icon: "🤾", tag: "Sports", title: "National Handball Championship", desc: "Represented at the national level in handball." },
  { icon: "🎓", tag: "Education", title: `${education.degree}`, desc: `${education.school} · ${education.period} · ${education.score}` },
  { icon: "🧭", tag: "Leadership", title: "Leads a team of three engineers", desc: "Code review, system design and delivery on a production AI app." },
];
