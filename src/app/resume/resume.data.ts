export interface ResumeContact {
  location: string;
  phone?: string;
  email: string;
  website: string;
  websiteUrl: string;
}

export interface ResumeSkillCategory {
  label: string;
  items: string;
}

export interface ResumeRole {
  title: string;
  dates: string;
  bullets?: string[];
}

export interface ResumeJob {
  employer: string;
  location: string;
  roles: ResumeRole[];
}

export interface ResumeProjectBullet {
  lead: string;
  text: string;
}

export interface ResumeProject {
  name: string;
  url: string;
  tech: string;
  description: string;
  bullets?: ResumeProjectBullet[];
}

export interface ResumeEducation {
  school: string;
  location: string;
  degree: string;
  minor: string;
  date: string;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
}

export interface Resume {
  name: string;
  title: string;
  contact: ResumeContact;
  summary: string;
  skills: ResumeSkillCategory[];
  experience: ResumeJob[];
  projects: ResumeProject[];
  education: ResumeEducation;
  certifications: ResumeCertification[];
}

export const RESUME: Resume = {
  name: 'Evan Alexander',
  title: 'Full-Stack Software Engineer | Context Engineering & AI-Augmented Systems',
  contact: {
    location: 'Denver, CO',
    email: 'evanalexander012@gmail.com',
    website: 'evanjayalexander.com',
    websiteUrl: 'https://evanjayalexander.com',
  },
  summary:
    'Full-stack software engineer with 4 years of experience building and maintaining enterprise web applications in Angular, TypeScript, C#, ASP.NET Core, and SQL Server—advancing from returning intern to Product Engineer II at Crowe Advisory LLC. Specializes in context engineering, deterministic codebase indexing, and multi-agent orchestration: token-budgeted workflow indexes, cross-harness agent skills, tiered model routing, and automated AI PR review pipelines across Claude Code, Cursor, Codex, and Gemini. Experienced in CI/CD, Agile Scrum (PSM I), REST APIs, and full-stack test automation. B.S. in Computer Science & Engineering, Michigan State University.',
  skills: [
    {
      label: 'Languages',
      items: 'C#, TypeScript, JavaScript, Python, Rust, Lua, SQL, HTML, CSS',
    },
    {
      label: 'Frameworks & Libraries',
      items: 'ASP.NET Core, .NET, Angular, React, REST APIs, Playwright',
    },
    {
      label: 'AI & Context Engineering',
      items:
        'Context Engineering, Codebase Indexing, Multi-Agent Orchestration, Agent Skills & Guardrails, Tiered Model Routing, Token-Budgeted Retrieval, Automated AI PR Review, MCP (Model Context Protocol), Architecture Decision Records (ADRs)',
    },
    {
      label: 'Tools & Platforms',
      items:
        'Git, GitHub, Azure DevOps, SonarQube, SQLite, Stripe API, Claude Code, Microsoft Copilot, Cursor, Codex, Gemini, Linux',
    },
    {
      label: 'Methodologies',
      items:
        'Agile, Scrum, CI/CD, DevOps, Code Review, Unit & Regression Testing, Cross-functional Collaboration',
    },
  ],
  experience: [
    {
      employer: 'Crowe Advisory LLC',
      location: 'Remote',
      roles: [
        {
          title: 'Product Engineer II',
          dates: 'June 2022 – Present',
          bullets: [
            'Develop and maintain full-stack features using Angular (TypeScript) and C# / ASP.NET for a business-critical tax-filing platform used firm-wide by Crowe accountants to file taxes across the firm’s client base.',
            'Established CI/CD pipelines integrating SonarQube static analysis, embedding automated code-quality and security scanning into builds.',
            'Collaborate with global development teams to align on feature delivery, resolve cross-system dependencies, and ensure product reliability.',
            'Integrate Microsoft Copilot and Anthropic Claude LLMs into engineering workflows to accelerate feature delivery, auto-generate unit tests, refactor legacy code, and strengthen technical documentation.',
            'Drive Agile Scrum ceremonies (sprint planning, backlog refinement, retrospectives), contributing to consistent on-time delivery.',
          ],
        },
        {
          title: 'Software Engineering Intern',
          dates: 'Summers 2020 & 2021',
        },
      ],
    },
  ],
  projects: [
    {
      name: 'ahprice',
      url: 'https://ahprice.com',
      tech: 'Python, Rust, Lua, SQLite, Playwright, Multi-Agent Systems',
      description:
        'Live multi-runtime gaming auction-house market analytics and pricing platform spanning a Python HTTP/MCP server, Rust auth/entitlements sidecar, desktop sync helper, SQLite WAL databases, and an in-game Lua addon.',
      bullets: [
        {
          lead: '3-Tier Codebase Workflow Index',
          text: 'Architected a symbol-anchored, token-bounded Markdown index (Tier 0 router, 7 domain maps, 28 execution-spine cards across 139 files and 193 symbols), cutting agent discovery overhead from 15k–40k to <2,000 tokens per lookup.',
        },
        {
          lead: 'Deterministic Index Compiler & Drift Governance',
          text: 'Built a pure Python 3 stdlib compiler and validator (<0.5s, zero dependencies) generating a deterministic file/symbol reverse-lookup manifest, enforcing schema/line caps and ±25-line anchor tolerances, flagging stale cards via git diffs, and gating releases in self-tests at zero added CI cost.',
        },
        {
          lead: 'Cross-Harness Multi-Agent Pipeline & Model Routing',
          text: 'Designed shared subagent specs across Claude Code, Cursor, Codex, and Gemini separating read-only shard crawling, zero-recrawl card synthesis, ground-truth auditing, and registration, paired with a tiered subagent and swarm model-routing matrix balancing cost, latency, and rigor.',
        },
        {
          lead: 'Reusable Agent Skills & Automated PR Review',
          text: 'Authored reusable skills (feature/bug intake, codebase indexing, Playwright walkthrough video recording, and unattended GitHub-triggered AI PR reviews with base-branch prompt-injection isolation and reverse-manifest drift checks) plus formal ADRs, schemas, pipeline diagrams, and shared agent memory.',
        },
        {
          lead: 'Full-Stack Systems & Regression Automation',
          text: 'Built on-site Stripe Embedded Checkout/webhooks, signed Pro API and isolated MCP handshakes in the Rust auth sidecar, guild-gated Discord Bot DM price alerts, an in-game Lua mailbox panel, and a local Python/Playwright browser and API regression suite.',
        },
      ],
    },
  ],
  education: {
    school: 'Michigan State University',
    location: 'East Lansing, MI',
    degree: 'B.S. in Computer Science & Engineering',
    minor: 'Minor in Entrepreneurship and Innovation',
    date: 'December 2022',
  },
  certifications: [
    {
      name: 'Professional Scrum Master I (PSM I)',
      issuer: 'Scrum.org',
    },
  ],
};
