export const initialSuggestedPrompts = [
  'How does Kenny use AI to build software?',
  'Tell me about his current role at Quality HealthCare',
  'What is his payment gateway & FinTech experience?',
  'Summarize his full tech stack',
  'How was this portfolio rebuilt?',
];

const KNOWLEDGE_BASE = [
  {
    id: 'ai-workflow',
    title: 'AI-Assisted Software Engineering',
    keywords: [
      'ai',
      'artificial',
      'intelligence',
      'llm',
      'agent',
      'agentic',
      'copilot',
      'prompt',
      'workflow',
      'sdlc',
      'spec',
      'claude',
      'chatgpt',
      'gemini',
      'automation',
      'generate',
      'modern',
    ],
    phrases: [
      'use ai',
      'using ai',
      'ai engineering',
      'ai workflow',
      'build software with ai',
      'ai tools',
      'ai development',
    ],
    answer:
      'Kenny uses AI as a force multiplier across the entire software development lifecycle—pairing 14+ years of production system design with spec-driven AI workflows, agentic coding, and strict verification.',
    bullets: [
      'Spec & Architecture: Writes clear requirements, API contracts, and edge-case rules before invoking AI coding agents.',
      'Context-Driven Implementation: Iterates in small, reviewable vertical slices across React, Node.js, Java Spring Boot, and SQL.',
      'Verification Discipline: Gates every AI-assisted change with ESLint, build checks, responsive visual QA, and existing Docker/CI pipelines.',
    ],
    sources: [{ label: 'AI-Driven Engineering', sectionId: 'ai-engineering' }],
    followUps: [
      'How was this portfolio rebuilt?',
      'What is his full tech stack?',
    ],
  },
  {
    id: 'portfolio-meta',
    title: 'How This Portfolio Was Built',
    keywords: [
      'portfolio',
      'website',
      'site',
      'revamp',
      'rebuilt',
      'rewrite',
      'template',
      'static',
      'portainer',
      'docker',
      'fork',
      'assistant',
      'chatbot',
    ],
    phrases: [
      'how was this',
      'built this site',
      'this portfolio',
      'rebuilt',
      'same technique',
    ],
    answer:
      'This site itself is a live demonstration of Kenny’s AI-assisted engineering: he modernized a legacy forked template into a lightweight custom React + Vite + Vanilla CSS static SPA while preserving zero-config Docker + GHCR + Portainer deployment.',
    bullets: [
      'Removed 13 heavy Three.js WebGL canvases and unused template bloat for instant static loading.',
      'Centralized all career, project, and education data from CV_Kenny_Chan.pdf into a single source of truth.',
      'Added this deterministic client-side Q&A assistant—grounded in verified CV data with zero backend servers or API keys.',
    ],
    sources: [
      { label: 'Portfolio Rebuild Proof', sectionId: 'ai-engineering' },
      { label: 'Technical Stack', sectionId: 'stack' },
    ],
    followUps: [
      'How does Kenny use AI to build software?',
      'How can I contact Kenny?',
    ],
  },
  {
    id: 'qhms-current',
    title: 'Current Role — Quality HealthCare Medical Services',
    keywords: [
      'qhms',
      'quality',
      'healthcare',
      'medical',
      'current',
      'now',
      'present',
      'cathay',
      'pacific',
      'tpa',
      'backoffice',
      'azure',
      'informatica',
      'etl',
      'crystal',
      'jasper',
      'reporting',
      'analyst',
    ],
    phrases: [
      'current role',
      'currently working',
      'quality healthcare',
      'cathay pacific',
      'what does he do now',
    ],
    answer:
      'Since April 2025, Kenny has served as a Senior Application Analyst at Quality HealthCare Medical Services Limited in Hong Kong, focusing on enterprise Third-Party Administration (TPA) systems and reporting modernization.',
    bullets: [
      'Gathers and translates business requirements for TPA backoffice projects with Cathay Pacific.',
      'Develops core TPA backoffice portals backed by MSSQL, PostgreSQL, Oracle DB, and MS Azure Cloud.',
      'Revamps and integrates standalone Crystal and Jasper reporting systems with Informatica ETL into the unified backoffice portal.',
    ],
    sources: [
      { label: 'Healthcare TPA Case Study', sectionId: 'projects' },
      { label: 'Career Track', sectionId: 'experience' },
    ],
    followUps: [
      'What is his payment gateway & FinTech experience?',
      'Summarize his full tech stack',
    ],
  },
  {
    id: 'pocket-trader',
    title: 'Pocket Trader & Global Payments (Seekers Capital Group)',
    keywords: [
      'pocket',
      'trader',
      'seekers',
      'capital',
      'payment',
      'payments',
      'psp',
      'fintech',
      'forex',
      'trading',
      'africa',
      'apac',
      'deposit',
      'withdrawal',
      'marketing',
      'cms',
      'vertx',
      'aws',
      'cloudfront',
      'next',
    ],
    phrases: [
      'pocket trader',
      'payment gateway',
      'payment integration',
      '10+ countries',
      'marketing website',
    ],
    answer:
      'At Seekers Capital Group (Jul 2021 – Aug 2024), Kenny grew from Full-Stack Software Engineer to Project Lead Developer on Pocket Trader—delivering both global payment infrastructure and a major web revamp.',
    bullets: [
      'Integrated credit card and alternative Payment Service Providers (PSPs) across 10+ countries in APAC and Africa for deposits and withdrawals.',
      'Coordinated backend API architecture across Web, iOS, and Android squads using Java Spring Boot, Node.js, Vert.x, MongoDB, PostgreSQL, and AWS.',
      'Led a dedicated squad to complete the Pocket Trader marketing website redesign, content pages, and CMS setup in 4 months.',
    ],
    sources: [
      { label: 'Pocket Trader Case Studies', sectionId: 'projects' },
      { label: 'Seekers Capital Experience', sectionId: 'experience' },
    ],
    followUps: [
      'Tell me about his leadership experience',
      'What did he build at HKT Financial Services?',
    ],
  },
  {
    id: 'hkt-flexi',
    title: 'HKT Financial Services — HKT Flexi',
    keywords: [
      'hkt',
      'flexi',
      'loan',
      'lending',
      'financial',
      'telecom',
      'oracle',
      'spring',
      'springboot',
    ],
    phrases: ['hkt flexi', 'hkt financial', 'loan application'],
    answer:
      'From Jan 2020 to Jul 2021, Kenny worked as a System Analyst at HKT Financial Services Limited, contributing to the launch of the HKT Flexi digital loan application.',
    bullets: [
      'Developed Java Spring Boot backend APIs and Oracle DB integrations powering the loan workflow.',
      'Prepared detailed technical specifications, executed QA testing, and provided production incident support.',
      'Launched HKT Flexi to drive projected online shop sales across the broader HKT Group ecosystem.',
    ],
    sources: [
      { label: 'HKT Flexi Case Study', sectionId: 'projects' },
      { label: 'Experience Timeline', sectionId: 'experience' },
    ],
    followUps: [
      'What did he do at Manulife & Kuehne+Nagel?',
      'What is his payment gateway & FinTech experience?',
    ],
  },
  {
    id: 'enterprise-history',
    title: 'Insurance, Logistics & Public-Sector Background',
    keywords: [
      'manulife',
      'vhis',
      'insurance',
      'kuehne',
      'nagel',
      'logistics',
      'accounting',
      'chow',
      'sang',
      'milliontech',
      'government',
      'housing',
      'hkeaa',
      'retail',
      'supply',
      'chain',
      'years',
      'experience',
      'background',
      'career',
    ],
    phrases: [
      'manulife',
      'kuehne',
      'how many years',
      'work history',
      'earlier experience',
    ],
    answer:
      'Kenny brings 14+ years of production software engineering (since 2011) spanning five regulated and commercial industries: Healthcare, FinTech, Insurance, Logistics, and Retail/Government.',
    bullets: [
      'Manulife HK (2018–2019): Delivered Voluntary Health Insurance Scheme (VHIS) enhancements into the legacy core insurance system under a hard regulatory deadline.',
      'Kuehne + Nagel (2016–2018): Revamped the Internal Accounting System and maintained enterprise BI & data warehousing initiatives.',
      '2011–2016 Foundations: Delivered supply chain apps at Chow Sang Sang, government systems for HK Housing Authority & HKEAA, and SAP BO / Crystal reporting.',
    ],
    sources: [
      { label: 'Full Career Track', sectionId: 'experience' },
      { label: 'About Kenny', sectionId: 'about' },
    ],
    followUps: [
      'Tell me about his current role at Quality HealthCare',
      'What is his education background?',
    ],
  },
  {
    id: 'tech-stack',
    title: 'Full Technical Stack',
    keywords: [
      'stack',
      'tech',
      'technology',
      'technologies',
      'skills',
      'languages',
      'framework',
      'java',
      'react',
      'typescript',
      'javascript',
      'node',
      'nodejs',
      'express',
      'nextjs',
      'sql',
      'postgresql',
      'postgres',
      'mssql',
      'oracle',
      'mongodb',
      'aws',
      'azure',
      'cloud',
      'ci',
      'cd',
      'jenkins',
      'github',
      'frontend',
      'backend',
      'database',
      'microservices',
    ],
    phrases: [
      'tech stack',
      'programming languages',
      'what technologies',
      'cloud experience',
      'backend skills',
      'frontend skills',
    ],
    answer:
      'Kenny is a true full-stack engineer with deep Java & Node.js backend architecture skills, modern React/TypeScript frontend craft, multi-RDBMS/ETL expertise, and AWS/Azure cloud delivery.',
    bullets: [
      'Frontend: React, TypeScript, Next.js, JavaScript (ES6+), HTML5, CSS3, JSP.',
      'Backend & Cloud: Java Spring Boot, Node.js (Express), Vert.x event-driven services, RESTful APIs, AWS (EC2, ECS, S3, Lambda, CloudFront), MS Azure, Docker, GitHub Actions, Jenkins.',
      'Data & BI: PostgreSQL, Oracle DB (PL/SQL), MSSQL, MongoDB, Informatica ETL, Crystal Reports, Jasper Reports, Metabase.',
    ],
    sources: [{ label: 'Technical Stack Matrix', sectionId: 'stack' }],
    followUps: [
      'How does Kenny use AI to build software?',
      'What is his payment gateway & FinTech experience?',
    ],
  },
  {
    id: 'leadership',
    title: 'Technical Leadership & Cross-Functional Delivery',
    keywords: [
      'lead',
      'leader',
      'leadership',
      'project',
      'management',
      'manager',
      'squad',
      'team',
      'agile',
      'sprint',
      'vendor',
      'stakeholder',
      'ios',
      'android',
      'coordinate',
      'architecture',
    ],
    phrases: [
      'lead a team',
      'project lead',
      'leadership experience',
      'cross functional',
    ],
    answer:
      'Kenny combines hands-on engineering with proven technical project leadership—translating stakeholder goals into delivery plans and aligning multi-platform teams.',
    bullets: [
      'Served as Project Lead Developer (2022–2024) at Seekers Capital Group, forming working squads and planning timelines with design, marketing, and product.',
      'Led technical coordination across Web, iOS, and Android engineers plus external PSP onboarding teams across 10+ countries.',
      'Currently drives enterprise stakeholder requirement gathering with Cathay Pacific at Quality HealthCare.',
    ],
    sources: [
      { label: 'Core Capabilities', sectionId: 'about' },
      { label: 'Career Track', sectionId: 'experience' },
    ],
    followUps: [
      'Tell me about his current role at Quality HealthCare',
      'How can I contact Kenny?',
    ],
  },
  {
    id: 'education',
    title: 'Education & Academic Background',
    keywords: [
      'education',
      'degree',
      'university',
      'college',
      'ouhk',
      'open',
      'hkuspace',
      'bsc',
      'computer',
      'electronic',
      'engineering',
      'study',
      'qualification',
    ],
    phrases: ['where did he study', 'what degree', 'education background'],
    answer:
      'Kenny holds a Bachelor of Science (Honours) degree in Electronic and Computer Engineering alongside foundational IT training in Hong Kong.',
    bullets: [
      'BSc (Hons) in Electronic and Computer Engineering — The Open University of Hong Kong (2009 – 2011).',
      'Associate of Applied Science in Information Technology — HKU SPACE Community College (2007 – 2009).',
    ],
    sources: [{ label: 'Education & Foundations', sectionId: 'experience' }],
    followUps: [
      'Summarize his full tech stack',
      'How can I contact Kenny?',
    ],
  },
  {
    id: 'contact',
    title: 'Contact, Resume & Links',
    keywords: [
      'contact',
      'email',
      'reach',
      'hire',
      'hiring',
      'cv',
      'resume',
      'pdf',
      'download',
      'linkedin',
      'github',
      'phone',
      'location',
      'hong',
      'kong',
      'collaborate',
    ],
    phrases: ['how to contact', 'get in touch', 'download cv', 'hire kenny'],
    answer:
      'You can reach Kenny directly by email, LinkedIn, GitHub, or through the contact form at the bottom of this portfolio—and download his full CV PDF anytime.',
    bullets: [
      'Email: kennychan1225@gmail.com',
      'LinkedIn: linkedin.com/in/kennychanph · GitHub: github.com/ph-kenny-chan',
      'Full Resume: Click "Download CV" in the Hero, Experience, or Contact sections.',
    ],
    sources: [{ label: 'Contact Section', sectionId: 'contact' }],
    followUps: [
      'Tell me about his current role at Quality HealthCare',
      'How does Kenny use AI to build software?',
    ],
  },
];

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#\s-]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1);
}

