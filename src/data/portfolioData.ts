export type ProjectCategory =
  | 'All Work'
  | 'Enterprise Dashboards'
  | 'Design Systems'
  | 'AI & Automation'
  | 'Web & Mobile';

export interface JourneyStep {
  step: string;
  personaAction: string;
  systemTouchpoint: string;
  outcome: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface PlatformLayer {
  step: string;
  title: string;
  detail: string;
}

export interface KeyFeature {
  title: string;
  description: string;
}

export interface ResearchSectionData {
  methods: string[];
  participantsSummary: string;
  insights: { title: string; finding: string }[];
}

export interface BrainstormingSectionData {
  howMightWe: string;
  concepts: { title: string; rationale: string }[];
  informationArchitecture: string[];
}

export interface WireframeSectionData {
  layoutFocus: string;
  topZone: string;
  leftZone: string;
  centerZone: string;
  rightZone: string;
  annotations: string[];
}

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
  imagePath: string;
  imageAlt: string;
  figmaPrototypeUrl: string;
  summary: string;
  projectOverview: string;
  businessObjectives: string[];
  platformHeading: string;
  platformSummary: string;
  platformArchitecture: PlatformLayer[];
  designerResponsibilities: string[];
  research: ResearchSectionData;
  brainstorming: BrainstormingSectionData;
  wireframe: WireframeSectionData;
  userJourneys: JourneyStep[];
  challengesAndSolutions: ChallengeSolution[];
  keyFeatures: KeyFeature[];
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
    label: 'IT & Product Design Experience',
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
    title: 'Blockchain-Backed Forestry Compliance & Supply Chain Explorer',
    client: 'Forest Stewardship Council (FSC)',
    role: 'Sr. Associate UX/UI Developer · Orange Mantra',
    timeframe: '2025 – 2026',
    category: 'AI & Automation',
    featured: true,
    isDemoPlaceholder: true,
    imagePath: '/src/assets/images/showcase_fsc_blockchain_1796920619165.jpg',
    imageAlt:
      'Laptop mockup showing the FSC blockchain sustainability traceability and chain-of-custody ledger dashboard',
    figmaPrototypeUrl: 'https://www.figma.com/proto/fsc-blockchain-supply-chain-demo',
    projectOverview:
      'Global timber and forestry supply chains span thousands of mills, certifiers, and cross-border shipments. This enterprise platform unifies AI-assisted risk detection with an immutable blockchain Chain-of-Custody ledger so auditors and certificate holders can verify material provenance in seconds.',
    businessObjectives: [
      'Eliminate manual spreadsheet reconciliation and reduce certificate verification turnaround by 40%+.',
      'Provide a tamper-evident audit trail backed by blockchain ledger hashes across multi-tier suppliers.',
      'Deliver WCAG AA accessible, responsive Next.js interfaces deployed seamlessly in Azure.',
      'Ensure transparent human-in-the-loop review for AI-flagged supply chain discrepancies.',
    ],
    summary:
      'Representative enterprise showcase demonstrating intuitive UX patterns for blockchain-backed Chain-of-Custody verification and AI-driven compliance datasets—translating cryptographic ledger records into clear visual hierarchies in Next.js and Tailwind CSS.',
    platformHeading: 'Blockchain Technology & How the Platform Works',
    platformSummary:
      'To protect certification integrity without exposing auditors to raw cryptographic complexity, the platform pairs a permissioned blockchain verification layer with an indexed Azure query API and Next.js front-end.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Origin & Mill Minting',
        detail:
          'Certified harvest batches generate signed digital custody tokens containing volume, species, and geographic coordinates.',
      },
      {
        step: '02',
        title: 'Smart Contract Validation',
        detail:
          'Automated chaincode checks ensure downstream transfers never exceed certified input volume, preventing double-counting.',
      },
      {
        step: '03',
        title: 'Immutable Ledger Hash & AI Triage',
        detail:
          'Every custody handoff writes an immutable hash to the ledger while AI nodes surface mismatched customs or volume anomalies.',
      },
      {
        step: '04',
        title: 'Human-Centered Explorer UI',
        detail:
          'Next.js and React render clean lineage timelines, human-readable verification receipts, and one-click evidence drawers.',
      },
    ],
    designerResponsibilities: [
      'Led end-to-end UX discovery, stakeholder workshops, and information architecture for multi-tier Chain-of-Custody views.',
      'Translated complex blockchain transaction logs and AI confidence flags into plain-language audit patterns.',
      'Designed interactive Figma component libraries with Auto Layout and full WCAG AA contrast tokens.',
      'Engineered reusable React.js, Next.js, and Tailwind CSS front-end modules integrated with Azure backend APIs.',
      'Built n8n webhook automation for design-to-development QA checks and production edge-case validation.',
    ],
    research: {
      methods: ['Stakeholder Interviews', 'Contextual Inquiry', 'Audit Log Task Analysis'],
      participantsSummary:
        'Shadowed regional compliance auditors, supply-chain analysts, and Azure data engineers to map manual verification bottlenecks.',
      insights: [
        {
          title: 'Cryptographic Jargon Creates Friction',
          finding:
            'Auditors ignored raw block hashes and wallet signatures, needing plain-language verification badges backed by an optional proof drawer.',
        },
        {
          title: 'Context Switching Slowed Decisions',
          finding:
            'Reviewers previously opened 3–4 disconnected tabs to compare customs PDFs against supplier volume claims.',
        },
        {
          title: 'Trust Requires Explainable AI',
          finding:
            'Compliance leads needed exact variance percentages and rule triggers rather than opaque AI risk scores.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we make cryptographic Chain-of-Custody verification and AI anomaly detection feel as effortless as reviewing a clean financial ledger?',
      concepts: [
        {
          title: 'Concept A: Split Evidence Workbench',
          rationale:
            'Keep the auditor’s filtered queue on the left/center while sliding out blockchain receipts and customs PDFs in a non-blocking right inspector.',
        },
        {
          title: 'Concept B: Visual Lineage Breadcrumb',
          rationale:
            'Represent Forest → Mill → Warehouse → Retailer as connected interactive nodes showing verified volume balance at each hop.',
        },
      ],
      informationArchitecture: [
        'Compliance Overview & Priority Queue',
        'Chain-of-Custody Node Lineage Explorer',
        'AI Discrepancy Triage & Supporting Documents',
        'Cryptographic Ledger Receipt & Export',
      ],
    },
    wireframe: {
      layoutFocus: 'Three-pane compliance workspace balancing scan speed with deep verification',
      topZone: 'Global Search · Region & Risk Filter Segmented Controls',
      leftZone: 'Saved Audit Queues & Certification Tiers',
      centerZone: 'Lineage Node Strip + Tabular Chain-of-Custody Ledger',
      rightZone: 'Blockchain Verification Receipt & AI Evidence Drawer',
      annotations: [
        'Sticky queue filters stay pinned above tabular data',
        'Progressive disclosure keeps block hashes tucked inside the receipt drawer',
        'Keyboard-navigable rows with explicit Verified / Flagged text labels',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'Auditor logs in & filters flagged certificates by region',
        systemTouchpoint: 'Role-based queue with saved compliance views',
        outcome: 'Surfaces highest-risk batches immediately on load',
      },
      {
        step: 'Step 02',
        personaAction: 'Inspects batch provenance & blockchain custody chain',
        systemTouchpoint: 'Visual node lineage & cryptographic receipt drawer',
        outcome: 'Verifies origin-to-retail integrity without reading raw hashes',
      },
      {
        step: 'Step 03',
        personaAction: 'Reviews AI-flagged volume discrepancy & supporting docs',
        systemTouchpoint: 'Split evidence viewer with side-by-side customs PDF',
        outcome: 'Resolves audit queries 42% faster with zero context switching',
      },
      {
        step: 'Step 04',
        personaAction: 'Approves or escalates certification status',
        systemTouchpoint: 'Signed confirmation modal & immutable ledger write',
        outcome: 'Generates verifiable compliance report for stakeholders',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Auditors found raw blockchain hashes, wallet IDs, and smart-contract errors intimidating and hard to interpret during live reviews.',
        solution:
          'Abstracted cryptographic proofs behind human-readable verification receipts, clear lineage nodes, and an optional expandable technical proof drawer.',
      },
      {
        challenge:
          'Dense 20-column compliance tables broke layout on tablets and obscured critical anomaly flags.',
        solution:
          'Introduced progressive disclosure, sticky identifier columns, tabular numerals, and explicit icon + text status indicators.',
      },
    ],
    keyFeatures: [
      {
        title: 'Chain-of-Custody Lineage Graph',
        description:
          'Interactive visual path tracing certified forestry batches from harvest origin through processing mills to retail delivery.',
      },
      {
        title: 'AI Anomaly Triage Queue',
        description:
          'Filterable auditor workbench highlighting volume mismatches and missing documentation with transparent reasoning.',
      },
      {
        title: 'Blockchain Verification Receipt',
        description:
          'One-click cryptographic timestamp and block hash verification drawer tailored for non-technical compliance officers.',
      },
    ],
    outcomes: [
      { metric: '42% Faster', label: 'Audit triage & dataset filtering workflow' },
      { metric: 'WCAG AA', label: 'Accessible keyboard & screen-reader compliance' },
      { metric: 'Zero Rework', label: 'Design-to-code parity via shared token system' },
    ],
    deliverables: [
      'Information Architecture & Chain-of-Custody Flows',
      'High-Fidelity Figma Interactive Prototype',
      'Next.js + Tailwind Production UI Modules',
      'Azure API & Blockchain Receipt Integration',
    ],
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Blockchain Ledger UI', 'Figma', 'Azure', 'n8n'],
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
    imagePath: '/src/assets/images/showcase_yokogawa_telemetry_1796920620815.jpg',
    imageAlt:
      'Studio monitor displaying dark-slate Yokogawa turbine operations and Power BI industrial telemetry dashboard',
    figmaPrototypeUrl: 'https://www.figma.com/proto/yokogawa-telemetry-dashboard-demo',
    projectOverview:
      'Industrial plant engineers monitor continuous thermal, pressure, and vibration telemetry across turbines and compressors. This engagement modernized fragmented Power BI and web monitoring consoles into a unified, operator-first command experience.',
    businessObjectives: [
      'Reduce operator cognitive load and time-to-isolate critical equipment alarms.',
      'Standardize visual hierarchy and color-blind-safe alert semantics across 12+ plant BI views.',
      'Align Power BI data visualizations with custom React operational control modules.',
    ],
    summary:
      'Demo case study illustrating UX audit, heuristic evaluation, and Power BI / React dashboard modernization for high-density industrial monitoring and operator alarm triage.',
    platformHeading: 'Platform Architecture & How It Works',
    platformSummary:
      'The operations console bridges real-time plant sensor streams with Power BI analytical aggregations and a responsive React alert interface.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Sensor & PLC Ingestion',
        detail:
          'Field sensors stream turbine thermal load, line pressure, and vibration telemetry at sub-second intervals.',
      },
      {
        step: '02',
        title: 'Threshold & Anomaly Rules',
        detail:
          'Edge rules classify nominal, advisory, and critical equipment states before alerts reach the operator console.',
      },
      {
        step: '03',
        title: 'Power BI & Data Warehouse Sync',
        detail:
          '24-hour stability curves and shift comparisons aggregate cleanly for engineering trend reviews.',
      },
      {
        step: '04',
        title: 'Unified Operator Workspace',
        detail:
          'Dark-slate ergonomic UI pairs high-contrast tabular gauges with one-click equipment drill-downs.',
      },
    ],
    designerResponsibilities: [
      'Conducted heuristic evaluations and UX audits across legacy plant monitoring screens.',
      'Facilitated card sorting and workflow reviews with plant engineers, product owners, and QA.',
      'Redesigned information architecture and interactive Figma prototypes for alarm triage.',
      'Defined tabular numeral rules and color-blind-safe status pairings (icon + label + hue).',
    ],
    research: {
      methods: ['Heuristic Evaluation', 'Card Sorting', 'Control-Room Observation'],
      participantsSummary:
        'Reviewed 12+ existing Power BI dashboards alongside shift supervisors and reliability engineers.',
      insights: [
        {
          title: 'Alert Fatigue from Color-Only Dots',
          finding:
            'Operators missed true vibration spikes when dozens of unrelated metrics flashed green and red dots simultaneously.',
        },
        {
          title: 'Disjointed Equipment Context',
          finding:
            'Thermal, pressure, and RPM trends lived in separate reports, forcing manual timestamp matching.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we organize continuous high-frequency plant telemetry so operators spot real anomalies in under 3 seconds?',
      concepts: [
        {
          title: 'Concept A: Unit-Focused Telemetry Switcher',
          rationale:
            'Keep KPI strips, sparklines, and status tables synchronized to a single active turbine or compressor selector.',
        },
        {
          title: 'Concept B: Low-Glare Control Room Surface',
          rationale:
            'Adopt deep slate backgrounds with calm cyan/blue trend lines and reserved amber/crimson strictly for threshold breaches.',
        },
      ],
      informationArchitecture: [
        'Plant Health Summary & Active Unit Selector',
        'Real-Time Thermal, Pressure & Vibration Strip',
        '24-Hour Stability Trend Comparison',
        'Alarm Log & Maintenance Ticket Handoff',
      ],
    },
    wireframe: {
      layoutFocus: 'Low-glare telemetry command layout prioritizing unit switching and alarm triage',
      topZone: 'Plant Selector · Turbine / Compressor Segmented Switcher',
      leftZone: 'Active Equipment Tree & Threshold Alerts',
      centerZone: '3-Up KPI Gauges + 24h Time-Series Stability Chart',
      rightZone: 'Alarm Context & Maintenance Dispatch Form',
      annotations: [
        'Tabular monospace numerals prevent gauge jitter during live updates',
        'Explicit Nominal / Inspect text labels pair with status color',
        'Single-click unit switch updates all charts in place',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'Shift supervisor scans plant health overview',
        systemTouchpoint: 'Top-level equipment KPI strip & 24h stability sparkline',
        outcome: 'Instant situational awareness across turbines & compressors',
      },
      {
        step: 'Step 02',
        personaAction: 'Notices vibration peak threshold warning on Turbine A',
        systemTouchpoint: 'Explicit amber warning badge + inline delta indicator',
        outcome: 'Zero ambiguity vs. color-only legacy alerts',
      },
      {
        step: 'Step 03',
        personaAction: 'Drills into unit telemetry & compares historical curves',
        systemTouchpoint: 'Unit switcher & synchronized Power BI time-series pane',
        outcome: '35% fewer navigation steps to isolate root cause',
      },
      {
        step: 'Step 04',
        personaAction: 'Logs maintenance inspection ticket for field crew',
        systemTouchpoint: 'Contextual action drawer retaining telemetry snapshot',
        outcome: 'Seamless handoff between monitoring and field maintenance',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Legacy screens relied solely on red/green dots across dozens of gauges, creating false alarms and accessibility barriers.',
        solution:
          'Replaced dot scatter with explicit status labels, distinct icon shapes, and restrained dark-slate contrast surfaces.',
      },
      {
        challenge:
          'Operators had to jump across 4 separate Power BI reports to compare thermal load against vibration peaks.',
        solution:
          'Consolidated unit-level KPIs and 24-hour stability curves into a single-screen split layout.',
      },
    ],
    keyFeatures: [
      {
        title: 'Unit-Level Telemetry Switcher',
        description:
          'Instant switching between Turbine and Compressor telemetry without losing timeline context.',
      },
      {
        title: 'Ergonomic Dark-Slate Console',
        description:
          'Low-glare dark surfaces engineered for 24/7 control rooms with crisp tabular numeral alignment.',
      },
      {
        title: 'Consistent Power BI & React Kit',
        description:
          'Shared visual grammar unifying embedded BI charts and custom web operational controls.',
      },
    ],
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
    imagePath: '/src/assets/images/showcase_expedia_analytics_1796920622718.jpg',
    imageAlt:
      'Modern web browser mockup displaying Expedia Group global partner revenue and regional booking conversion analytics',
    figmaPrototypeUrl: 'https://www.figma.com/proto/expedia-partner-analytics-demo',
    projectOverview:
      'Global travel account managers and hospitality partners rely on accurate booking yield, regional conversion rates, and seasonal comparisons. This workspace replaced fragmented spreadsheet exports with an interactive analytics portal shipped across weekly Agile sprints.',
    businessObjectives: [
      'Enable account teams to compare EMEA, APAC, and AMER booking performance in one view.',
      'Accelerate weekly partner review preparation with interactive quarter-over-quarter filters.',
      'Maintain cross-device responsive parity for executive tablet reviews.',
    ],
    summary:
      'Representative B2B travel analytics workspace designed to streamline partner inventory reviews, seasonal yield comparisons, and multi-market reporting across Agile sprints.',
    platformHeading: 'Platform Architecture & How It Works',
    platformSummary:
      'Modular React front-end components consume multi-market revenue aggregations through clean filter state management and cached regional queries.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Multi-Market Booking Feeds',
        detail:
          'Aggregates daily partner reservations, cancellations, and average booking values across currencies.',
      },
      {
        step: '02',
        title: 'Normalized Yield Engine',
        detail:
          'Standardizes seasonal conversion percentages and growth deltas across partner tiers.',
      },
      {
        step: '03',
        title: 'Interactive Filter State',
        detail:
          'Quarter, region, and service-type controls update charts and breakdown tables in sync.',
      },
      {
        step: '04',
        title: 'Responsive React Workspace',
        detail:
          'Story-driven UI components ensure crisp rendering across desktop monitors and tablets.',
      },
    ],
    designerResponsibilities: [
      'Directed information architecture, user flows, and card sorting across travel partner workflows.',
      'Created low-to-high-fidelity interactive Figma prototypes within weekly Agile sprints.',
      'Ran moderated usability benchmarks with account managers to validate filter discoverability.',
      'Built and optimized responsive front-end React.js and ES6+ modules with QA sign-off.',
    ],
    research: {
      methods: ['Card Sorting', 'Moderated Usability Testing', 'Spreadsheet Workflow Audit'],
      participantsSummary:
        'Partnered with regional travel account managers preparing weekly and quarterly hospitality reviews.',
      insights: [
        {
          title: 'Hidden Filters Caused Repeated Re-Queries',
          finding:
            'Users frequently lost date and region context when switching between conversion charts and partner tables.',
        },
        {
          title: 'Tablet Review Readiness Was Critical',
          finding:
            'Account managers presented QBR data directly on tablets during on-site partner visits.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we turn multi-currency travel spreadsheets into an effortless executive story in under three clicks?',
      concepts: [
        {
          title: 'Concept A: Persistent Top Filter Bar',
          rationale:
            'Keep Region, Quarter, and Partner Tier locked at the top so every metric card and breakdown table stays synchronized.',
        },
        {
          title: 'Concept B: Side-by-Side Yield & Table View',
          rationale:
            'Pair visual conversion bar charts directly beside the partner breakdown ledger for immediate drill-down.',
        },
      ],
      informationArchitecture: [
        'Persistent Global Date & Region Toolbar',
        'Executive Revenue, Bookings & ABV KPI Row',
        'Regional Conversion Comparison Chart',
        'Partner-Level Growth Ledger',
      ],
    },
    wireframe: {
      layoutFocus: 'Synchronized filter-first analytics grid designed for both desktop and tablet QBRs',
      topZone: 'Date Range Picker · Region / Partner / Service Filter Bar',
      leftZone: 'Workspace Navigation Rail',
      centerZone: '3-Metric Revenue KPI Row + Conversion Bar Chart',
      rightZone: 'Sortable Partner Booking Breakdown Table',
      annotations: [
        'Filters persist across view switches without resetting state',
        'Right-aligned tabular figures ensure fast vertical financial scanning',
        'Tablet breakpoint stacks chart and table cleanly without horizontal scroll',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'Account manager opens Partner Revenue dashboard',
        systemTouchpoint: 'Executive KPI summary strip + 12-month revenue trend',
        outcome: 'Immediate visibility into total yield & booking volume',
      },
      {
        step: 'Step 02',
        personaAction: 'Filters by region (EMEA/APAC/AMER) and quarter',
        systemTouchpoint: 'Top-bar segmented selectors with instant chart sync',
        outcome: 'Isolates regional conversion dips in under 5 seconds',
      },
      {
        step: 'Step 03',
        personaAction: 'Inspects partner-by-partner growth breakdown table',
        systemTouchpoint: 'Sortable tabular ledger with explicit growth arrows',
        outcome: 'Replaces manual Excel VLOOKUP reconciliation',
      },
      {
        step: 'Step 04',
        personaAction: 'Presents seasonal recommendations in partner QBR',
        systemTouchpoint: 'Clean tablet-responsive presentation view',
        outcome: '28% faster task completion during stakeholder reviews',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Partner teams struggled with buried multi-select filter drawers that reset between views.',
        solution:
          'Promoted core Region, Quarter, and Service filters into a persistent, single-row toolbar.',
      },
      {
        challenge:
          'Multi-currency tables suffered from jagged column alignment during rapid number scanning.',
        solution:
          'Enforced monospace tabular numerals (`tabular-nums`) and consistent right-aligned financial columns.',
      },
    ],
    keyFeatures: [
      {
        title: 'Regional Conversion Yield Matrix',
        description:
          'Side-by-side comparison of regional conversion benchmarks and quarter-over-quarter lift.',
      },
      {
        title: 'Synchronized Partner Breakdown Table',
        description:
          'Real-time filtering across revenue, booking count, and growth deltas with clean typography.',
      },
      {
        title: 'Agile Component Modularity',
        description:
          'User-story-driven React cards enabling rapid rollout of new partner reporting metrics.',
      },
    ],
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
    imagePath: '/src/assets/images/showcase_slds_system_1796920620938.jpg',
    imageAlt:
      'Editorial design system specification sheet displaying CRM interface cards, typography scale, 8px spacing grid, and accessible form components',
    figmaPrototypeUrl: 'https://www.figma.com/proto/slds-enterprise-design-system-demo',
    projectOverview:
      'Enterprise CRM and field service teams were shipping disparate custom interfaces inside Salesforce Lightning Experience. This design system initiative established strict SLDS governance, reusable component kits, and documented accessibility specs across 40+ modules.',
    businessObjectives: [
      'Eliminate duplicated CSS overrides and inconsistent form validation across CRM squads.',
      'Accelerate front-end engineering velocity through a single Figma-to-SLDS source of truth.',
      'Guarantee WCAG AA keyboard focus states and 44px touch targets across service modules.',
    ],
    summary:
      'Demo design system architecture built on Salesforce Lightning Experience and SLDS—unifying reusable UI patterns, field service workflows, and accessibility rules across teams.',
    platformHeading: 'Platform Architecture & How It Works',
    platformSummary:
      'Built natively on Salesforce Lightning Experience tokens and modular component primitives so design updates propagate cleanly into production Lightning pages.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Design Token Foundation',
        detail:
          'Standardized 4px/8px spacing grids, typography scales, and semantic color tokens in Figma.',
      },
      {
        step: '02',
        title: 'SLDS Component Primitives',
        detail:
          'Audited and extended Lightning cards, accessible inputs, modals, and SLA status badges.',
      },
      {
        step: '03',
        title: 'Accessibility & State Specs',
        detail:
          'Documented explicit focus rings, inline validation messages, and keyboard tab order rules.',
      },
      {
        step: '04',
        title: 'Cross-Team Governance',
        detail:
          'Weekly design reviews and handoff playbooks kept 40+ CRM modules visually unified.',
      },
    ],
    designerResponsibilities: [
      'Owned SLDS design system architecture, component documentation, and token governance.',
      'Partnered with Salesforce Lightning engineers and QA to eliminate UI regression bugs.',
      'Defined field-service card anatomy, SLA priority layouts, and accessible form specs.',
      'Conducted design trade-off reviews across product managers and engineering leads.',
    ],
    research: {
      methods: ['Component Inventory Audit', 'Developer Handoff Interviews', 'QA Bug Analysis'],
      participantsSummary:
        'Audited 40+ CRM modules and interviewed Salesforce front-end developers and QA testers.',
      insights: [
        {
          title: '50% of UI Bugs Came from Custom Overrides',
          finding:
            'Ad-hoc CSS overrides conflicted with Salesforce platform releases and broke spacing across modules.',
        },
        {
          title: 'Missing Edge-Case State Specs',
          finding:
            'Design files rarely documented validation error, loading, and empty states, forcing developers to improvise.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we build an SLDS governance kit that makes doing the accessible, consistent thing the fastest path for developers?',
      concepts: [
        {
          title: 'Concept A: Token-Locked Figma Component Kit',
          rationale:
            'Mirror SLDS spacing, typography, and color tokens 1:1 in Figma Auto Layout variants.',
        },
        {
          title: 'Concept B: Interactive State Matrix Sheets',
          rationale:
            'Pair every component with explicit Default, Hover, Focus, Disabled, and Validation Error annotations.',
        },
      ],
      informationArchitecture: [
        'Foundations (4px/8px Spacing, Type Scale & Contrast)',
        'CRM Card Anatomy (Lead, Opportunity & SLA Cards)',
        'Accessible Form Controls & Validation Patterns',
        'Developer Handoff & Governance Checklist',
      ],
    },
    wireframe: {
      layoutFocus: 'Modular 8px-grid component anatomy and accessible CRM form blueprint',
      topZone: 'Typography Scale & Semantic Token Strip',
      leftZone: 'Component Category Tree (Cards / Forms / Modals)',
      centerZone: '8px Spacing Grid Card Anatomy + Button Matrix',
      rightZone: 'WCAG Focus, Error & Touch Target Specifications',
      annotations: [
        'Strict 8px / 16px / 24px padding cadence prevents nested card clutter',
        'All inputs include explicit labels, focus ring specs, and inline error copy',
        'Reusable Lightning templates cut QA UI defect rates in half',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'Product designer pulls SLDS card & form templates in Figma',
        systemTouchpoint: 'Published Figma component library with Auto Layout',
        outcome: 'Cuts wireframe-to-prototype time in half',
      },
      {
        step: 'Step 02',
        personaAction: 'Reviews interactive states & 8px spacing redlines',
        systemTouchpoint: 'Annotated handoff specs with focus & error states',
        outcome: 'Removes guesswork during developer implementation',
      },
      {
        step: 'Step 03',
        personaAction: 'Developer assembles Lightning Experience module',
        systemTouchpoint: 'Reusable SLDS + HTML5/CSS3 component patterns',
        outcome: '50% reduction in front-end QA defect tickets',
      },
      {
        step: 'Step 04',
        personaAction: 'Field service agent processes SLA ticket in production',
        systemTouchpoint: 'Consistent, keyboard-accessible Lightning interface',
        outcome: 'Faster ticket triage across 40+ enterprise modules',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Multiple teams wrote custom CSS overrides on top of Lightning components, breaking upgrades and visual consistency.',
        solution:
          'Replaced custom overrides with documented SLDS utility tokens and standardized card anatomy.',
      },
      {
        challenge:
          'Form validation errors lacked clear visual focus and screen-reader feedback.',
        solution:
          'Mandated explicit error messages paired with high-contrast 2px focus rings and icons.',
      },
    ],
    keyFeatures: [
      {
        title: '8px Grid & Typography Scale',
        description:
          'Strict spacing rhythm and type hierarchy ensuring clean density across complex CRM records.',
      },
      {
        title: 'Accessible Form Control Matrix',
        description:
          'Verified default, hover, focus, disabled, and validation error states compliant with WCAG AA.',
      },
      {
        title: 'Field Service SLA Cards',
        description:
          'Purpose-built Lightning record cards highlighting SLA priority and technician assignment at a glance.',
      },
    ],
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
    imagePath: '/src/assets/images/showcase_samsung_hp_1796920622384.jpg',
    imageAlt:
      'Laptop and smartphone side-by-side displaying a responsive enterprise hardware warranty and device diagnostics portal',
    figmaPrototypeUrl: 'https://www.figma.com/proto/samsung-hp-hardware-portal-demo',
    projectOverview:
      'Consumer and enterprise IT buyers managing hardware fleets need effortless serial lookup, firmware verification, and warranty service booking across desktop and mobile devices. This showcase demonstrates a mobile-first support funnel engineered with A/B-tested diagnostic flows.',
    businessObjectives: [
      'Reduce support ticket drop-off through a guided 3-step serial and warranty diagnostic flow.',
      'Deliver seamless responsive parity between desktop fleet portals and mobile field access.',
      'Support rapid A/B experimentation on support CTAs and self-service troubleshooting paths.',
    ],
    summary:
      'Representative responsive web and mobile self-service showcase tailored for global consumer electronics and hardware brands—streamlining warranty lookup, driver diagnostics, and B2B fleet onboarding.',
    platformHeading: 'Platform Architecture & How It Works',
    platformSummary:
      'A responsive React and Tailwind front-end layer connects device serial verification APIs with guided troubleshooting trees and warranty entitlement services.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Serial & Model Detection',
        detail:
          'Auto-detects hardware model or validates scanned serial numbers against entitlement records.',
      },
      {
        step: '02',
        title: 'Firmware & Health Check',
        detail:
          'Queries latest BIOS/firmware status and runs quick guided browser diagnostics.',
      },
      {
        step: '03',
        title: 'Warranty Entitlement Routing',
        detail:
          'Surfaces active Next-Day Care or B2B SLA coverage options transparently.',
      },
      {
        step: '04',
        title: 'Responsive Self-Service UI',
        detail:
          'Adapts cleanly from multi-column desktop fleet overviews to 44px+ thumb-friendly mobile cards.',
      },
    ],
    designerResponsibilities: [
      'Designed responsive desktop and mobile wireframes and interactive Figma prototypes.',
      'Structured A/B testing variants for warranty verification and self-service ticket deflection.',
      'Built lightweight, semantic HTML5, Tailwind CSS, and React.js responsive templates.',
      'Validated mobile touch target sizing (44px+ minimum) and cross-browser fidelity.',
    ],
    research: {
      methods: ['Support Funnel Drop-off Analysis', 'Mobile Usability Benchmark', 'A/B Hypothesis Framing'],
      participantsSummary:
        'Analyzed common friction points across enterprise IT buyers and mobile consumers checking hardware warranties.',
      insights: [
        {
          title: 'Deep Category Trees Caused Abandonment',
          finding:
            'Users left support portals when asked to navigate 4+ nested model-year menus before seeing warranty options.',
        },
        {
          title: 'Mobile Field Technicians Need Large Targets',
          finding:
            'Serial scanning and quick diagnostic actions happen on phones in server closets and repair desks.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we compress a 10-minute hardware warranty lookup into a 3-step self-service flow across desktop and mobile?',
      concepts: [
        {
          title: 'Concept A: Serial-First Guided Diagnostic Card',
          rationale:
            'Lead immediately with serial recognition, automated firmware status, and clear warranty eligibility.',
        },
        {
          title: 'Concept B: Adaptive Thumb-Action Sheet',
          rationale:
            'Convert desktop quick-action grids into stacked 44px+ mobile touch buttons below 768px.',
        },
      ],
      informationArchitecture: [
        'Instant Serial / QR Recognition Hero',
        'Device Health & Firmware Verification Strip',
        'Warranty Coverage & Next-Day Care Card',
        'Guided Repair Ticket & Driver Download',
      ],
    },
    wireframe: {
      layoutFocus: 'Responsive desktop fleet overview adapting cleanly to mobile thumb navigation',
      topZone: 'Serial Search & Device Model Header',
      leftZone: 'Registered Fleet Sidebar (Desktop) / Drawer (Mobile)',
      centerZone: 'Firmware Health Scan + Warranty Eligibility Cards',
      rightZone: 'Quick Actions (Diagnostics / Update / Book Repair)',
      annotations: [
        'All mobile action buttons enforce minimum 44px touch height',
        'Serial recognition skips nested product category trees',
        'A/B slot ready for testing self-service vs. live chat CTA priority',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'User enters device serial or scans QR tag on mobile',
        systemTouchpoint: 'Instant model recognition card with device preview',
        outcome: 'Eliminates manual product-code hunting',
      },
      {
        step: 'Step 02',
        personaAction: 'Runs quick firmware & hardware health scan',
        systemTouchpoint: 'Clear progress indicator & plain-English health summary',
        outcome: 'Identifies driver updates before logging a support ticket',
      },
      {
        step: 'Step 03',
        personaAction: 'Verifies active warranty & next-day service eligibility',
        systemTouchpoint: 'Transparent coverage status card with expiration date',
        outcome: 'Builds immediate user trust without hidden clauses',
      },
      {
        step: 'Step 04',
        personaAction: 'Books repair pickup or downloads verified update',
        systemTouchpoint: 'Single-tap mobile action buttons',
        outcome: 'Higher self-service completion across mobile & desktop',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Users abandoned legacy support portals when faced with 15+ nested product category dropdowns.',
        solution:
          'Replaced deep category trees with direct serial lookup and a 3-step guided diagnostic flow.',
      },
      {
        challenge:
          'Desktop-first support tables clipped horizontally on smartphones.',
        solution:
          'Designed fluid card breakpoints with thumb-accessible primary actions on mobile.',
      },
    ],
    keyFeatures: [
      {
        title: '3-Step Guided Triage Flow',
        description:
          'Moves users smoothly from serial identification to firmware check and warranty resolution.',
      },
      {
        title: 'Desktop & Mobile Breakpoint Parity',
        description:
          'Consistent visual clarity whether managing 50 enterprise laptops or checking one device on mobile.',
      },
      {
        title: 'A/B Ready Conversion Modules',
        description:
          'Modular React hero and quick-action cards ready for iterative conversion testing.',
      },
    ],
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
    imagePath: '/src/assets/images/showcase_n8n_genai_1796920623556.jpg',
    imageAlt:
      'Glass display illustrating a dark-mode visual n8n workflow automation graph connecting Figma tokens, AI-agent review, and React component handoff',
    figmaPrototypeUrl: 'https://www.figma.com/proto/n8n-genai-design-ops-demo',
    projectOverview:
      'Designers and front-end engineers lose hours every sprint manually translating Figma token changes, running repetitive accessibility checklists, and writing boilerplate component scaffolding. This internal accelerator automates design-to-code handoff using n8n webhooks, AI-agent nodes, and GitHub Copilot.',
    businessObjectives: [
      'Cut wireframe-to-scaffolded React component turnaround time by 3x.',
      'Automate WCAG contrast and design token diff checks whenever Figma libraries publish updates.',
      'Streamline communication across Figma, Azure DevOps, and GitHub Pull Requests.',
    ],
    summary:
      'Workflow automation showcase demonstrating how n8n webhooks, AI-agent nodes, Figma AI, and GitHub Copilot eliminate repetitive handoff friction between design reviews and production PRs.',
    platformHeading: 'Automation Architecture & How It Works',
    platformSummary:
      'Event-driven n8n workflows listen for Figma library webhooks, invoke prompt-engineered GPT-4o accessibility audits, and trigger clean React + Tailwind scaffolding.',
    platformArchitecture: [
      {
        step: '01',
        title: 'Figma Token Webhook',
        detail:
          'Publishing a Figma Auto Layout or variable update fires a structured JSON payload to n8n.',
      },
      {
        step: '02',
        title: 'GPT-4o Accessibility Audit Node',
        detail:
          'An AI-agent node checks contrast ratios, semantic landmarks, and missing interactive states.',
      },
      {
        step: '03',
        title: 'Copilot & Cursor AI Scaffolding',
        detail:
          'Curated prompt templates convert verified specs into clean React + Tailwind TypeScript modules.',
      },
      {
        step: '04',
        title: 'GitHub PR & Azure DevOps Sync',
        detail:
          'Opens a draft review branch and notifies product/QA stakeholders automatically.',
      },
    ],
    designerResponsibilities: [
      'Architected n8n workflows combining webhooks, REST API integrations, and AI-agent nodes.',
      'Authored prompt engineering playbooks for ChatGPT (GPT-4o), GitHub Copilot, and Cursor AI.',
      'Configured Figma AI Auto Layout component conventions for predictable code generation.',
      'Maintained human-in-the-loop design reviews to safeguard visual polish and edge cases.',
    ],
    research: {
      methods: ['Sprint Handoff Time Study', 'Developer Bottleneck Retrospectives'],
      participantsSummary:
        'Tracked repetitive handoff friction across UX designers, React developers, and QA engineers over 4 Agile sprints.',
      insights: [
        {
          title: 'Token Drift Caused Silent Regressions',
          finding:
            'Small Figma spacing and color tweaks frequently took days to propagate into Tailwind config files.',
        },
        {
          title: 'Boilerplate Slowed Feature Velocity',
          finding:
            'Engineers spent repetitive hours wiring props and accessibility attributes before solving core UX logic.',
        },
      ],
    },
    brainstorming: {
      howMightWe:
        'How might we connect Figma design decisions directly to accessible React scaffolding without replacing human craft?',
      concepts: [
        {
          title: 'Concept A: Event-Driven n8n Webhook Chain',
          rationale:
            'Trigger an automated audit + diff pipeline the moment a designer publishes a Figma component update.',
        },
        {
          title: 'Concept B: Token-Grounded AI Prompt Templates',
          rationale:
            'Feed exact Tailwind and WCAG constraints to GPT-4o and Copilot so generated components match production standards.',
        },
      ],
      informationArchitecture: [
        'Figma Library & Token Source Triggers',
        'n8n Webhook & AI-Agent Evaluation Canvas',
        'React + Tailwind Code Diff Preview',
        'GitHub PR & Azure DevOps Sync Log',
      ],
    },
    wireframe: {
      layoutFocus: 'Visual node-orchestration workspace mapping design triggers to code PR outputs',
      topZone: 'Workflow Selector · Run Flow / Sync Status Bar',
      leftZone: 'Component Library & Design Token Triggers',
      centerZone: 'Connected Node Graph (Webhook → AI Audit → CodeGen)',
      rightZone: 'Generated React Component Diff & Handoff Checklist',
      annotations: [
        'Each node displays clear stage status (Analyzing / Approved / Ready)',
        'Human review gate required before merging automated PRs',
        'Visual token swatches preview live color & spacing diffs',
      ],
    },
    userJourneys: [
      {
        step: 'Step 01',
        personaAction: 'Designer updates spacing or color tokens in Figma',
        systemTouchpoint: 'Figma publish event triggers n8n webhook',
        outcome: 'Zero manual changelog writing required',
      },
      {
        step: 'Step 02',
        personaAction: 'AI-agent node evaluates contrast & state completeness',
        systemTouchpoint: 'Automated audit summary posted to review channel',
        outcome: 'Catches missing hover/focus/error specs before coding',
      },
      {
        step: 'Step 03',
        personaAction: 'Front-end developer scaffolds module with Copilot/Cursor',
        systemTouchpoint: 'Token-aligned React + Tailwind component template',
        outcome: '3x faster sprint component delivery',
      },
      {
        step: 'Step 04',
        personaAction: 'Team validates preview build & merges PR',
        systemTouchpoint: 'Synced Azure DevOps ticket & GitHub PR checklist',
        outcome: 'Consistent quality with zero handoff drift',
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          'Raw AI code generation often produced generic styles that ignored enterprise design system tokens.',
        solution:
          'Grounded AI prompts and n8n payloads directly in the team’s Figma JSON token schema and Tailwind config.',
      },
      {
        challenge:
          'Design handoff updates frequently went unnoticed between Figma and Azure DevOps.',
        solution:
          'Automated webhook notifications linking exact Figma frames to GitHub branches and Azure work items.',
      },
    ],
    keyFeatures: [
      {
        title: 'Visual n8n Webhook Orchestration',
        description:
          'Transparent 4-stage node pipeline connecting design systems, AI checks, and Git repositories.',
      },
      {
        title: 'Prompt-Engineered a11y Guardrails',
        description:
          'Automated verification of WCAG AA contrast, focus indicators, and keyboard semantics.',
      },
      {
        title: 'Design-to-React Token Parity',
        description:
          'Direct synchronization between Figma variables and production Tailwind CSS utility classes.',
      },
    ],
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
