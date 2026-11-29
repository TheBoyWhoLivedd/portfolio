export const socialMediaLinks = [
  {
    href: "https://github.com/TheBoyWhoLivedd",
    name: "GitHub",
    d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z",
    viewBox: "0 0 16 16",
  },
  {
    href: "https://x.com/ayesigwar",
    name: "X",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    viewBox: "0 0 24 24",
  },
  {
    href: "https://www.linkedin.com/in/ayesigwar/",
    name: "LinkedIn",
    d: "M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z",
    viewBox: "0 0 24 24",
  },
];

export const experiences = [
  {
    startYear: "Feb 2026",
    endYear: "Present",
    position: "Applied AI Engineer",
    company: "Ezro",
    url: "https://ezro.app",
    responsibilities:
      "Sole engineer on Ezro, an AI support agent for small businesses that handles customer conversations across chat, email, SMS, WhatsApp and phone and follows plain-English procedures written by the business owner. Built the agent runtime over the Claude and OpenAI APIs with resumable runs and human approval, an MCP server with OAuth, REST and GraphQL integrations with Shopify and Jobber, a 453-case eval suite that every prompt, tool or model change must pass, and phone calls over Twilio SIP and LiveKit.",
    technologies: [
      "TypeScript",
      "Node.js",
      "Bun",
      "PostgreSQL",
      "pgvector",
      "Claude API",
      "MCP",
      "OpenTelemetry",
      "Twilio",
      "LiveKit",
    ],
  },
  {
    startYear: "June 2020",
    endYear: "Present",
    position: "Founding Engineer",
    company: "Hitaji Technologies",
    url: "https://hitajitechnologies.com/",
    previousRoles: ["Full Stack Developer (Part-Time)"],
    responsibilities:
      "Founding engineer since 2020; I stepped away for the full-time contracts below and returned between them. Hitaji 360 is a production platform of 8 backend services across identity, payments, notifications, AI, and vertical products. Architected Hitaji Bot, whose generated changes have produced 60+ merged pull requests across 10+ microservices. Built a shared authorization registry for 97 LLM-callable capabilities and shipped URA EFRIS e-invoicing with RSA authentication and AES-encrypted fiscal submissions.",
    technologies: [
      "React",
      "React Native",
      "NestJS",
      ".NET",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "LangSmith",
      "Docker",
    ],
  },
  {
    startYear: "Sept 2025",
    endYear: "Jan 2026",
    position: "Software Engineer",
    company: "Trilogy (Khoros)",
    url: "https://www.khoros.com/",
    responsibilities:
      "AWS cost engineering across Khoros' enterprise SaaS products. Cut CloudWatch GetMetricData spend on one production account by 71% (about $181K a year, measured in Cost Explorer after the change) through Datadog integration consolidation and Python automation. Led an ElastiCache consolidation toward a $146K/year savings target, migrating 60 of 90 Redis clusters to shared Valkey infrastructure before handoff. Analyzed CloudFront traffic exceeding 100M daily requests with Athena and Parquet to identify cache and origin-bandwidth savings.",
    technologies: [
      "AWS",
      "Python",
      "ElastiCache",
      "Datadog",
      "CloudFront",
      "Athena",
    ],
  },
  {
    startYear: "Jan 2025",
    endYear: "Sept 2025",
    position: "Software Design Engineer",
    company: "Elite Software Automation",
    url: "https://elitesoftwareautomation.com/",
    responsibilities:
      "Built operational systems for clients in auto finance, nonprofit, and education. AutoFinance360 unified sales, underwriting, inventory, and collections for a multi-entity dealership group; its pre-deal risk checks reduced early loan defaults by 18%. Also delivered GPS-backed inventory audit trails across 6+ sites and 15+ member and donation workflows with OCR-assisted reconciliation.",
    technologies: [
      "React",
      "Node.js",
      "Workflow Automation",
      "System Design",
      "OCR",
    ],
  },
  {
    startYear: "July 2024",
    endYear: "Dec 2024",
    position: "AI Training Engineer, Pod Lead, Google DeepMind project",
    company: "Turing",
    url: "https://www.turing.com/",
    responsibilities:
      "Evaluated Gemini against real open-source parsers, linters, and build tools. Authored and reviewed 200+ tasks that converted observed model failures into evaluation and RLHF training data for code generation.",
    technologies: ["Model Evaluation", "RLHF", "Node.js", "React", "Python"],
  },
  {
    startYear: "June 2022",
    endYear: "June 2024",
    position: "Software Engineer",
    company: "Uganda Revenue Authority",
    url: "https://ura.go.ug/en/",
    responsibilities:
      "Built internal platforms for Uganda's national tax authority. Delivered the React and Java/Quarkus AEOI Portal used by 30+ financial institutions to submit CRS/FATCA account data. Replaced spreadsheet-based compliance work with automated case routing, penalty assessment, status tracking, and escalation workflows, alongside project, leave, and VAT tooling used across divisions.",
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Java",
      "Quarkus",
      "MongoDB",
      "Docker",
    ],
  },
];