export function answerQuestion(rawQuery) {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();

  if (!query) {
    return null;
  }

  // Handle simple greetings or broad "who is kenny" questions
  if (
    /^(hi|hello|hey|yo|good morning|good afternoon|good evening)\b/.test(
      lower
    ) ||
    lower.includes('who is kenny') ||
    lower.includes('tell me about kenny') ||
    lower === 'about kenny'
  ) {
    return {
      text: 'Kenny Chan is a Hong Kong-based Full-Stack Software Engineer and Senior Application Analyst with 14+ years of production experience across Healthcare, FinTech, Insurance, and Logistics—combining Java, React, Cloud platforms, and AI-assisted software engineering.',
      bullets: [
        'Currently Senior Application Analyst at Quality HealthCare Medical Services (Cathay Pacific TPA & Azure reporting).',
        'Previously Project Lead Developer at Seekers Capital Group (Pocket Trader web revamp & 10+ country PSP payments).',
        'Uses spec-driven AI workflows and coding agents to design, build, verify, and ship applications faster.',
      ],
      sources: [
        { label: 'About Kenny', sectionId: 'about' },
        { label: 'AI Engineering', sectionId: 'ai-engineering' },
      ],
      followUps: [
        'How does Kenny use AI to build software?',
        'What is his payment gateway & FinTech experience?',
        'Summarize his full tech stack',
      ],
    };
  }

  const tokens = tokenize(query);

  const ranked = KNOWLEDGE_BASE.map((entry) => {
    let score = 0;

    entry.phrases.forEach((phrase) => {
      if (lower.includes(phrase)) {
        score += 6;
      }
    });

    tokens.forEach((token) => {
      if (entry.keywords.includes(token)) {
        score += 3;
      } else if (
        token.length >= 4 &&
        entry.keywords.some((kw) => kw.includes(token) || token.includes(kw))
      ) {
        score += 1.5;
      }
    });

    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) {
    return {
      text: 'I am a static, CV-grounded assistant focused on Kenny Chan’s engineering career, technical stack, projects, and AI-assisted development workflow. Try asking about one of these topics:',
      bullets: [
        'AI-assisted development workflow & how this portfolio was rebuilt',
        'Current role at Quality HealthCare (TPA backoffice, Azure, Informatica)',
        'Pocket Trader global PSP payments (10+ countries) & HKT Flexi lending APIs',
        'Full tech stack (Java Spring Boot, React, TypeScript, Node.js, AWS/Azure) or contact info',
      ],
      sources: [
        { label: 'AI Engineering', sectionId: 'ai-engineering' },
        { label: 'Case Studies', sectionId: 'projects' },
      ],
      followUps: [
        'How does Kenny use AI to build software?',
        'Summarize his full tech stack',
        'How can I contact Kenny?',
      ],
    };
  }

  const best = ranked[0].entry;
  return {
    text: best.answer,
    bullets: best.bullets,
    sources: best.sources,
    followUps: best.followUps,
  };
}
