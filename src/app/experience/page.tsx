const roles = [
  {
    title: "Seclore: Procure-to-Pay Platform",
    bullets: [
      "Building a procure-to-pay platform for Seclore covering vendors, budgets, purchase requests, purchase orders and invoices, on an Nx monorepo with a NestJS API, a Next.js web app and Prisma on PostgreSQL.",
      "Built invoice ingestion from uploads and a shared mailbox: Azure Document Intelligence reads each invoice, which is then matched to a vendor and purchase order and posted against the budget, with an editable review step for misread currencies, dates and regions.",
      "Designed a configurable approval engine for purchase requests, purchase orders and invoices, routing by value, region and department, with USD thresholds at fiscal-year exchange rates, contract exceptions, unbudgeted spend escalating to the CFO or CEO, and requester-picked approvers.",
      "Built purchase order creation in the app: numbering, line editing, PDF generation, an entity-level vendor master with offices, and splitting one order across several budgets.",
      "Building a Microsoft Teams integration with a bot on the Microsoft 365 Agents SDK, so approval requests and status notifications reach approvers and requesters in Teams, where they can approve or reject without opening the app.",
      "Added Microsoft Entra SSO through Better Auth, role- and department-scoped access, and an audit log with a full activity trail for every request and admin action.",
      "Set up S3 document storage keyed by fiscal year and month, staging and production environments, and a repeatable end-to-end scenario run against production.",
    ],
    tags: {
      Languages: ["TypeScript"],
      Frameworks: ["NestJS", "Next.js", "Tailwind CSS"],
      Library: ["Nx", "Prisma ORM", "Better Auth", "Playwright"],
      Skills: ["Azure Document Intelligence", "Microsoft Entra ID", "Microsoft Teams Bots", "AWS S3"],
      Databases: ["PostgreSQL"],
    },
  },
  {
    title: "AI",
    bullets: [
      "Collaborated as part of the Gather AI team to build an LLM-powered sprint planning and grooming agent that analyzes historical sprint data to infer team velocity and automate backlog selection, estimation, and ticket movement based on sprint goals and availability, with customizable planning rules, prompt-injection safeguards, and LangSmith-based evaluation for reliable production behavior.",
      "Collaborated on building LLM-powered meeting intelligence agents, including RAG-based transcript search, automated summarization and action extraction pipelines, and a real-time conversational assistant using streaming context with LangGraph orchestration and scalable vector storage.",
      "Worked on building n8n-based automation workflows that generate blogs, case studies, pitch-deck content, and contextual captions to accompany published blogs by leveraging documented work from team members and OpenAI-powered LLMs, enabling consistent and scalable content creation.",
      "Implemented comprehensive evaluation and testing strategy using LangSmith, covering design-level validation, pre-production testing, and production monitoring with alerts to ensure reliability and correctness of agent behavior.",
      "Improved AI workflow security by adding safeguards against prompt injection and preventing exposure of sensitive data.",
    ],
    tags: {
      Library: ["LangChain", "LangSmith"],
      Skills: [
        "Retrieval-Augmented Generation (RAG)",
        "Generative AI",
        "Agentic Systems",
        "Agent Orchestration",
        "AI Observability & Evaluation",
      ],
    },
  },
  {
    title: "Dev",
    bullets: [
      "Developed and enhanced key modules of the Warehouse Management System across inbound operations, armada workflows, SKU handling, and quality checks, significantly improving system reliability.",
      "Resolved critical core issues and optimized Kafka–MS SQL Server synchronization to ensure consistent, real-time data processing.",
      "Elevated code quality by expanding automated test coverage and contributing actively across development, testing, and deployment cycles, resulting in smoother and more stable releases.",
      "Contributed to Gather AI, a Next.js and NestJS–based productivity platform that streamlines daily stand-ups and team collaboration.",
      "Built features enabling on-demand slash-command stand-ups, blocker management, and simplified team workflows to enhance operational efficiency.",
      "Contributed to a meeting bot platform that records meetings and generates transcripts using Deepgram, with recordings stored in Amazon S3.",
    ],
    tags: {
      Languages: ["Ruby", "JavaScript", "TypeScript"],
      Frameworks: ["Rails", "Next.js", "Tailwind CSS"],
      Library: ["React", "Nx"],
      Skills: ["Redpanda", "Keycloak", "Prisma ORM"],
      Databases: ["PostgreSQL", "Microsoft SQL Server"],
    },
  },
];

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-20">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Experience</h1>

      <div className="mt-8 space-y-12">
        {roles.map((role) => (
          <section key={role.title}>
            <h2 className="font-display text-lg font-semibold">{role.title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-soft">
              {role.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            <div className="mt-5 space-y-2">
              {Object.entries(role.tags).map(([label, values]) => (
                <p key={label} className="font-meta text-xs text-ink-soft">
                  <span className="text-ink">{label}:</span> {values.join(", ")}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
