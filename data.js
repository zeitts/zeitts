// TODO: after `terraform apply`, run `terraform output -raw api_url` and paste the URL here
const contactApiUrl = "https://mkmivua3t9.execute-api.us-east-1.amazonaws.com";

const bio = {
  name: "Nicolas Macias",
  title: "Senior Backend Engineer & Cloud Architect",
  tagline: "I build backends that don't break — and games that do.",
  about: [
    "I'm a Senior Software Engineer based in Medellín, Colombia, with 6+ years designing highly scalable backend systems and event-driven cloud infrastructure. I specialize in Node.js, TypeScript, and the AWS ecosystem, and I've spent most of my career at Globant as a consultant for teams at Disney, Warner Bros. Discovery, and others.",
    "I've built systems that process millions of media distribution workflows daily, architected async pipelines with Kafka, SQS, and DynamoDB at scale, and helped teams ship faster with better CI/CD and AI-assisted tooling.",
    "When I'm not in production code, I make games. Every year I join the Global Game Jam with a tight crew in Medellín and build something weird and fun in 48 hours.",
  ],
  photo: "assets/photo.jpg",  // TODO: drop your photo here
  email: "nicolas199913@hotmail.com",
  github: "https://github.com/zeittgeist",
  linkedin: "https://linkedin.com/in/nicolasmaciasc",
};

const experience = [
  {
    role: "Software Engineer — Warner Bros. Discovery AdTech",
    company: "Globant",
    period: "Jan 2026 – Mar 2026",
    description: [
      "Built CLI tools in Golang that cut manual data-creation workflows from days down to under 5 minutes.",
      "Integrated AI-driven tooling (Gemini CLI, Claude Code) with custom agents and skills to automate team workflows.",
      "Led AWS cost optimization and data retention investigations, producing docs to guide future infrastructure scaling.",
      "Managed deployments and infrastructure with Kubernetes and Terraform.",
    ],
  },
  {
    role: "Software Engineer — Disney SIP CO",
    company: "Globant",
    period: "Oct 2022 – Dec 2025",
    description: [
      "Designed and maintained high-concurrency cloud applications (Node.js + AWS) for media distribution workflows processing ~3M runs daily.",
      "Modernized infrastructure with Terraform and Docker, unifying tooling and significantly reducing technical debt.",
      "Architected async communication using Kafka, AWS SQS, and SNS for background workflow orchestration.",
      "Guaranteed data consistency and idempotency across distributed microservices with MongoDB and DynamoDB.",
    ],
  },
  {
    role: "Software Engineer — Tyco CCaaS & Weld North Lectura",
    company: "Globant",
    period: "Dec 2020 – Oct 2022",
    description: [
      "Led development and prototyping of a command-center streaming platform using React and Redux.",
      "Established code review standards and adopted Lerna for efficient monorepo management.",
      "Maintained React/Angular distributed apps, improving stability with Jest and contributing to a cross-product rebrand.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Creci",
    period: "Nov 2019 – Dec 2020",
    description: [
      "Engineered the core credit-request workflow with Node.js and Angular; S3 uploads automatically triggered AWS Textract for seamless document analysis.",
      "Built real-time session tracking with Redis and DynamoDB to improve UX and funnel conversion.",
      "Developed on-demand CSV report generation via MySQL and AWS Lambda for internal business analysts.",
    ],
  },
];

const education = [
  {
    degree: "BS, Informatic Engineering",
    institution: "Politécnico Jaime Isaza Cadavid",
    period: "Jan 2017 – Sep 2023",
    notes: "Medellín, Colombia",
  },
];

const projects = [
  // ── Ranked by technical complexity ──────────────────────────
  {
    name: "author",
    description: "A self-hostable user & access management server. Manage users, groups, and permissions with JWT RS256 auth, PostgreSQL read/write pools, and zero vendor lock-in. Designed to scale horizontally.",
    tags: ["Go", "PostgreSQL", "JWT", "Docker", "Auth"],
    url: "https://github.com/zeittgeist/author",
    demo: "",
  },
  {
    name: "blockchain-voter",
    description: "A distributed voting API backed by a custom blockchain. Nodes join a shared network, submit votes as transactions, and results are computed from the validated chain — all in Go.",
    tags: ["Go", "Blockchain", "Distributed Systems", "REST API"],
    url: "https://github.com/zeittgeist/blockchain-voter",
    demo: "",
  },
  {
    name: "vote-platform",
    description: "A full-stack electoral voting platform frontend. Voters authenticate, cast their vote, and see live results. Includes a separate admin dashboard for managing candidates. Built with React and TypeScript, containerized with Docker and nginx.",
    tags: ["React", "TypeScript", "SCSS", "Docker"],
    url: "https://github.com/zeittgeist/vote-platform",
    demo: "",
  },
  {
    name: "kickstart",
    description: "My archive of Google Kickstart competition solutions, organized by round. Built to practice algorithmic thinking and grow a library of reusable Go utilities.",
    tags: ["Go", "Algorithms", "Competitive Programming"],
    url: "https://github.com/zeittgeist/kickstart",
    demo: "",
  },
  {
    name: "transactions",
    description: "A small React app for managing and visualizing financial transactions. A focused frontend exercise in component design and state management.",
    tags: ["React", "JavaScript", "CSS"],
    url: "https://github.com/zeittgeist/transactions",
    demo: "",
  },
  // ── Global Game Jam ──────────────────────────────────────────
  {
    name: "Kamaina",
    description: "GGJ 2026. A mobile game (Android) built in 48 hours with a small crew in Medellín. I handled programming alongside Sergio Rojas, with art by Sofía Montoya & David Ballesteros.",
    tags: ["Unity", "C#", "Game Jam", "Mobile", "Android"],
    url: "https://soyelchecho.github.io/GlobalGameJam2026/",
    demo: "https://soyelchecho.github.io/GlobalGameJam2026/",
  },
  {
    name: "Pezcuela: La venganza",
    description: "GGJ 2025 · Theme: Bubble. Bobby, a small fish who failed his underwater school exam, escapes to confront the bullies who wronged him. A 2.5D puzzle built in 48 hours.",
    tags: ["Unity", "C#", "Game Jam", "2.5D", "Puzzle"],
    url: "https://globalgamejam.org/games/2025/pescuela-la-venganza-0",
    demo: "",
  },
  {
    name: "MoonLaugh",
    description: "GGJ 2024 · Theme: Make Me Laugh. Enchanted playing cards escape a circus to reach the Moon for one final show. A chaotic, joyful card-based platformer.",
    tags: ["Unity", "C#", "FMOD", "Game Jam", "Platformer"],
    url: "https://globalgamejam.org/games/2024/moonlaugh-6",
    demo: "",
  },
];
