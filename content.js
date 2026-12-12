// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE. Everything on the site is rendered from it.
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  name: "Preeti",
  surname: "", // optional
  handle: "preeti", // shown in the terminal prompt

  roles: [
    "Software Development Engineer II",
    "Payments & Checkout Systems",
    "Distributed Systems Builder",
    "GenAI & Agent Builder",
    "Curiosity Freak",
  ],
  tagline:
    "I build fast, reliable payment and notification systems at scale, and AI agents that make engineers' lives easier.",

  location: "Bengaluru, India",
  email: "singhpreety1008@gmail.com",
  resume: "", // e.g. "resume.pdf" — drop the PDF in this folder (leave empty to hide the button)

  socials: [
    { label: "GitHub", url: "https://github.com/Preety001" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/preety-singh-327650202" },
  ],

  about: [
    "I'm a Software Development Engineer II at Amazon in Bengaluru, working on Prime Video Payments. I led the launch of Bizum in Spain and built the payment-eligibility foundation for BLIK in Poland, on checkout services held to sub-500 ms latency and 99.9% availability.",
    "Before payments, I architected Prime Video's on-device notification service and scaled it to 6,000+ TPS under 250 ms. I also build GenAI tooling: knowledge bases, AI agents and MCP servers that answer partner-team and ticket queries before they reach a human.",
    "I studied Electronics & Communication at NIT Jalandhar with a minor in Computer Science. Outside work I run Curiosity Freak, a collection of browser games that let you bake a universe, forge atoms and launch fireworks, because the best way to understand science is to play with it.",
  ],

  now: [
    "Building AI agents and MCP servers for ops",
    "Going deep on system design and concurrency",
  ],

  skills: {
    Languages: ["Java", "Python", "TypeScript", "JavaScript", "C++", "SQL"],
    "Backend & Distributed Systems": [
      "Microservices",
      "Event-Driven Architecture",
      "REST APIs",
      "Workflow Orchestration",
      "Caching",
      "Multithreading & Concurrency",
      "A/B Testing",
      "Zero-Downtime Migrations",
      "Node.js",
      "Express.js",
      "React",
    ],
    "Data & Messaging": ["DynamoDB", "MongoDB", "MySQL", "Kinesis", "Kinesis Data Analytics", "SNS", "SQS", "S3"],
    "Cloud & DevOps": ["AWS Lambda", "ECS", "CDK", "CI/CD", "CloudWatch", "Load Testing", "JUnit", "Mockito"],
    "AI & Agentic Systems": [
      "LLM Agents",
      "Model Context Protocol (MCP)",
      "RAG",
      "Amazon Bedrock",
      "Knowledge Bases",
      "Semantic Search",
      "SageMaker",
      "ML Model Deployment",
    ],
  },

  // hue: 0-360, sets each card's colour. glyph: any emoji or character.
  projects: [
    {
      title: "Semantic Voice Search",
      glyph: "🎙️",
      hue: 200,
      tags: ["GenAI"],
      blurb:
        "Intent-based, personalised voice search for TV apps. LLMs and semantic search work out what a viewer means rather than the exact words spoken, then results are re-ranked by each viewer's watch history.",
      live: "",
      code: "",
    },
    {
      title: "Vox",
      glyph: "🎧",
      hue: 265,
      tags: ["GenAI", "Audio"],
      blurb:
        "A browser tool that turns flat movie trailers into immersive spatial-audio mixes (IAMF), isolating individual sounds from plain-text prompts with SAM Audio. Two ML models self-deployed on GPUs via SageMaker.",
      live: "",
      code: "",
    },
    {
      title: "NAV-IC Asset Tracker",
      glyph: "🛰️",
      hue: 30,
      tags: ["Full-stack"],
      blurb:
        "ISRO-funded real-time tracking system that streams each asset's live location, speed and route history, with remote asset updates. React, Node.js, Express.js, MongoDB.",
      live: "",
      code: "",
    },
    {
      title: "Job Tracker",
      glyph: "📊",
      hue: 150,
      tags: ["Full-stack"],
      blurb:
        "Single-page app to track applications and scheduled interviews, with an interactive statistics dashboard and charts. React, Node.js, Express.js, MongoDB.",
      live: "",
      code: "",
    },
    {
      title: "Curiosity Freak",
      glyph: "🧪",
      hue: 170,
      tags: ["Games"],
      blurb:
        "My home for science games you can actually play with. One hub, shared engine code, zero installs.",
      live: "",
      code: "",
    },
    {
      title: "Bake a Universe",
      glyph: "🌌",
      hue: 220,
      tags: ["Games"],
      blurb: "Set the dials at the Big Bang, then watch 13.8 billion years unfold in one minute.",
      live: "",
      code: "",
    },
    {
      title: "Atom Kitchen",
      glyph: "⚛️",
      hue: 120,
      tags: ["Games"],
      blurb:
        "Build any atom from protons, neutrons and electrons, mix elements into molecules, and see whether a reaction wants to happen.",
      live: "",
      code: "",
    },
    {
      title: "Firework Forge",
      glyph: "🎆",
      hue: 45,
      tags: ["Games"],
      blurb:
        "Pick metal salts, see the colours they burn and why, and hear the bang arrive late, just like the real thing.",
      live: "",
      code: "",
    },
  ],

  experience: [
    {
      when: "Aug 2024 — Now",
      role: "Software Development Engineer II",
      org: "Amazon",
      note: "Bengaluru, India",
      groups: [
        {
          title: "Prime Video Payments",
          points: [
            "Led Prime Video's launch of Bizum, Spain's leading mobile payment method, end to end across every subscription and purchase offering — projected to unlock $12.6M in annualized revenue and +15% e-commerce payment coverage.",
            "Owned the payment-eligibility foundation for BLIK in Poland, the first payment method on Prime Video's new checkout architecture — delivered on tier-1 services held to sub-500 ms latency and 99.9% availability, with a flawless launch.",
            "Architected a configuration-driven eligibility platform that turned market launches from weeks into days with zero code deployments, since reused for PIX, Prime Installments and free-trial controls.",
            "Led a zero-downtime migration of a high-traffic eligibility service and closed a checkout gap that let customers buy plans unavailable in their market.",
          ],
        },
        {
          title: "Customer Notifications Platform",
          points: [
            "Architected and owned Prime Video's on-device notification service, consolidating fragmented messaging paths into one platform.",
            "Scaled it to 6,000+ TPS under 250 ms with a caching layer that cut downstream calls by 80% at zero infrastructure cost.",
            "Built core parts of a company-wide, event-driven notification platform (email, push, in-app) and a thread-safe Java client library that saves 3–4 weeks of integration per client.",
          ],
        },
        {
          title: "Operational Excellence & GenAI",
          points: [
            "Built the team's GenAI operations stack — a continuously synced knowledge base and AI agents as first line of response — saving ~30 min per query and cutting on-call interruptions by 85%, plus an MCP server on Amazon Bedrock since adopted by other teams.",
            "Drove AI adoption with AI-led ticket triage and learning sessions to upskill engineers.",
          ],
        },
      ],
    },
    {
      when: "May 2023 — Jul 2023",
      role: "SDE Intern",
      org: "Amazon Advertising",
      points: [
        "Re-architected the Kinesis streaming pipeline of a real-time ad-budgeting system to remove processing lag during traffic bursts, adding a Kinesis Data Analytics layer at 95% lower cost than the alternative. Java, TypeScript, AWS CDK; rolled out via A/B experimentation.",
      ],
    },
    {
      when: "2020 — 2024",
      role: "B.Tech, Electronics & Communication",
      org: "NIT Jalandhar",
      points: ["CGPA 9.27 / 10, with a Minor in Computer Science (CGPA 9.33 / 10)."],
    },
  ],
};
