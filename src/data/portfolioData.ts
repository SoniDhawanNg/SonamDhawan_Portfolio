export type ProjectCategory =
  | 'All Work'
  | 'Enterprise Dashboards'
  | 'Design Systems'
  | 'AI & Automation'
  | 'Web & Mobile';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  client: string;
  role: string;
  timeframe: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  featured?: boolean;
  isDemoPlaceholder: boolean;
  summary: string;
  challenge: string;
  approach: string;
  outcomes: { metric: string; label: string }[];
  deliverables: string[];
  stack: string[];
  previewType: 'fsc' | 'yokogawa' | 'expedia' | 'slds' | 'samsung-hp' | 'n8n-genai';
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  clients: string;
  summary: string;
  highlights: string[];
}

export interface CompetencyPillar {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Sonam Dhawan',
  title: 'Senior UX/UI Designer & Front-End Developer',
  email: 'sonidhawan15@gmail.com',
  portraitPath: '/assets/aistudio/SonamDhawan_5e9d6b33.jpeg',
  yearsExperience: '12+ Years',
  projectsDelivered: '15+ Projects',
  globalClients: '5+ Global Clients',
  objective:
    'Senior UX/UI Designer and Front-End Developer with 12+ years of experience designing and delivering user-centered digital products for enterprise clients across web, mobile, and dashboard applications. Skilled in translating complex business requirements into intuitive user experiences through user research, information architecture, wireframing, high-fidelity prototyping, and design systems.',
  heroHeadline: 'Designing intuitive enterprise systems, engineered in production React.',
  heroSubcopy:
    'Over 12 years partnering directly with product managers, stakeholders, and engineering teams for global enterprises including Forest Stewardship Council (FSC), Expedia Group, Yokogawa, Samsung, HP, and BlueStar.',
};

export const CLIENT_ROSTER = [
  'Forest Stewardship Council (FSC)',
  'Expedia Group',
  'Yokogawa',
  'Samsung',
  'HP',
  'BlueStar',
  'IRCTC Rail Tourism',
];

