// All site content lives here. Components read from this object only.

export const siteConfig = {
  name: "Daniel Olumuyiwa",
  title: "Software Engineer at Microsoft",
  description:
    "Daniel Olumuyiwa is a software engineer at Microsoft building the platform that lets apps and AI agents plug into Microsoft 365.",
  intro:
    "I build the platform layer that lets apps and AI agents plug into Microsoft 365, from the public manifest schemas every app is validated against to the MCP server Copilot uses to work with Teams.",
  location: "Seattle, WA",
  coordinates: "47°36′N 122°20′W",
  // Served from public/. This web copy leaves out the phone number on purpose.
  resume: "resume.pdf",
  social: {
    email: "tomiwaolumuyiwa881@gmail.com",
    linkedin: "https://linkedin.com/in/olumuyiwa-tomiwa/",
    github: "https://github.com/oolumuyiwa",
  },

  // Waypoints on the hero chart, oldest first.
  route: [
    { code: "VSR", name: "Vassar College", detail: "B.A. CS · 2024" },
    { code: "AWS", name: "Amazon Web Services", detail: "SDE intern · 2023" },
    { code: "MSFT", name: "Microsoft", detail: "SWE · 2024 – now" },
  ],

  about:
    "I'm a software engineer on the Microsoft 365 App Package Library team in Seattle. Most of my work sits where apps, agents and Microsoft 365 meet: the manifest that says what an app or Copilot agent can do, the library that turns it into something every product team can use, and the MCP tooling that lets agents act in Teams. Before Microsoft I interned on the AWS Commerce Platform billing team. I studied computer science, with a correlate in mathematics, at Vassar.",
  offDuty: [
    "Skydiving",
    "Helicopter flight training",
    "Boxing",
    "Yoga",
    "Chess",
    "Scrabble",
    "Soccer",
    "Basketball",
  ],

  skills: [
    { group: "Languages", items: ["C#", "Python", "TypeScript", "Java", "JavaScript", "PowerShell", "SQL"] },
    { group: "AI & agents", items: ["MCP", "A2A", "Azure OpenAI", "Azure AI Foundry", "GitHub Copilot", "Claude Code", "OpenAI Codex"] },
    { group: "Cloud & DevOps", items: ["Azure DevOps", "AWS CDK", "Lambda", "S3", "DynamoDB", "Docker", "Terraform", "Heroku", "Postman"] },
    { group: "Frameworks & data", items: [".NET", "React", "Next.js", "Node.js", "Django", "Jest", "JSON Schema", "MongoDB"] },
  ],

  // Flight log: each leg is a job or school, newest first.
  // A row pairs one readout (the number) with what produced it.
  log: [
    {
      code: "MSFT",
      org: "Microsoft",
      role: "Software Engineer, Microsoft 365 App Package Library",
      dates: "Jul 2024 – Present",
      rows: [
        {
          figure: "10,000 → 10",
          label: "lines to add a manifest version",
          text: "Re-architected the App Package Library (C#/.NET), replacing auto-generated code, AutoMapper and per-partner duplicated logic with DOM-based manifest parsing. Each feature is now defined once for every downstream partner, and new-feature work dropped from 2 weeks to 2 hours.",
        },
        {
          figure: "25+",
          label: "Teams APIs exposed to agents",
          text: "Built the Teams MCP Server for Work IQ (Python). It ships as a local MCP server, a remote MCP / REST / A2A endpoint, and inside every Microsoft 365 Copilot experience.",
        },
        {
          figure: "90+",
          label: "manifest features shipped",
          text: "Delivered features (C#/.NET, TypeScript, JSON Schema) enabling Copilot agents, agent skills, agent connectors and next-gen Teams channels for 12,000+ apps on a platform serving 222.7M Teams MAU.",
        },
        {
          figure: "1,000+",
          label: "agent and plugin apps screened",
          text: "Built Responsible AI checks into app submission that screen agent prompts, metadata and content safety.",
        },
        {
          figure: "87%",
          label: "faster PR builds",
          text: "Cut PR builds from 90 to 12 minutes for a 10-engineer team by caching heavy steps such as 2,000+ app package downloads and moving non-critical jobs to scheduled runs (Azure DevOps, PowerShell).",
        },
        {
          figure: "Owner",
          label: "public manifest schemas",
          text: "Own Microsoft 365's public app manifest JSON schemas on developer.microsoft.com and GitHub, which every app in the Microsoft 365 marketplace validates against.",
          link: "https://developer.microsoft.com/json-schemas",
        },
      ],
    },
    {
      code: "AWS",
      org: "Amazon Web Services",
      role: "Software Development Engineer Intern, Commerce Platform Billing",
      dates: "Jun – Aug 2023",
      rows: [
        {
          figure: "98%",
          label: "shorter test cycles",
          text: "Built a self-service platform (Java, TypeScript) that turns unstructured billing artifacts into structured test data, taking end-to-end test cycles from 3 days to 1 hour.",
        },
        {
          figure: "CDK",
          label: "across Commerce Platform",
          text: "Drove the migration from static configuration files to infrastructure as code with AWS CDK across the AWS Commerce Platform.",
        },
        {
          figure: "Award",
          label: "Invent and Simplify",
          text: "Recognized with the Invent and Simplify Award for the platform's impact on engineering productivity.",
        },
      ],
    },
    {
      code: "VSR",
      org: "Vassar College",
      role: "B.A. Computer Science, Correlate in Mathematics",
      dates: "2024",
      rows: [
        {
          figure: "CS + Math",
          label: "major and correlate",
          text: "Coursework in Artificial Intelligence, Compilers, Operating Systems, Analysis of Algorithms, and Data Structures & Algorithms.",
        },
      ],
    },
  ],
};