export const projects = [
  {
    title: "Ezro — AI Customer Support Agent",
    slug: "ezro",
    description:
      "Ezro is an AI support agent for small businesses. It handles customer conversations across chat, email, SMS, WhatsApp and phone, follows plain-English procedures written by the business owner, and takes real actions inside the tools the business already uses.",
    url: "https://ezro.app",
    imageSrc: "",
    technologies: [
      "TypeScript",
      "Bun",
      "PostgreSQL",
      "pgvector",
      "Claude API",
      "MCP",
      "OpenTelemetry",
      "Twilio",
      "LiveKit",
    ],
    isNDA: false,
    clientProblem:
      "Most small businesses cannot staff every support channel all day, and standard chatbots only get halfway through the job. Even after a bot answers the question, a person still has to step in to look up the order, move the booking or issue the refund. Letting a model act inside live business systems raises the stakes, though: showing one customer another customer's record isn't a harmless mistake, it's a data breach.",
    solution:
      "I built a custom agent runtime on top of the Claude and OpenAI APIs, with tool calling, structured output held to a schema and a cost budget for every run. An incoming message queues its agent run inside the same database transaction, and every model step is written to a log before it is acted on, so a crashed run picks up right where it left off. To prevent data leaks, application code checks who owns a record against the customer's verified identity before the model ever sees it, and fails closed on any mismatch. Actions held by policy pause and wait for a person's approval.",
    keyFeatures: [
      "Custom agent runtime: built directly on the Claude and OpenAI APIs with tool calling, strict output schemas and per-run cost caps",
      "Crash-resilient execution: every model step is persisted before it is acted on, so an interrupted run resumes cleanly from its step log",
      "Verified SaaS integrations: connects to Shopify, Jobber and calendar APIs over REST and GraphQL, checking record ownership in code before any data reaches the model",
      "Idempotent webhooks: Twilio and Meta webhooks are signature-checked and deduplicated by event ID, so a retry never triggers a second action",
      "MCP server with granular permissions: built on the official TypeScript SDK with OAuth and a consent screen where the owner chooses exactly what an agent may do",
      "Observability and human handoff: every run and model step is an OpenTelemetry span, and a handoff passes the full conversation to staff",
      "Outcome-based eval suite: 453 cases graded on what actually changed in the underlying systems, not on what the agent said",
      "Low-latency voice: phone calls route from Twilio SIP into a self-hosted LiveKit stack for real-time conversations",
    ],
    impact:
      "Prompt, tool and model changes only ship if they beat the noise on a held-out half of the 453-case eval suite, which took the held-out score from 79% to 85% in the first tuning pass. Moving voice answers out of the text-agent loop and into the call model cut phone reply time from 15–30 seconds to about 1.5 seconds in testing.",
    duration: "Feb 2026 – ongoing",
    teamSize: "1 developer",
    role: "Applied AI Engineer",
  },
  {
    title: "Hitaji Bot — Autonomous Coding Agent",
    slug: "hitaji-bot",
    description:
      "An autonomous coding agent that turns Slack requests into validated pull requests across 10+ microservices; 60+ generated pull requests have been merged.",
    url: "",
    imageSrc: "",
    technologies: [
      "TypeScript",
      "Bun",
      "Claude API",
      "LLM Tool-Calling",
      "Git",
      "Docker",
      "Slack API",
    ],
    isNDA: false,
    clientProblem:
      "A change that spans a multi-service architecture is mostly overhead: find the right services, understand their boundaries, wire up local environments in the right order, run the builds, then open the PRs. The thinking is a small fraction of the wall-clock time.",
    solution:
      "I built a streaming agent with 20+ tools for code search, editing, git operations, parallel exploration, and service orchestration. It configures and starts dependent services, then runs builds, tests, and health checks before opening a pull request.",
    keyFeatures: [
      "Slack-driven task intake with autonomous code discovery across 10+ microservices",
      "Streaming tool-calling loop with 20+ tools (ripgrep search, file editing, git operations)",
      "Service orchestration: dynamic env configuration (dotenv + JSON), dependency-ordered startup, health checks",
      "Workspace pooling with pre-warming (5 slots, max 8) and per-repo mutexes to prevent git contention",
      "Two-phase build/test validation and a diff-analysis quality gate before any PR is published",
      "Subagent spawning for parallel codebase exploration",
      "Dual-provider LLM abstraction (Anthropic/OpenAI)",
    ],
    impact:
      "60+ merged pull requests to date. Workspace pooling cut task startup latency by 40–60%.",
    duration: "3 months",
    teamSize: "1 developer",
    role: "AI Engineer & Architect",
  },
  {
    title: "Hitaji Brain — Agent Platform & Sandboxed Code Runtime",
    slug: "hitaji-brain",
    description:
      "A production agent platform with 97 authorized business capabilities and a sandbox where models can analyze live data without directly mutating it.",
    url: "",
    imageSrc: "",
    technologies: [
      "NestJS",
      "TypeScript",
      "QuickJS (WASM)",
      "PostgreSQL",
      "Zod",
      "MCP",
      "LangSmith",
    ],
    isNDA: false,
    clientProblem:
      "Giving an LLM real tools against a real ERP is where most agent projects quietly break. Ninety-odd tools means ninety-odd places to forget a permission check. And the moment you let the model run code so it can read across several endpoints at once, you have handed it the ability to write too.",
    solution:
      "I unified in-app and external-agent tools behind one capability registry and authorization boundary. For multi-step analysis, LLM-authored TypeScript runs in a QuickJS/WASM isolate with per-user read-only bindings, budgets, and deadlines. Writes are structurally unavailable inside the sandbox; proposed actions return to the user for confirmation.",
    keyFeatures: [
      "97 LLM-callable capabilities across ERP, HR, and task domains behind a single authorization path — agents inherit exactly the role checks the REST API enforces",
      "Code mode: LLM-authored TypeScript executes in a QuickJS WASM isolate over read-only bindings, with a host-side read budget and wall-clock deadline",
      "Writes are structurally impossible from inside the sandbox — the model returns a proposed action, and the backend turns it into a human confirmation card",
      "Replaced the sandbox's async runtime after isolating a WASM corruption defect in multi-read workloads, then proposed fixes upstream (see Open-Source Contributions)",
      "Pure WASM — no native addon, no Docker build tooling, runs the same in dev and prod",
      "Retrieval over the product corpus with pgvector; LangSmith tracing end to end",
    ],
    impact:
      "Live in production. Replacing the failing async runtime made multi-read code execution reliable while preserving a portable, pure-WASM deployment.",
    duration: "Ongoing",
    teamSize: "1 developer",
    role: "AI Engineer & Architect",
  },
  {
    title: "Open-Source Engineering — QuickJS Runtime Reliability",
    slug: "open-source",
    description:
      "Diagnosed a WASM runtime corruption failure from a production agent sandbox, published a minimal reproduction, and authored repair PRs for quickjs-emscripten and TanStack AI.",
    url: "",
    links: [
      {
        url: "https://github.com/justjake/quickjs-emscripten/pull/265",
        label: "quickjs-emscripten PR #265",
      },
      {
        url: "https://github.com/TanStack/ai/pull/946",
        label: "TanStack AI PR #946",
      },
      {
        url: "https://github.com/TheBoyWhoLivedd/quickjs-emscripten-asyncify-multi-await-repro",
        label: "Reproduction harness",
      },
    ],
    imageSrc: "",
    technologies: [
      "QuickJS (WASM)",
      "Emscripten",
      "TypeScript",
      "Asyncify",
      "Open Source",
    ],
    isNDA: false,
    clientProblem:
      "The sandbox passed single-call tests but corrupted its reused QuickJS context after multiple sequential awaited host calls. The failure surfaced as a fatal WASM memory error, making it difficult to catch, isolate, or recover from in application code.",
    solution:
      "I reduced the failure to a standalone harness and traced one cause to generated release bindings in quickjs-emscripten: an Asyncify-capable cwrap export omitted `{ async: true }`. I then authored two open repair PRs: one fixes the upstream binding and pending-job path; the other replaces TanStack AI's affected Asyncify bridge with synchronous QuickJS contexts and native promises.",
    keyFeatures: [
      "quickjs-emscripten PR #265: adds the missing async cwrap metadata, an awaitable pending-job driver, and regression coverage for sequential host awaits and context reuse",
      "TanStack AI PR #946: replaces Asyncify tool callbacks with native QuickJS promises and covers sequential calls, concurrent calls, context reuse, timeout handling, and safe disposal",
      "Published a self-contained reproduction harness that isolates the failure boundary and verifies the repair paths",
      "Linked the application failure to quickjs-emscripten issue #258 and documented a concrete root cause for maintainer review",
    ],
    impact:
      "Turned an opaque process-level crash into a reproducible defect with two independently reviewable repair paths: an upstream library fix and a downstream implementation that avoids the affected Asyncify path.",
    duration: "2026",
    teamSize: "1 developer",
    role: "Contributor & PR Author",
  },
  {
    title: "BBS Harness — AI Structural Drawing Analyzer",
    slug: "bbs-harness",
    description:
      "An auditable AI workflow that extracts bar-bending schedules from structural drawings while preserving source evidence and engineer review at the highest-risk stages.",
    url: "",
    imageSrc: "",
    technologies: [
      "LangGraph",
      "TypeScript",
      "Python",
      "Computer Vision",
      "PostgreSQL",
      "LangSmith",
    ],
    isNDA: false,
    clientProblem:
      "Extracting a bar bending schedule from a structural drawing set is a full day of manual counting, and the output feeds straight into procurement and pouring. An error is expensive and effectively permanent. A naive OCR pass does not work: the values only make sense in the context of the region of the drawing they sit in.",
    solution:
      "I built a multi-stage pipeline that starts with page overviews, detects regions with computer vision, then inspects detail and context crops. Every extracted value links back to its source, while typed review gates let engineers correct decomposition and classification without restarting a run.",
    keyFeatures: [
      "Multi-modal progressive inspection: low-res overview → CV region detection → detail + context crop extraction",
      "Evidence linking: every extracted value traces back to its source page and region",
      "Human-in-the-loop review gates at decomposition and classification, as typed interrupt boundaries — approve or edit without restarting the run",
      "Durable Postgres-backed checkpointing for resumable, crash-tolerant orchestration",
      "Token budget management with payload estimation and message pruning for large multi-page documents",
      "Typed event contract (40+ event types) over SSE for live progress, with a full audit trail in Postgres",
    ],
    impact:
      "In an internal evaluation across 40 drawing sets, reduced an approximately eight-hour workflow to under 30 minutes at 94% field-level accuracy while preserving engineer oversight.",
    duration: "Ongoing",
    teamSize: "1 developer",
    role: "AI Engineer",
  },
  {
    title: "Fundify — Investment Club Operating System",
    slug: "fundify",
    description:
      "An investment-club operating system for contributions, loans, fines, payments, and profit distribution, with configurable rules and complete audit trails.",
    url: "https://usefundify.com",
    imageSrc: "/fundify.png",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Stripe",
      "Vercel AI SDK",
    ],
    isNDA: false,
    clientProblem:
      "Investment clubs run on spreadsheets and trust. Contributions, loan interest, fines, and profit splits are all computed by hand, and no two clubs use the same rules. When the numbers are questioned — and they always are — nobody can reconstruct how they were reached.",
    solution:
      "I built configurable contribution, compounding, interest, payment-waterfall, and time-weighted distribution rules so each club can encode its constitution. Multi-step approvals and immutable audit context make every movement of money reconstructable.",
    keyFeatures: [
      "Financial rules engine: three contribution modes, fine compounding, simple/reducing-balance/compound interest, time-weighted profit distribution",
      "Payment waterfall allocation (fines → interest → principal → savings)",
      "Multi-step approval workflows for payments, loans, and distributions, with document attachments via S3 pre-signed URLs",
      "Soft-delete audit tracking — every change is reconstructable",
      "AI accountant assistant over typed tool contracts: read-only financial insight (cash position, member statements, audit events), scoped to club-level permissions",
      "Three-tier SaaS monetization (Stripe) with feature gating enforced at both the UI and server-action boundary",
    ],
    impact:
      "Clubs run their entire financial operation on it — contributions through profit distribution — with every figure traceable back to the rule and the approval that produced it. 188 automated test files, about 108 of them on the money logic.",
    duration: "Ongoing",
    teamSize: "2 developers",
    role: "Full-Stack Developer",
  },
];

