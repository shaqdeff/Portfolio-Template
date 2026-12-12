import {
  myCv,
  ptApp,
  ptMarketingSite,
  hktFlexi,
  qhms,
  pocketTraderLogo,
  hkt,
  manulife,
  kn,
} from '../assets/index.js';

export const profile = {
  name: 'Kenny Chan',
  shortName: 'KC',
  role: 'Full-Stack Software Engineer & Senior Application Analyst',
  tagline: 'Building resilient full-stack systems — accelerated by AI.',
  summary:
    '14+ years delivering mission-critical FinTech, Healthcare, Insurance, and Logistics software across Java, React, cloud platforms, and modern AI-assisted engineering workflows.',
  location: 'Hong Kong',
  email: 'kennychan1225@gmail.com',
  website: 'https://kennyphchan.me',
  github: 'https://github.com/ph-kenny-chan',
  linkedin: 'https://www.linkedin.com/in/kennychanph',
  cvUrl: myCv,
  emailJs: {
    serviceId: 'service_bwor7fw',
    templateId: 'template_1',
    publicKey: 'Vd6_ceZ8GIIIIxf5i',
  },
  highlights: [
    {
      label: 'Experience',
      value: '14+ Years',
      detail: 'Enterprise & FinTech production delivery since 2011',
    },
    {
      label: 'Current Role',
      value: 'Quality HealthCare',
      detail: 'Senior Application Analyst · TPA Backoffice & Azure',
    },
    {
      label: 'Global Payments',
      value: '10+ Countries',
      detail: 'Credit card & alternative PSP integrations in APAC & Africa',
    },
    {
      label: 'Engineering Edge',
      value: 'AI-Augmented SDLC',
      detail: 'Spec-driven development, agentic coding & automated QA',
    },
  ],
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'ai-engineering', label: 'AI Engineering' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const aboutStory = {
  eyebrow: '01 / Profile',
  heading: 'Enterprise engineering discipline meets AI-native velocity.',
  lead:
    'I am a full-stack software developer and technical lead who bridges complex business domains with reliable, maintainable software.',
  paragraphs: [
    'Over the past 14 years, I have architected and delivered systems across healthcare, FinTech, insurance, logistics, retail, and public-sector organizations. Today, as a Senior Application Analyst at Quality HealthCare Medical Services, I gather stakeholder requirements and build Third-Party Administration (TPA) backoffice systems and unified reporting portals supporting enterprise clients including Cathay Pacific.',
    'Previously at Seekers Capital Group, I progressed from Full-Stack Software Engineer to Project Lead Developer on Pocket Trader—forming cross-functional squads, leading a complete 4-month marketing website and CMS revamp, and integrating credit card and alternative Payment Service Providers across 10+ countries in APAC and Africa alongside iOS, Android, and Web teams.',
    'Now I apply AI throughout the software development lifecycle—combining structured specifications, architectural guardrails, and AI coding agents to move from ambiguous requirements to verified, production-ready applications faster without compromising system reliability.',
  ],
  pillars: [
    {
      number: '01',
      title: 'Full-Stack & Microservices',
      description:
        'Production web apps and backend services built with React, TypeScript, Next.js, Node.js, Java Spring Boot, and event-driven Vert.x.',
    },
    {
      number: '02',
      title: 'AI-Assisted Software Delivery',
      description:
        'Using AI coding agents, structured context engineering, and automated verification to accelerate prototyping, refactoring, and full-app builds.',
    },
    {
      number: '03',
      title: 'Payments & Enterprise Integrations',
      description:
        'End-to-end onboarding and API design for multi-region PSPs, core insurance policy engines, banking/lending APIs, and ETL pipelines.',
    },
    {
      number: '04',
      title: 'Technical Leadership & BI',
      description:
        'Translating stakeholder goals into delivery plans, coordinating multi-platform squads, and unifying reporting across SQL, Metabase, Crystal, and Jasper.',
    },
  ],
};

export const aiWorkflowStages = [
  {
    id: 'discover',
    step: '01',
    label: 'Spec & Architecture',
    headline: 'Start with unambiguous specs before writing a single prompt.',
    summary:
      'AI amplifies clarity—and exposes vagueness. I decompose business requirements, compliance rules, and failure modes into structured technical specs that keep both humans and AI agents aligned.',
    humanOwnership: [
      'Clarify business flows, edge cases, and non-functional SLAs with stakeholders',
      'Define bounded contexts, API contracts, and data ownership boundaries',
      'Choose pragmatic technology stacks that fit existing infrastructure',
    ],
    aiLeverage: [
      'Pressure-test edge cases, state transitions, and schema tradeoffs rapidly',
      'Draft OpenAPI specs, sequence diagrams, and acceptance criteria from domain notes',
      'Audit existing legacy codebases to map dependencies before refactoring',
    ],
    artifactTitle: 'spec/payment-deposit-flow.md',
    artifactCode: `# PSP Deposit Integration Spec (APAC / Africa)
- Idempotency: enforce unique tx_reference per PSP callback
- Reconciliation: async webhook verification + ledger state machine
- Failure path: retryable 5xx vs terminal card/wallet decline
- Platforms: shared contract for Web, iOS, and Android clients
- Verification: contract tests against sandbox PSP payloads`,
  },
  {
    id: 'design',
    step: '02',
    label: 'Context & System Design',
    headline: 'Engineer high-signal context so AI produces maintainable architecture.',
    summary:
      'Rather than one-off copy-paste prompting, I structure repository conventions, design tokens, and modular data contracts so generated code fits cleanly into production systems.',
    humanOwnership: [
      'Establish clean module boundaries, state management, and security policies',
      'Design responsive UI systems and information hierarchy with intentional restraint',
      'Curate verified domain data and remove template or legacy bloat',
    ],
    aiLeverage: [
      'Scaffold consistent CSS design systems, accessible primitives, and TypeScript/JS contracts',
      'Compare architectural alternatives (e.g., Vert.x event bus vs Spring REST services)',
      'Identify performance bottlenecks such as redundant WebGL contexts or heavy bundles',
    ],
    artifactTitle: 'architecture/portfolio-revamp.plan',
    artifactCode: `TARGET: Zero-bloat static SPA (keeps Docker + Portainer CI/CD)
- Remove: 13x Three.js WebGL canvases, Tailwind bloat, stale template assets
- Keep:   Vite static dist/ build, EmailJS flow, verified CV & screenshots
- Add:    Vanilla CSS token system + CV-grounded local Q&A engine
- Gate:   ESLint 0 warnings + production build + responsive UI audit`,
  },
  {
    id: 'build',
    step: '03',
    label: 'Agentic Implementation',
    headline: 'Iterate in tight, reviewable vertical slices with AI coding agents.',
    summary:
      'I pair with AI coding agents to build vertical slices—UI components, API handlers, ETL transformations, and migrations—reviewing every diff with senior engineering scrutiny.',
    humanOwnership: [
      'Review every generated diff for security, concurrency, and business accuracy',
      'Enforce clean separation of concerns between data, logic, and presentation',
      'Keep changes small, atomic, and aligned with team coding standards',
    ],
    aiLeverage: [
      'Accelerate boilerplate, UI polish, responsive layouts, and API adapter layers',
      'Refactor legacy modules cleanly while preserving backwards compatibility',
      'Translate between stacks rapidly (Java Spring Boot, Node.js, React, SQL)',
    ],
    artifactTitle: 'src/utils/assistantEngine.js',
    artifactCode: `// Deterministic CV-grounded retrieval — 100% static, zero API keys
export function answerQuestion(query) {
  const tokens = tokenize(query);
  const ranked = knowledgeBase
    .map((entry) => ({ entry, score: scoreMatch(tokens, query, entry) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  return formatGroundedResponse(ranked.slice(0, 2));
}`,
  },
  {
    id: 'verify',
    step: '04',
    label: 'QA & Verification',
    headline: 'Trust nothing unverified: automate linting, builds, and visual checks.',
    summary:
      'Fast generation only creates value when paired with strict verification. Every AI-assisted change passes static analysis, build validation, and interactive browser testing.',
    humanOwnership: [
      'Validate real user journeys across desktop and mobile viewports',
      'Confirm edge cases: form states, error handling, accessibility, and latency',
      'Sign off on factual accuracy of business rules and reporting numbers',
    ],
    aiLeverage: [
      'Generate unit tests, regression matrices, and boundary test cases',
      'Run automated lint, build, and headless browser UI inspections',
      'Diagnose subtle CSS layout shifts, hydration issues, or SQL query plans',
    ],
    artifactTitle: 'verification/release-checklist.sh',
    artifactCode: `$ npm run lint        # 0 errors, 0 warnings
$ npm run build       # clean static bundle -> dist/
$ visual-audit        # desktop 1440px + mobile 390px layout check
$ interactive-test    # workflow tabs, case study modal, Ask AI drawer`,
  },
  {
    id: 'ship',
    step: '05',
    label: 'CI/CD & Production',
    headline: 'Ship continuously on reliable, repeatable container pipelines.',
    summary:
      'AI-assisted code ships through the exact same disciplined deployment pipeline—Dockerized builds, GitHub Actions to GHCR, and automated Portainer stack rollouts.',
    humanOwnership: [
      'Own production observability, rollback readiness, and post-release support',
      'Protect secrets, deployment environments, and infrastructure stability',
      'Measure real business impact after launch and iterate with users',
    ],
    aiLeverage: [
      'Author and optimize Dockerfiles, GitHub Actions workflows, and release notes',
      'Accelerate root-cause triage across logs and production incident reports',
      'Keep documentation and onboarding guides synced with code changes',
    ],
    artifactTitle: '.github/workflows/deploy-to-portainer.yaml',
    artifactCode: `on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    steps:
      - Build static dist/ image -> ghcr.io/ph-kenny-chan/developer-portfolio
      - Roll out updated container stack to Portainer automatically`,
  },
];

export const metaCaseStudy = {
  eyebrow: 'Proof in Production',
  title: 'How this portfolio was rebuilt using AI-assisted engineering',
  description:
    'Rather than only claiming AI fluency, this portfolio itself demonstrates an end-to-end AI-assisted modernization—transforming a heavy forked template into a custom, fast, static engineering showcase while preserving the existing Docker + Portainer deployment pipeline.',
  metrics: [
    {
      label: 'Bundle Simplification',
      before: '13 WebGL canvases + Three.js + Tailwind',
      after: 'Pure React + Framer Motion + Vanilla CSS',
    },
    {
      label: 'Data Architecture',
      before: 'Outdated 2020 forked template copy',
      after: 'Single-source-of-truth CV & project schema',
    },
    {
      label: 'Interactive AI Feature',
      before: 'Static text only',
      after: 'Client-side CV-grounded Q&A assistant (0 backend)',
    },
    {
      label: 'Deployment Compatibility',
      before: 'Vite dist/ -> Docker -> GHCR -> Portainer',
      after: '100% preserved zero-config CI/CD rollout',
    },
  ],
};

export const projects = [
  {
    id: 'pocket-trader-platform',
    title: 'Pocket Trader — Social Forex Platform & Global Payments',
    shortTitle: 'Pocket Trader Platform',
    category: 'FinTech & Payments',
    period: '2021 – 2024',
    company: 'Seekers Capital Group',
    role: 'Full-Stack Engineer → Project Lead Developer',
    image: ptApp,
    liveUrl: 'https://pockettrader.app',
    summary:
      'Social forex trading web application and multi-region payment architecture integrating credit cards and local alternative payment methods across 10+ countries in APAC and Africa.',
    problem:
      'Expanding a retail FinTech trading platform across emerging APAC and African markets required reliable deposit/withdrawal flows across diverse regional Payment Service Providers (PSPs) while keeping Web, iOS, and Android clients in lockstep.',
    solution:
      'Collaborated directly with PSP onboarding teams to design unified payment state flows and backend APIs in Java Spring Boot, Vert.x, and Node.js, while developing React + TypeScript web interfaces and coordinating multi-platform releases.',
    impact: [
      'Launched revamped FinTech web application in 2021 after initiating rebuild in June',
      'Integrated credit card and alternative payment methods across 10+ countries in Africa and APAC',
      'Coordinated backend API contracts across Web, iOS, and Android engineering teams to hit scheduled launches',
    ],
    stack: [
      'React',
      'TypeScript',
      'Java Spring Boot',
      'Vert.x',
      'Node.js',
      'MongoDB',
      'PostgreSQL',
      'AWS',
    ],
  },
  {
    id: 'pocket-trader-marketing',
    title: 'Pocket Trader — Marketing Website & CMS Revamp',
    shortTitle: 'Pocket Trader Web Revamp',
    category: 'Web & CMS',
    period: '2022 – 2024',
    company: 'Seekers Capital Group',
    role: 'Project Lead Developer',
    image: ptMarketingSite,
    liveUrl: 'https://pocket-trader.com',
    summary:
      'End-to-end redesign and technical rebuild of the public acquisition website, campaign landing pages, and editorial CMS delivered in 4 months.',
    problem:
      'Design, marketing, and product teams needed faster campaign turnaround and stronger conversion performance without waiting on engineering bottlenecks for every content update.',
    solution:
      'Formed and led a dedicated delivery squad, translated marketing and UX requirements into a sprint roadmap, contributed hands-on frontend and API code, and delivered a structured CMS and CloudFront-backed deployment.',
    impact: [
      'Delivered complete revamp—design implementation, content pages, and CMS setup—in 4 months',
      'Enabled marketing team to launch regional campaigns and promotions independently',
      'Streamlined CI/CD deployments using GitHub Actions, Jenkins, and AWS S3/CloudFront',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'REST API',
      'CMS',
      'AWS CloudFront',
      'GitHub Actions',
    ],
  },
  {
    id: 'hkt-flexi',
    title: 'HKT Flexi — Digital Personal Loan Platform',
    shortTitle: 'HKT Flexi Lending',
    category: 'FinTech & Payments',
    period: '2020 – 2021',
    company: 'HKT Financial Services Limited',
    role: 'System Analyst',
    image: hktFlexi,
    liveUrl: 'https://www.hktflexi.com/en/',
    summary:
      'Backend API microservices and core lending workflows powering HKT Financial Services’ digital loan application across HKT Group’s ecosystem.',
    problem:
      'HKT Group wanted to offer seamless, fast digital personal loan applications tightly integrated with its online retail ecosystem under strict financial reliability and audit standards.',
    solution:
      'Authored detailed program specifications, built and tested Java Spring Boot backend APIs backed by Oracle DB, and led post-implementation production support across Agile delivery cycles.',
    impact: [
      'Successfully launched the HKT Flexi loan application into production',
      'Supported projected online shop sales growth across the HKT Group ecosystem',
      'Maintained high service availability through structured QA and production incident resolution',
    ],
    stack: [
      'Java Spring Boot',
      'Oracle DB',
      'JSP',
      'RESTful APIs',
      'Agile / SDLC',
      'Bitbucket & Jira',
    ],
  },
  {
    id: 'qhms-tpa-portal',
    title: 'Enterprise Healthcare TPA Backoffice & Unified Reporting',
    shortTitle: 'Healthcare TPA & Reporting',
    category: 'Healthcare & Enterprise',
    period: 'Apr 2025 – Present',
    company: 'Quality HealthCare Medical Services',
    role: 'Senior Application Analyst',
    image: null,
    isArchitectureDiagram: true,
    liveUrl: null,
    summary:
      'Third-Party Administration (TPA) backoffice systems and consolidated enterprise reporting portal serving major corporate clients including Cathay Pacific.',
    problem:
      'Enterprise healthcare claims administration relied on fragmented standalone reporting tools and complex multi-database workflows across MSSQL, PostgreSQL, and Oracle environments.',
    solution:
      'Partnering directly with business stakeholders to capture Cathay Pacific TPA requirements, developing backoffice portal modules on Microsoft Azure, and integrating legacy standalone Crystal and Jasper reporting into a unified web portal with Informatica ETL pipelines.',
    impact: [
      'Delivered tailored TPA backoffice workflows aligned with Cathay Pacific operational requirements',
      'Unified standalone reporting workflows directly into the main enterprise backoffice portal',
      'Bridged multi-RDBMS data sources (MSSQL, PostgreSQL, Oracle) with Informatica ETL and BI reporting',
    ],
    stack: [
      'MS Azure Cloud',
      'MSSQL',
      'PostgreSQL',
      'Oracle DB',
      'Informatica ETL',
      'Crystal Reports',
      'Jasper Reports',
    ],
  },
];

export const techCategories = [
  {
    id: 'ai',
    title: 'AI-Assisted Engineering',
    subtitle: 'Modern workflows for rapid, verified delivery',
    items: [
      'Spec-Driven AI Development',
      'AI Coding Agents & Copilots',
      'Context & Prompt Engineering',
      'AI-Assisted Refactoring',
      'Automated Test Generation',
      'Client-Side Grounded Q&A',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Web',
    subtitle: 'Responsive interfaces and modern web apps',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'JavaScript (ES6+)',
      'HTML5 & Semantic Markup',
      'CSS3 & Design Systems',
      'Java Server Pages (JSP)',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    subtitle: 'High-reliability APIs and distributed services',
    items: [
      'Java Spring Boot',
      'Node.js & Express.js',
      'Vert.x (Event-Driven)',
      'RESTful API Design',
      'Microservices Architecture',
      'Multi-Region PSP Payments',
    ],
  },
  {
    id: 'data',
    title: 'Databases, ETL & BI',
    subtitle: 'Enterprise data modeling and reporting systems',
    items: [
      'PostgreSQL',
      'Oracle DB & PL/SQL',
      'MS SQL Server',
      'MongoDB',
      'Informatica ETL',
      'Crystal & Jasper Reports',
      'Metabase',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, CI/CD & Tooling',
    subtitle: 'Containerized pipelines and team delivery',
    items: [
      'AWS (EC2, ECS, S3, Lambda, CloudFront)',
      'Microsoft Azure Cloud',
      'Docker & Portainer',
      'GitHub Actions & Jenkins',
      'Git, GitHub & Bitbucket',
      'Jira & Confluence',
    ],
  },
];

export const experiences = [
  {
    id: 'qhms',
    title: 'Senior Application Analyst',
    company: 'Quality HealthCare Medical Services Limited',
    period: 'Apr 2025 – Present',
    logo: qhms,
    location: 'Hong Kong',
    summary:
      'Leading requirements analysis, backoffice development, and reporting platform consolidation for corporate Third-Party Administration (TPA) healthcare systems.',
    highlights: [
      'Gather and analyze business requirements for Third-Party Administration (TPA) backoffice projects with Cathay Pacific.',
      'Develop and enhance TPA backoffice systems aligned with enterprise operational workflows.',
      'Revamp and integrate a standalone reporting system directly into the main backoffice portal.',
    ],
    skills: [
      'MS Azure',
      'MSSQL',
      'PostgreSQL',
      'Oracle DB',
      'Informatica ETL',
      'Crystal Reports',
      'Jasper Reports',
    ],
  },
  {
    id: 'seekers',
    title: 'Project Lead Developer & Full-Stack Software Engineer',
    company: 'Seekers Capital Group (Pocket Trader)',
    period: 'Jul 2021 – Aug 2024',
    logo: pocketTraderLogo,
    location: 'Hong Kong',
    summary:
      'Promoted from Full-Stack Software Engineer (2021–2022) to Project Lead Developer (2022–2024), owning the Pocket Trader web revamp, marketing platform, and global payment module.',
    highlights: [
      'Formed a cross-functional working squad and delivered the Pocket Trader marketing website revamp and CMS in 4 months.',
      'Architected and implemented the Deposit & Withdrawal payment module, integrating credit card and alternative PSPs across 10+ countries in APAC and Africa.',
      'Coordinated backend API contracts and schedules across Web, iOS, and Android engineering teams.',
      'Built React/TypeScript web applications and Java Spring Boot, Node.js, and Vert.x microservices deployed on AWS.',
    ],
    skills: [
      'React',
      'TypeScript',
      'Next.js',
      'Java Spring Boot',
      'Node.js',
      'Vert.x',
      'MongoDB',
      'PostgreSQL',
      'AWS',
      'GitHub Actions',
    ],
  },
  {
    id: 'hkt',
    title: 'System Analyst',
    company: 'HKT Financial Services Limited',
    period: 'Jan 2020 – Jul 2021',
    logo: hkt,
    location: 'Hong Kong',
    summary:
      'Developed backend APIs and production lending services for HKT Group’s FinTech arm.',
    highlights: [
      'Launched the HKT Flexi digital loan application to drive online shop sales under HKT Group.',
      'Developed Java Spring Boot backend APIs, authored detailed technical specifications, and led QA testing.',
      'Provided post-implementation production support and rapid issue resolution.',
    ],
    skills: ['Java Spring Boot', 'Oracle DB', 'JSP', 'Bitbucket', 'Jira', 'Confluence'],
  },
  {
    id: 'manulife',
    title: 'System Analyst',
    company: 'Manulife HK',
    period: 'Nov 2018 – Nov 2019',
    logo: manulife,
    location: 'Hong Kong',
    summary:
      'Enhanced core insurance systems for the New Business and Claims teams under tight regulatory deadlines.',
    highlights: [
      'Optimized and integrated the Voluntary Health Insurance Scheme (VHIS) into the legacy core insurance system ahead of a hard regulatory deadline.',
      'Delivered enhancements across Agile and SDLC lifecycles while maintaining strict QA standards.',
      'Analyzed and resolved complex production issues for business operations.',
    ],
    skills: ['Java Spring Boot', 'PL/SQL', 'Oracle DB', 'JSP', 'SDLC / Agile'],
  },
  {
    id: 'kn',
    title: 'Analyst Programmer',
    company: 'Kuehne + Nagel',
    period: 'Oct 2016 – Nov 2018',
    logo: kn,
    location: 'Hong Kong',
    summary:
      'Modernized internal financial accounting platforms and supported global logistics data warehousing.',
    highlights: [
      'Revamped the Internal Accounting System using Java Spring Boot, PL/SQL, and Oracle DB.',
      'Maintained enterprise data warehousing and Business Intelligence (BI) reporting initiatives.',
      'Provided post-implementation support and production root-cause analysis.',
    ],
    skills: ['Java Spring Boot', 'PL/SQL', 'Oracle DB', 'Jenkins', 'BI & Data Warehousing'],
  },
];

export const earlierRoles = [
  {
    period: 'Nov 2015 – Oct 2016',
    title: 'Analyst Programmer',
    company: 'Chow Sang Sang International',
    focus: 'Supply chain & inventory system enhancements (JSP, Java Spring Boot, PL/SQL, Oracle DB)',
  },
  {
    period: 'May 2013 – Oct 2015',
    title: 'Analyst Programmer',
    company: 'Milliontech Dvlt Limited',
    focus: 'Public-sector software delivery for Hong Kong Housing Authority & HKEAA (Java, Oracle DB)',
  },
  {
    period: 'Aug 2012 – Mar 2013',
    title: 'Crystal Report Programmer',
    company: 'Hong Kong Housing Society',
    focus: 'Enterprise Business Objects & Crystal Report system development (SAP BO, Oracle DB)',
  },
  {
    period: 'Aug 2011 – Aug 2012',
    title: 'Software Engineer',
    company: 'Hong Kong Inventory Limited',
    focus: 'Web application development and maintenance (ASP, MS SQL)',
  },
];

export const education = [
  {
    period: '2009 – 2011',
    degree: 'BSc (Hons) in Electronic and Computer Engineering',
    institution: 'The Open University of Hong Kong',
  },
  {
    period: '2007 – 2009',
    degree: 'Associate of Applied Science in Information Technology',
    institution: 'HKU SPACE Community College',
  },
];
