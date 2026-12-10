// All site content lives here. Components read from this object only.

export const siteConfig = {
  name: "Daniel Olumuyiwa",
  // What most people call him; shown as a pilot-style call sign in the hero.
  callSign: "Tomiwa",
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

  // One string per paragraph.
  about: [
    "I grew up in Nigeria, where I was quickly introduced to the abundant host of problems that still permeate the nation's landscape, academically and beyond. And I grew up with a fat itch to solve them. With no computer accessible to me whatsoever, math was how I scratched that itch.",
    "And I was good at it. Good enough, at least, to earn a full ride to Vassar College.",
    "At 17 I moved to upstate New York alone, where I'd spend the next four years essentially living on campus. There I met computer science for the first time, and the sheer vastness of the possibilities it promised and the challenges it posed turned my itch into a lifelong commitment.",
    "Seattle is where I live now, though I'm still working out where to call home. Ironically, I'm the navigator my friends almost always charge with finding the way through unfamiliar terrain, hence the theme of this site. What I need no nudging to find my way to is the next thrill to chase, with nothing really off the table. A 10-miler at 2am in the middle of the woods? Check. Jumping out of a plane at 15,000 feet? Been there, done that.",
    "But where I've found real fulfillment is in inspiring and fostering the growth of kids like young Tomiwa, with lofty dreams and not-so-lofty resources. The websites I'm building for schools in Ondo, Nigeria are baby steps toward that, and I'm excited to share updates on them, among other things I'm working on, here.",
  ],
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