export const projectsTableData = [
  {
    year: "2026",
    project: "Ezro — AI Customer Support Agent",
    slug: "ezro",
    madeAt: "Ezro",
    builtWith: [
      "TypeScript",
      "Bun",
      "PostgreSQL",
      "Claude API",
      "MCP",
      "Twilio",
      "LiveKit",
    ],
    links: [
      {
        url: "https://ezro.app",
        label: "ezro.app",
      },
    ],
    isNDA: false,
    description:
      "Ezro is an AI support agent for small businesses. It handles customer conversations across chat, email, SMS, WhatsApp and phone, follows plain-English procedures written by the business owner, and takes real actions inside the tools the business already uses.",
    clientProblem:
      "Most small businesses cannot staff every support channel all day, and standard chatbots only get halfway through the job: a person still has to step in to act.",
    solution:
      "A custom agent runtime with crash-resilient runs, ownership checks in code before the model sees a record, human approval for held actions, an MCP server with OAuth, and a 453-case eval suite that every change must pass.",
  },
  {
    year: "2026",
    project: "Hitaji Brain — Agent Platform & Sandboxed Code Runtime",
    slug: "hitaji-brain",
    madeAt: "Hitaji Technologies",
    builtWith: [
      "NestJS",
      "TypeScript",
      "QuickJS (WASM)",
      "PostgreSQL",
      "MCP",
      "LangSmith",
    ],
    links: [],
    isNDA: false,
    description:
      "The agent layer inside Hitaji 360: 97 LLM-callable capabilities behind a single authorization path, plus a sandbox where the model writes and runs its own TypeScript against live business data without being able to write to it.",
    clientProblem:
      "Ninety-odd agent tools means ninety-odd places to forget a permission check. And letting the model run code so it can read across endpoints hands it the ability to write, too.",
    solution:
      "One capability registry and one authorize() call serving both the in-app chat and external agents. Code mode runs LLM-authored TypeScript in a QuickJS WASM isolate over read-only bindings — the model can loop over reads but can only propose a write, which returns as a human confirmation card.",
  },
  {
    year: "2026",
    project: "Fundify",
    slug: "fundify",
    madeAt: "Hitaji Technologies",
    builtWith: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL"],
    links: [
      {
        url: "https://usefundify.com",
        label: "usefundify.com",
      },
    ],
    isNDA: false,
    description:
      "A SaaS platform for investment clubs and savings groups to track contributions, manage loans, distribute profits, and grow investments together.",
    clientProblem:
      "Investment clubs and savings groups struggle with manual tracking of contributions, loans, and profit distributions, leading to disputes and inefficiencies.",
    solution:
      "Built a comprehensive platform that digitizes all investment club operations — from contribution tracking and loan management to profit distribution and asset monitoring.",
  },
  {
    year: "2026",
    project: "Hitaji Bot — Autonomous Coding Agent",
    slug: "hitaji-bot",
    madeAt: "Hitaji Technologies",
    builtWith: [
      "TypeScript",
      "Node.js",
      "LLM Tool-Calling",
      "Git",
      "Docker",
      "Slack API",
    ],
    links: [],
    isNDA: false,
    description:
      "An autonomous AI coding agent that receives tasks via Slack, discovers relevant code across 10+ microservices, implements changes, validates them, and creates pull requests — all without human guidance.",
    clientProblem:
      "Implementing changes across a multi-service architecture requires understanding service boundaries, managing dependencies, and coordinating deployments — slowing development velocity.",
    solution:
      "Built an autonomous AI agent with a streaming LLM tool-calling loop and 20+ specialized tools for code search, file editing, git operations, and subagent spawning.",
  },
  {
    year: "2026",
    project: "BBS Harness — AI Structural Drawing Analyzer",
    slug: "bbs-harness",
    madeAt: "Hitaji Technologies",
    builtWith: [
      "Python",
      "LangGraph",
      "Computer Vision",
      "PostgreSQL",
      "LLM Agents",
    ],
    links: [],
    isNDA: false,
    description:
      "A multi-stage LangGraph agentic pipeline that extracts bar bending schedules from structural engineering PDFs with human-in-the-loop review gates and crash-resilient orchestration.",
    clientProblem:
      "Structural engineers manually extract bar bending schedule data from complex PDF drawings — a tedious, error-prone process that creates bottlenecks in construction planning.",
    solution:
      "Architected a multi-stage agentic pipeline with HITL review gates, multi-modal progressive inspection, and intelligent token budget management for automated data extraction.",
  },
  {
    year: "2026",
    project: "Hitaji 360",
    slug: "hitaji-360",
    madeAt: "Hitaji Technologies",
    builtWith: [
      "React",
      "React Native",
      "NestJS",
      ".NET",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Expo",
    ],
    links: [
      {
        url: "https://hitaji-360-marketing.vercel.app/",
        label: "hitaji360.com",
      },
    ],
    isNDA: false,
    description:
      "A multi-tenant SaaS platform with shared foundations (payments, chat, notifications, AI, identity) and pluggable vertical products. Currently powering Edu360 for school management across web and mobile.",
    clientProblem:
      "Organizations juggle disconnected tools for payments, communication, scheduling, and operations, each with its own silo. Scaling across industries means rebuilding shared capabilities from scratch.",
    solution:
      "Architected a platform with shared foundations that any vertical product can plug into. The first vertical, Edu360, delivers end-to-end school management across web and mobile apps for administrators, teachers, and parents.",
  },
  {
    year: "2025",
    project: "EduTrack360",
    slug: "edutrack-360",
    madeAt: "Elite Software Automation",
    builtWith: ["React", "Next.js", "System Design", "Node.JS"],
    links: [],
    isNDA: true,
    description:
      "A comprehensive system to manage operational, academic, and administrative workflows for a multi-division nonprofit charter school.",
    clientProblem:
      "A nonprofit charter school was hampered by inefficient and disconnected workflows for student enrollment, staff management, and budgeting, leading to administrative overhead and lack of real-time visibility.",
    solution:
      "I engineered a unified system with modules for student applications (including lottery and waitlist logic), re-enrollment, staff hiring/onboarding, and dynamic budgeting with grant tracking. The system uses rules-driven decision trees to manage complex parallel processes.",
  },
  {
    year: "2025",
    project: "AutoFinance360",
    slug: "autofinance360",
    madeAt: "Elite Software Automation",
    builtWith: ["React", "Node.js", "Workflow Automation", "System Design"],
    links: [],
    isNDA: true,
    description:
      "Engineered an end-to-end dealership operations platform that digitized and unified processes across sales, underwriting, inventory management, and collections for a multi-entity organization.",
    clientProblem:
      "A multi-entity auto finance organization was struggling with fragmented operations across sales, underwriting, inventory management, and collections. Manual processes led to inefficiencies, data silos, and poor customer experience.",
    solution:
      "I designed and engineered a comprehensive dealership operations platform that unified all business processes into a single, cohesive system. The platform automated workflow transitions, integrated all stakeholders, and provided real-time visibility across the entire operation.",
  },
  {
    year: "2025",
    project: "FaithOps Member Engagement System",
    slug: "faith-ops",
    madeAt: "Elite Software Automation",
    builtWith: ["System Design", "Workflow Automation", "React", "Node.js"],
    links: [],
    isNDA: true,
    description:
      "Architected a suite of modular digital systems to drive engagement and retention for a large, multi-entity organization spanning ministry, education, retail, and events.",
    clientProblem:
      "A large, multi-entity organization was facing challenges in driving engagement and retaining members across its diverse operations including ministry, education, retail, and events.",
    solution:
      "I architected a comprehensive suite of modular digital systems to solve this. This included a member lifecycle management system, over 15 program-specific workflows, automated feedback loops for accountability, and a donation and reconciliation workflow with OCR for financial integrity.",
  },
  {
    year: "2024",
    project: "Hitaji Save",
    slug: "hitaji-save",
    madeAt: "Hitaji Technologies",
    builtWith: ["React", "Node.js", "Docker", "AI/ML", "TypeScript"],
    links: [
      {
        url: "https://save.hitajitechnologies.com",
        label: "save.hitajitechnologies.com",
      },
    ],
    isNDA: false,
    description:
      "A smart expense tracking app featuring an AI assistant that helps manage your finances through natural conversation. Users can speak to the AI about their transactions or upload receipt images, and the assistant automatically extracts and logs the transaction details. The AI also provides personalized financial insights and budgeting recommendations based on spending patterns.",
    clientProblem:
      "Personal finance management is often tedious and time-consuming. People struggle to consistently track expenses, categorize transactions, and gain meaningful insights from their spending patterns.",
    solution:
      "I developed an AI-powered expense tracking app that makes financial management conversational and intuitive. Users can simply speak to the AI about their expenses or upload receipt photos, and the system handles all the categorization and tracking automatically.",
  },
  {
    year: "2024",
    project: "AEOI Portal",
    slug: "aeoi-portal",
    madeAt: "Uganda Revenue Authority",
    builtWith: ["React", "NextJS", "TypeScript", "Quarkus", "ShadcnUI"],
    links: [
      {
        url: "https://aeoi-client.vercel.app",
        label: "aeoi-client.vercel.app",
      },
    ],
    isNDA: true,
    description:
      "A highly secure, scalable web application developed to facilitate the automatic exchange of financial data between banks and the Uganda Revenue Authority (URA).",
    clientProblem:
      "The Uganda Revenue Authority needed a secure, compliant system for banks to automatically exchange financial information as required by international tax transparency regulations. Manual processes were error-prone and didn't meet regulatory requirements.",
    solution:
      "I developed a comprehensive portal that enables banks to securely submit customer financial data to URA in compliance with OECD Common Reporting Standard (CRS) requirements. The system ensures data integrity, security, and regulatory compliance.",
  },
  {
    year: "2024",
    project: "Risk Management System",
    slug: "risk-management-system",
    madeAt: "Uganda Revenue Authority",
    builtWith: ["MongoDB", "Node.JS", "TypeScript", "Next.js"],
    links: [
      {
        url: "https://github.com/TheBoyWhoLivedd/dts-penalty-client",
        label: "GitHub Repository",
      },
    ],
    isNDA: true,
    description:
      "A comprehensive risk assessment and management platform for tax compliance and penalty calculation.",
    clientProblem:
      "URA needed an automated system to assess tax compliance risks and calculate penalties consistently across different tax types and scenarios.",
    solution:
      "Built a sophisticated risk management platform that automates risk scoring, penalty calculations, and compliance monitoring with configurable rules and real-time analytics.",
  },
  {
    year: "2024",
    project: "Project Management Solution",
    slug: "project-management-solution",
    madeAt: "Uganda Revenue Authority",
    builtWith: ["React", "Node.JS", "MongoDB", "RadixUI", "RTK Query"],
    links: [
      {
        url: "https://github.com/TheBoyWhoLivedd/Project-Progress-Tracker-Client",
        label: "GitHub Repository",
      },
    ],
    isNDA: true,
    description:
      "An enterprise project management platform designed to track progress, resources, and deliverables across multiple departments.",
    clientProblem:
      "URA struggled with project visibility, resource allocation, and deadline management across multiple concurrent initiatives and departments.",
    solution:
      "Developed a comprehensive project management solution with real-time progress tracking, resource management, and automated reporting capabilities.",
  },
  {
    year: "2023",
    project: "Chat with PDFs",
    slug: "chat-with-pdfs",
    madeAt: "Hitaji Technologies",
    builtWith: ["NextJS", "TypeScript", "React"],
    links: [
      {
        url: "https://hitajichat.vercel.app",
        label: "hitajichat.com",
      },
    ],
    isNDA: true,
    description:
      "An AI-powered document interaction platform that allows users to have natural conversations with PDF documents.",
    clientProblem:
      "Reading and extracting information from large PDF documents is time-consuming and often inefficient, especially when looking for specific information.",
    solution:
      "Created an AI-powered platform that allows users to upload PDFs and ask questions in natural language, getting instant, accurate answers extracted from the document content.",
  },
  {
    year: "2023",
    project: "Leave Management System",
    slug: "leave-management-system",
    madeAt: "Uganda Revenue Authority",
    builtWith: [
      "Next.js",
      "TypeScript",
      "React Server Components",
      "Tailwind CSS",
      "ShadcnUI",
    ],
    links: [
      {
        url: "https://github.com/TheBoyWhoLivedd/leave-management",
        label: "GitHub Repository",
      },
    ],
    isNDA: true,
    description:
      "A comprehensive leave management system for tracking employee time off, approvals, and reporting.",
    clientProblem:
      "Manual leave management processes led to scheduling conflicts, approval delays, and poor visibility into staff availability.",
    solution:
      "Built a digital leave management system with automated workflows, real-time approval processes, and comprehensive reporting for better workforce planning.",
  },
  {
    year: "2023",
    project: "Portfolio",
    slug: "portfolio-website",
    madeAt: "Hitaji Technologies",
    builtWith: ["NextJS", "React", "Tailwind CSS"],
    links: [
      {
        url: "https://github.com/TheBoyWhoLivedd/portfolio",
        label: "ayesigwaronnie.com",
      },
    ],
    isNDA: false,
    description:
      "A modern, responsive portfolio website showcasing my work and experience.",
    clientProblem:
      "Needed a professional online presence to showcase my work, skills, and experience to potential clients and employers.",
    solution:
      "Designed and developed a clean, modern portfolio website with responsive design, smooth animations, and optimized performance.",
  },
  {
    year: "2023",
    project: "Web Form Concept (Local Excise Duty)",
    slug: "led-form",
    madeAt: "Uganda Revenue Authority",
    builtWith: ["NextJS", "React", "Tailwind CSS", "Radix UI"],
    links: [
      {
        url: "https://led-form.vercel.app",
        label: "ledform.app",
      },
    ],
    isNDA: true,
    description:
      "A streamlined web form for Local Excise Duty submissions with real-time validation and user-friendly interface.",
    clientProblem:
      "The existing paper-based Local Excise Duty submission process was inefficient, error-prone, and difficult to track.",
    solution:
      "Created a digital form with intelligent validation, auto-calculations, and seamless submission process that improved accuracy and user experience.",
  },
  {
    year: "2023",
    project: "Natural Language to SQL",
    slug: "natural-language-sql",
    madeAt: "Hitaji Technologies",
    builtWith: ["NextJS", "SQL", "SCSS"],
    links: [
      {
        url: "https://sqltranslated.vercel.app",
        label: "sqltranslated.com",
      },
    ],
    isNDA: false,
    description:
      "An AI-powered tool that converts natural language queries into SQL statements, making database querying accessible to non-technical users.",
    clientProblem:
      "Non-technical team members struggled to extract data from databases, requiring constant developer support for simple queries.",
    solution:
      "Built an AI-powered tool that translates plain English questions into SQL queries, democratizing data access across the organization.",
  },
  {
    year: "2022",
    project: "Material Schedule Generator",
    slug: "material-schedule-generator",
    madeAt: "Hitaji Technologies",
    builtWith: ["React", "MongoDB", "NodeJS", "Express"],
    links: [
      {
        url: "https://materialschedule.vercel.app",
        label: "materialschedule.com",
      },
    ],
    isNDA: true,
    description:
      "A specialized calculation tool for generating material schedules for the Uganda Revenue Authority VAT unit.",
    clientProblem:
      "Manual calculation of material schedules was time-consuming, error-prone, and created bottlenecks in VAT processing.",
    solution:
      "Developed an automated calculation engine that generates accurate material schedules instantly, reducing processing time from hours to minutes.",
  },
  {
    year: "2022",
    project: "AICM Uganda",
    slug: "aicm-uganda",
    madeAt: "Hitaji Technologies",
    builtWith: ["NextJS", "Sanity CMS", "JavaScript"],
    imageSrc: "/aicm.png",
    links: [
      {
        url: "https://www.aicmuganda.org",
        label: "aicmuganda.org",
      },
    ],
    isNDA: false,
    description:
      "A modern website for the Association of Internal Control Managers Uganda with content management capabilities.",
    clientProblem:
      "AICM Uganda needed a professional website to showcase their services, events, and resources with easy content management.",
    solution:
      "Built a modern, responsive website with integrated CMS allowing the organization to easily manage content, events, and member information.",
  },
];