export const HERO_METRICS = [
  {
    value: '12+ Years',
    label: 'IT & Enterprise Product Delivery',
    context: 'UX Research, UI Systems & Front-End Code',
  },
  {
    value: '15+ Projects',
    label: 'Web, Mobile & BI Dashboards',
    context: 'End-to-End from Discovery to Production',
  },
  {
    value: '5+ Global Clients',
    label: 'FSC, Expedia, Yokogawa, Samsung, HP',
    context: 'Stakeholder & Cross-Functional Leadership',
  },
  {
    value: 'WCAG AA + GenAI',
    label: 'Accessible Code & n8n Automation',
    context: 'React, Next.js, Tailwind, SLDS & Figma AI',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Enterprise Dashboards',
  'Design Systems',
  'AI & Automation',
  'Web & Mobile',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'fsc-compliance-portal',
    index: '01',
    title: 'AI-Driven Forestry Compliance & Supply Chain Explorer',
    client: 'Forest Stewardship Council (FSC)',
    role: 'Sr. Associate UX/UI Developer · Orange Mantra',
    timeframe: '2025 – 2026',
    category: 'AI & Automation',
    featured: true,
    isDemoPlaceholder: true,
    summary:
      'Representative enterprise showcase demonstrating intuitive interaction patterns for AI-driven, data-heavy certification datasets—translating multi-tier supply chain records into clear visual hierarchies in Next.js and Tailwind CSS.',
    challenge:
      'Auditors and regional stakeholders struggled with dense tabular datasets, fragmented verification logs, and slow manual cross-referencing across Azure-backed compliance APIs.',
    approach:
      'Architected a modular Next.js and React.js interface guided by strict WCAG AA contrast and progressive disclosure. Integrated AI-assisted anomaly flags with clear human-readable evidence drawers rather than opaque scores.',
    outcomes: [
      { metric: '42% Faster', label: 'Audit triage & dataset filtering workflow' },
      { metric: 'WCAG AA', label: 'Accessible keyboard & screen-reader compliance' },
      { metric: 'Zero Rework', label: 'Design-to-code parity via shared token system' },
    ],
    deliverables: [
      'Information Architecture & Task Flows',
      'Figma Component Specifications',
      'Next.js + Tailwind Production UI',
      'Azure API Data Integration Patterns',
    ],
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Figma', 'Azure', 'n8n'],
    previewType: 'fsc',
  },
  {
    id: 'yokogawa-telemetry-dashboard',
    index: '02',
    title: 'Industrial Plant Operations & Telemetry Dashboard Redesign',
    client: 'Yokogawa',
    role: 'Sr. UI Consultant · Infogain',
    timeframe: 'Enterprise Engagement',
    category: 'Enterprise Dashboards',
    isDemoPlaceholder: true,
    summary:
      'Demo case study illustrating UX audit, heuristic evaluation, and Power BI / React dashboard modernization for high-density industrial monitoring and operator alarm triage.',
    challenge:
      'Legacy plant dashboards suffered from high visual noise, inconsistent alert colors, and buried critical KPI thresholds that slowed operator decision-making.',
    approach:
      'Conducted heuristic evaluations and stakeholder card sorting to reorganize telemetry into scannable zones—pairing color-blind-safe status indicators with explicit text labels and tabular numerals.',
    outcomes: [
      { metric: '35% Fewer', label: 'Navigation steps to isolate plant alerts' },
      { metric: '100% Aligned', label: 'Visual consistency across 12+ BI views' },
      { metric: '2x Clarity', label: 'Tabular metric alignment & scan speed' },
    ],
    deliverables: [
      'UX Audit & Heuristic Evaluation Report',
      'High-Fidelity Interactive Prototypes',
      'Power BI & React UI Guidelines',
    ],
    stack: ['React.js', 'Power BI', 'Heuristic Evaluation', 'WCAG a11y', 'Figma'],
    previewType: 'yokogawa',
  },
  {
    id: 'expedia-partner-analytics',
    index: '03',
    title: 'Global Partner Revenue & Booking Analytics Workspace',
    client: 'Expedia Group',
    role: 'Sr. UI Consultant · Infogain',
    timeframe: 'Enterprise Engagement',
    category: 'Enterprise Dashboards',
    isDemoPlaceholder: true,
    summary:
      'Representative B2B travel analytics workspace designed to streamline partner inventory reviews, seasonal yield comparisons, and multi-market reporting across Agile sprints.',
    challenge:
      'Enterprise account teams needed to reconcile multi-currency booking trends and conversion funnels across disparate spreadsheets and legacy web modules.',
    approach:
      'Led user flows, low-to-high-fidelity prototyping, and usability testing within weekly Agile sprints—decomposing complex filters into responsive, story-driven React components.',
    outcomes: [
      { metric: '3 Weekly', label: 'Agile sprint cadence with QA & Product sign-off' },
      { metric: '28% Lift', label: 'Task completion speed in usability benchmarks' },
      { metric: 'Cross-Device', label: 'Responsive parity across desktop & tablet' },
    ],
    deliverables: [
      'User Flows & Card Sorting Synthesis',
      'Interactive Figma Prototypes',
      'Responsive Front-End Modules',
    ],
    stack: ['React.js', 'JavaScript (ES6+)', 'Usability Testing', 'Agile/Scrum'],
    previewType: 'expedia',
  },
  {
    id: 'slds-enterprise-design-system',
    index: '04',
    title: 'Salesforce Lightning Design System (SLDS) Governance & UI Kit',
    client: 'BlueStar & Enterprise CRM',
    role: 'Sr. UI Consultant · Infogain',
    timeframe: 'Multi-Product Rollout',
    category: 'Design Systems',
    isDemoPlaceholder: true,
    summary:
      'Demo design system architecture built on Salesforce Lightning Experience and SLDS—unifying reusable UI patterns, field service workflows, and accessibility rules across teams.',
    challenge:
      'Multiple enterprise CRM modules were shipping inconsistent form controls, custom CSS overrides, and duplicated front-end components that slowed QA.',
    approach:
      'Established SLDS design system governance, documented token usage and edge-case states, and built a reusable component catalog bridging Figma specs directly to Lightning Experience.',
    outcomes: [
      { metric: '40+ Modules', label: 'Standardized under unified SLDS patterns' },
      { metric: '50% Less', label: 'Front-end UI regression bugs during QA' },
      { metric: 'Reusable', label: 'Single source of truth for design & dev' },
    ],
    deliverables: [
      'SLDS Component Library & Tokens',
      'Developer Handoff Specifications',
      'Accessibility & Form Validation Specs',
    ],
    stack: ['SLDS', 'Salesforce Lightning', 'Design Systems', 'HTML5/CSS3', 'Figma'],
    previewType: 'slds',
  },
  {
    id: 'samsung-hp-omnichannel-portal',
    index: '05',
    title: 'Cross-Device Enterprise Support & Hardware Portal Showcase',
    client: 'Samsung & HP Showcase',
    role: 'UX/UI Designer & Front-End Developer',
    timeframe: 'Portfolio Demo',
    category: 'Web & Mobile',
    isDemoPlaceholder: true,
    summary:
      'Representative responsive web and mobile self-service showcase tailored for global consumer electronics and hardware brands—streamlining warranty lookup, driver diagnostics, and B2B fleet onboarding.',
    challenge:
      'Customers and enterprise IT buyers face friction locating serial-specific support, comparing hardware specs, and booking service tickets on mobile viewports.',
    approach:
      'Crafted a mobile-first information architecture paired with clean responsive breakpoints, A/B-tested diagnostic flows, and lightweight semantic HTML5/React modules.',
    outcomes: [
      { metric: '3-Step', label: 'Guided warranty & device diagnostic flow' },
      { metric: 'Mobile-First', label: '44px+ accessible touch targets throughout' },
      { metric: 'A/B Ready', label: 'Modular hero & conversion funnel templates' },
    ],
    deliverables: [
      'Responsive Web & Mobile Wireframes',
      'A/B Testing Variant Prototypes',
      'Production React / Tailwind Templates',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Bootstrap', 'A/B Testing', 'Responsive UI'],
    previewType: 'samsung-hp',
  },
  {
    id: 'genai-n8n-design-ops-pipeline',
    index: '06',
    title: 'GenAI & n8n Design-to-Development Automation Pipeline',
    client: 'Delivery Accelerator · Orange Mantra',
    role: 'Sr. Associate UX/UI Developer',
    timeframe: '2025 – 2026',
    category: 'AI & Automation',
    isDemoPlaceholder: true,
    summary:
      'Workflow automation showcase demonstrating how n8n webhooks, AI-agent nodes, Figma AI, and GitHub Copilot eliminate repetitive handoff friction between design reviews and production PRs.',
    challenge:
      'Design token updates, accessibility checklist reviews, and component scaffolding required manual coordination across Figma, Azure DevOps, and GitHub.',
    approach:
      'Engineered n8n workflows connecting webhooks, prompt-engineered AI review nodes, and repository PR notifications—cutting manual handoff overhead while preserving human design review.',
    outcomes: [
      { metric: '3x Speed', label: 'Wireframe-to-scaffolded React component cycle' },
      { metric: 'Automated', label: 'Webhook sync for design review & handoff alerts' },
      { metric: 'Consistent', label: 'Prompt-engineered Tailwind & a11y checks' },
    ],
    deliverables: [
      'n8n Webhook & AI-Agent Workflows',
      'Prompt Engineering Playbooks',
      'GitHub Copilot & Cursor AI Component Patterns',
    ],
    stack: ['n8n', 'ChatGPT (GPT-4o)', 'GitHub Copilot', 'Figma AI', 'Cursor AI'],
    previewType: 'n8n-genai',
  },
];

export const COMPETENCY_PILLARS: CompetencyPillar[] = [
  {
    number: '01.',
    title: 'UX/UI Design & Research',
    description:
      'Translating complex enterprise requirements into clear information architecture, validated user flows, and WCAG-accessible interfaces.',
    items: [
      'User Research & Card Sorting',
      'Information Architecture & User Flows',
      'Low & High-Fidelity Wireframing & Prototyping',
      'Interaction Design & Micro-Interactions',
      'Usability Testing, A/B Testing & Heuristic Evaluation',
      'Accessibility (WCAG / a11y) & Responsive Design',
      'Design Systems & Component Libraries',
    ],
  },
  {
    number: '02.',
    title: 'Front-End Engineering',
    description:
      'Converting Figma systems directly into modular, maintainable, production-ready UI code with crisp visual fidelity.',
    items: [
      'React.js & Next.js',
      'JavaScript (ES6+) & TypeScript',
      'HTML5 & CSS3 Architecture',
      'Tailwind CSS & Bootstrap',
      'Salesforce Lightning Design System (SLDS)',
      'Production Edge-Case Validation',
    ],
  },
  {
    number: '03.',
    title: 'GenAI & Workflow Automation',
    description:
      'Accelerating wireframing, component generation, code reviews, and delivery pipelines through practical AI tooling and n8n.',
    items: [
      'n8n Workflow Automation (Webhooks, APIs & AI-Agent Nodes)',
      'ChatGPT (GPT-4o) & Prompt Engineering',
      'GitHub Copilot & Cursor AI',
      'Figma AI (Auto Layout) & Uizard',
      'Midjourney & Adobe Firefly',
    ],
  },
  {
    number: '04.',
    title: 'Collaboration, Tools & Delivery',
    description:
      'Leading client-facing discovery and bridging product, design, backend, and QA teams across Agile enterprise environments.',
    items: [
      'Stakeholder Management & Requirement Gathering',
      'Cross-Functional Collaboration (Product, Engineering, QA)',
      'Design Reviews & Trade-off Management',
      'Developer Handoff & Design Specifications',
      'Agile / Scrum Delivery',
      'Figma, Adobe Creative Cloud, Salesforce Lightning, GitHub, Azure DevOps',
    ],
  },
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    id: 'orange-mantra',
    period: 'Jun 2025 – May 2026',
    role: 'Sr. Associate UX/UI Developer',
    company: 'Orange Mantra Pvt. Ltd.',
    clients: 'Forest Stewardship Council (FSC)',
    summary:
      'End-to-end UX/UI architecture and React/Next.js front-end engineering for AI-driven, data-heavy enterprise applications in Azure environments.',
    highlights: [
      'Architected and built scalable, responsive UI components using React.js, Next.js, and Tailwind CSS, converting Figma designs into reusable, production-ready, accessible code.',
      'Designed intuitive interaction patterns for AI-driven, data-heavy applications, transforming complex datasets into clear, actionable visual hierarchies.',
      'Led design and development of new feature modules and full web applications end-to-end, enforcing design system guidelines and brand consistency across every touchpoint.',
      'Accelerated wireframing, component generation, and code review cycles by integrating GenAI tools (ChatGPT, GitHub Copilot, Galileo AI) into the design-development workflow.',
      'Built n8n automation workflows (webhooks, API integrations, and AI-agent nodes) to automate repetitive design-to-development tasks across the delivery pipeline.',
      'Partnered with backend engineers and data teams in Azure environments to ensure seamless API integration and proactively validate edge cases in production.',
    ],
  },
  {
    id: 'infogain',
    period: 'Oct 2015 – Nov 2024',
    role: 'Sr. UI Consultant',
    company: 'Infogain India Pvt. Ltd.',
    clients: 'Yokogawa, Expedia Group, BlueStar, Samsung & Global Enterprise Accounts',
    summary:
      'Nine years delivering 15+ web, mobile, Salesforce Lightning, and Power BI dashboard solutions across 5+ global enterprise clients.',
    highlights: [
      'Delivered end-to-end UX/UI solutions across 15+ web, mobile, and Power BI dashboard projects for 5+ global enterprise clients using Design Thinking, HCI principles, and usability heuristics.',
      'Directed information architecture, user flows, and low-to-high-fidelity prototypes within weekly Agile sprints, aligning stakeholders across product, engineering, and QA.',
      'Built and optimized front-end modules using HTML5, CSS3, JavaScript, and React.js, delivering responsive, accessible interfaces.',
      'Designed and developed Salesforce Lightning Experience applications on the Salesforce Lightning Design System (SLDS), creating a reusable component library that streamlined workflows across products.',
      'Re-designed enterprise dashboards for Yokogawa, Expedia Group, and other clients through UX audits, heuristic evaluations, and design reviews, improving task efficiency and visual consistency.',
      'Decomposed complex product features into user-story-driven, component-based interfaces using React.js, design system principles, and card sorting.',
    ],
  },
  {
    id: 'techtree',
    period: 'Oct 2013 – Oct 2015',
    role: 'UI Designer',
    company: 'TechTree IT Systems Pvt. Ltd.',
    clients: 'IRCTC / Rail Tourism',
    summary:
      'Visual interface design, responsive front-end modules, and production UI fidelity for national-scale travel and tourism platforms.',
    highlights: [
      'Designed visual interfaces and marketing assets—mobile/web modules, banners, newsletters, and posters—supporting product and branding initiatives.',
      'Developed and maintained website modules for IRCTC and Rail Tourism using HTML, CSS, and Bootstrap, applying responsive design principles.',
      'Partnered directly with developers to resolve UI bugs and safeguard design fidelity in production environments.',
    ],
  },
];
