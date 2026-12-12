import type { ProductCategory, ProductItem, ServiceItem, TrainingTrack } from '../types';

export const COMPANY_INFO = {
  brandName: 'Dosagel Systems',
  legalOwner: 'George Osafo (Dosagel Systems)',
  tagline: 'Software Engineering, Applied AI & Technical Enablement',
  email: 'dosagel.sys@gmail.com',
  phone: '+233204749113',
  phoneDisplay: '+233 20 474 9113',
  whatsappNumber: '233204749113',
  githubUrl: 'https://github.com/georgeosafo-me',
  privacyHubUrl: 'https://georgeosafo-me.github.io/privacy-policy/',
  location: 'Nsawam & Accra, Ghana',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'EdTech & Schools',
  'Ministry & Community',
  'Productivity & Mobile',
  'Retail & Commerce',
  'STEM Publishing & Media',
  'AI & Automation',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'el-dosage-church',
    name: 'El-Dosage Church Suite',
    tagline: 'Multi-Tenant Ministry Operating System for Administration, Care & Live Media',
    category: 'Ministry & Community',
    platforms: ['Web Cloud', 'Android', 'Media Console'],
    status: 'Enterprise Suite',
    monogram: 'ED',
    monogramTone: 'bg-[#172A46] text-[#E6B85C]',
    iconUrl: '/assets/products/eldosage-church-icon.png',
    screenshots: [
      {
        src: '/assets/products/eldosage-church-hero.webp',
        caption: 'El-Dosage Multi-Tenant Cloud Portal & Mobile Companion',
      },
      {
        src: '/assets/products/eldosage-church-dashboard.webp',
        caption: 'Congregational Pulse, Pastoral Intelligence & Calendar Workspace',
      },
    ],
    summary:
      'A production multi-tenant platform uniting member registries, Dual-Layer Family Engines, QR attendance & absentee follow-up, non-profit double-entry accounting, and sanctuary projection.',
    problemSolved:
      'Congregations typically split operations across disconnected spreadsheets, accounting ledgers, and projection PCs. El-Dosage unifies pastoral care, secretariat records, inter-church transfers, and media booth projection with offline-first sync.',
    keyFeatures: [
      {
        title: 'Dual-Layer Family & Member Registry',
        detail:
          'Models both nuclear biological links and extended household structures alongside spiritual milestones, welfare records, and zonal mapping.',
      },
      {
        title: 'QR Check-In & Absentee Rescue Workflows',
        detail:
          'Generates QR member ID cards, tracks attendance streaks, and automatically assigns care teams when members miss consecutive services.',
      },
      {
        title: 'Secretariat, Post Office & Non-Profit Treasury',
        detail:
          'Digital Baptism/Marriage registers, inter-church transfer protocol, meeting minutes automation, and audited double-entry accounting.',
      },
      {
        title: 'Integrated Sanctuary Presentation Console',
        detail:
          'Built-in live projection booth supporting slide decks, lower-thirds, parallel Bible translations, and shape-note music lessons.',
      },
    ],
    techHighlights: [
      'React 19 & TypeScript',
      'Multi-Tenant Firestore',
      'Offline-First Cache',
      'Capacitor Android',
      'QR ID Generation',
      'Role-Based Security',
    ],
    metrics: ['Multi-Tenant Isolation', 'v4.3 Production Release', 'Offline Read/Write Sync'],
    liveUrl: 'https://el-dosage-cocmgmt.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/church.html',
    featuredOnHome: true,
  },
  {
    id: 'classdesk-gh',
    name: 'ClassDesk GH (GES STP)',
    tagline: 'Offline-First Teacher Assessment Suite with Dual Camera OCR & SBA Analytics',
    category: 'EdTech & Schools',
    platforms: ['Android', 'iOS', 'Offline SQLite'],
    status: 'Production',
    monogram: 'CD',
    monogramTone: 'bg-[#19355E] text-white',
    iconUrl: '/assets/products/classdesk-icon.png',
    summary:
      'Built for classroom educators to manage multiple cohorts, compute scaled A1–F9 assessments, digitize paper scoresheets via Dual Camera OCR, and generate printable transcripts completely offline.',
    problemSolved:
      'Teachers spend evenings transcribing handwritten marksheets and computing scaled SBA totals without dependable classroom connectivity. ClassDesk GH automates capture, grading, grouping, and PDF reporting locally on the device.',
    keyFeatures: [
      {
        title: 'Dual Camera OCR Digitization',
        detail:
          'Photograph physical scoresheets to auto-populate assessment columns, or scan printed class lists to bulk-import student names and index numbers.',
      },
      {
        title: '100% Offline SQLite Engine + Cloud Backup',
        detail:
          'Every class, student, and score lives in a fast on-device SQLite database with optional Firebase cloud sync and JSON archive export.',
      },
      {
        title: 'Collaborative Grouping & Performance Heatmaps',
        detail:
          'Organize balanced student study groups, assign group assessments, and inspect visual grade distribution and trajectory charts.',
      },
      {
        title: 'GES Academic Timeline & Official PDF Transcripts',
        detail:
          'Tracks academic weeks automatically from reopening dates and exports formatted PDF transcripts and CSV spreadsheets.',
      },
    ],
    techHighlights: [
      'React Native / Expo',
      'Local SQLite Database',
      'Camera Vision OCR',
      'Automated SBA Scaling',
      'Firebase Backup',
      'PDF & CSV Export',
    ],
    metrics: ['Zero-Internet Classroom Operation', 'Dual OCR Roster & Score Scan', 'A1–F9 SBA Engine'],
    featuredOnHome: true,
  },
  {
    id: 'prokey-keyboard',
    name: 'ProKey Smart Keyboard',
    tagline: 'Native Android System Keyboard with Scientific Math Solver & Live Calculator',
    category: 'Productivity & Mobile',
    platforms: ['Native Android IME', 'Kotlin / Compose'],
    status: 'Native Android',
    monogram: 'PK',
    monogramTone: 'bg-[#1B2436] text-slate-100',
    iconUrl: '/assets/products/prokey-icon.png',
    screenshots: [
      {
        src: '/assets/products/prokey-math.webp',
        caption: 'In-Keyboard Scientific Math Layout & Native KaTeX Equation Evaluation',
      },
      {
        src: '/assets/products/prokey-qwerty.webp',
        caption: 'Precision QWERTY Glide Layout with Long-Press Secondary Popups',
      },
    ],
    summary:
      'A native Android InputMethodService engineered in Kotlin and Jetpack Compose that integrates swipe typing, real-time expression calculation, D-Pad cursor control, and KaTeX scientific math directly into any app.',
    problemSolved:
      'Students, engineers, and technical writers constantly leave their active chat or document to calculate expressions or type mathematical symbols. ProKey brings full calculation and equation solving directly into the system keyboard.',
    keyFeatures: [
      {
        title: 'Scientific Math Boards & KaTeX Rendering',
        detail:
          'Dedicated symbol decks for Calculus, Linear Algebra, Statistics, and Chemistry with crisp equation preview and step-by-step evaluation.',
      },
      {
        title: 'Live Expression Calculator Strip',
        detail:
          'Evaluates arithmetic and parenthesized expressions as you type, supports memory registers (MC/MR/M+/M-), and inserts results in one tap.',
      },
      {
        title: 'Glide Typing & Dynamic Touch Mapping',
        detail:
          'Responsive swipe word prediction paired with centered index-0 long-press popups for rapid symbol entry without lifting a finger.',
      },
      {
        title: 'Precision D-Pad Editing Cockpit',
        detail:
          'Character-level directional cursor controls with dedicated Cut, Copy, Paste, Select All, Undo, and Redo keys.',
      },
    ],
    techHighlights: [
      'Kotlin & Jetpack Compose',
      'Android InputMethodService',
      'StateFlow Architecture',
      'KaTeX Math Typography',
      'On-Device Bigram Dictionary',
    ],
    metrics: ['120Hz Native Compose UI', 'System-Wide Android IME', 'Local-First Dictionary Privacy'],
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/prokey.html',
    featuredOnHome: true,
  },
  {
    id: 'stemfinite-hub',
    name: 'STEMfinite Learning Hub',
    tagline: 'Interactive High-School STEM Platform, Live HoloBoard & Guided Curriculum Engine',
    category: 'EdTech & Schools',
    platforms: ['Web Cloud', 'Android', 'Live RTC'],
    status: 'Live Cloud',
    monogram: 'SF',
    monogramTone: 'bg-[#0F363D] text-[#5CE1E6]',
    iconUrl: '/assets/products/stemfinite-icon.png',
    summary:
      'A structured STEM learning platform combining curriculum-aligned lesson packs, live instructor HoloBoard whiteboards, persistent classroom rosters, and guided mathematical problem solving.',
    problemSolved:
      'High-school learners often lack interactive practice outside school hours, while tutors need live digital whiteboards and automated mastery diagnostics aligned with Core & Additional Mathematics, Physics, and Chemistry.',
    keyFeatures: [
      {
        title: 'Multi-Subject Validated Curriculum Packs',
        detail:
          'Structured modules covering Additional Mathematics, Core Mathematics, Physics, Chemistry, and General Science with automated diagram & explainer quality checks.',
      },
      {
        title: 'Guided Step-by-Step Tutor & Voice Explanations',
        detail:
          'Delivers LaTeX-formatted conceptual breakdowns, error-spotting drills, and spoken audio walkthroughs.',
      },
      {
        title: 'HoloBoard Live Virtual Classroom',
        detail:
          'Real-time collaborative whiteboard with Agora voice/video sessions and permanent Class Codes for instructor cohorts.',
      },
      {
        title: 'Role-Based Paystack Subscription Engine',
        detail:
          'Differentiated student and instructor plans with administrative fee and feature controls.',
      },
    ],
    techHighlights: [
      'React 19 & Vite',
      'KaTeX & Math.js',
      'Three.js Interactive Visuals',
      'Agora Live RTC',
      'Paystack Billing',
      'Capacitor Android',
    ],
    metrics: ['5 STEM Subject Domains', 'Automated Content Linting', 'Live Instructor Command'],
    liveUrl: 'https://stemfinite-hub.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/school.html',
    featuredOnHome: true,
  },
  {
    id: 'dosagel-edu',
    name: 'DosagelEdu',
    tagline: 'Dual-Mode Institutional Management Platform for K-12 & Higher Education',
    category: 'EdTech & Schools',
    platforms: ['Web Cloud', 'Android', 'Admin Suite'],
    status: 'Production',
    monogram: 'DE',
    monogramTone: 'bg-[#26234B] text-[#F2B84B]',
    iconUrl: '/assets/products/dosageledu-icon.png',
    summary:
      'A single-codebase institutional command center serving both K-12 schools (Creche–SHS) and Higher Education colleges, dynamically adapting terminology, grading models, admissions, and financial workflows.',
    problemSolved:
      'Educational institutions outgrow disconnected spreadsheets and rigid single-tier portals. DosagelEdu consolidates admissions, student records, academic reporting, and fee management into one adaptable platform.',
    keyFeatures: [
      {
        title: 'Adaptive K-12 & Tertiary Modes',
        detail:
          'Switches seamlessly between term-based K-12 report cards and semester/programme credit structures for colleges.',
      },
      {
        title: 'End-to-End Admissions & Prospectus Workflow',
        detail:
          'Handles digital applicant intake, programme placement, photo capture, and automated prospectus issuance.',
      },
      {
        title: 'Academic Analytics & Executive Reporting',
        detail:
          'Cohort performance dashboards, automated transcript generation, and data-driven academic summaries.',
      },
      {
        title: 'Fee Tracking & Multi-Role Access',
        detail:
          'Dedicated views for administrators, faculty, students, and parents backed by strict role permissions.',
      },
    ],
    techHighlights: [
      'React 19 & TypeScript',
      'Firebase Auth & Firestore',
      'Zustand State Management',
      'Recharts Analytics',
      'QR Verification',
    ],
    metrics: ['Dual K-12 & College Engine', 'Unified SIS + Finance', 'Cloud + Android Build'],
    liveUrl: 'https://dosagel-edu.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/school.html',
  },
  {
    id: 'el-dosage-hymnal',
    name: 'El-Dosage Hymnal',
    tagline: 'Bilingual (Twi & English) Offline Digital Hymnal & Musical Companion',
    category: 'Ministry & Community',
    platforms: ['Android', 'Web PWA'],
    status: 'Production',
    monogram: 'EH',
    monogramTone: 'bg-[#0E2447] text-[#E6BA5A]',
    iconUrl: '/assets/products/eldosage-hymnal-icon.png',
    summary:
      'A fast, offline-first bilingual hymnal delivering instant number, title, and lyric search across Twi and English collections with musical notation metadata and clean sanctuary readability.',
    problemSolved:
      'Song leaders and congregants need reliable offline access to parallel Twi and English hymn lyrics without ad clutter or network lag during worship services.',
    keyFeatures: [
      {
        title: 'Synchronized Twi & English Hymnals',
        detail:
          'Curated bilingual lyrics catalog allowing effortless lookup and side-by-side worship reference.',
      },
      {
        title: 'Millisecond Offline Full-Text Search',
        detail:
          'Jump directly by hymn number or search any remembered phrase offline.',
      },
      {
        title: 'Shape-Note & Choir Rehearsal Metadata',
        detail:
          'Supports musical pitch and notation references for song leadership training.',
      },
      {
        title: 'Distraction-Free Sanctuary Typography',
        detail:
          'High-contrast light and night reading modes with adjustable font sizing and zero third-party tracking.',
      },
    ],
    techHighlights: [
      'React & TypeScript',
      'Offline Local Storage',
      'Firebase Hosting',
      'Capacitor Android APK',
    ],
    metrics: ['100% Offline Lyrics Index', 'Bilingual Twi & English', 'Zero Ad SDKs'],
    liveUrl: 'https://the-church-songs.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/hymnal.html',
  },
  {
    id: 'kci-publishing-manim',
    name: 'KCI Book Series & Manim Studio',
    tagline: 'Publication-Grade LaTeX Textbooks, Multi-Variant Exam Banks & STEM Video Engine',
    category: 'STEM Publishing & Media',
    platforms: ['Print & PDF', '1080p Video', 'XeLaTeX / Python'],
    status: 'Production',
    monogram: 'KC',
    monogramTone: 'bg-[#264032] text-[#E8C17A]',
    screenshots: [
      {
        src: '/assets/products/kci-book-cover.webp',
        caption: 'Programmatically Typeset Print-Ready Workbook Cover from the KCI Series',
      },
    ],
    summary:
      'An automated publishing and educational animation studio producing print-ready textbooks (KCI Early Years–Primary Series & Senior High Mathematics), randomized 6-variant exam papers, and 1080p Manim math videos.',
    problemSolved:
      'Conventional desktop publishing struggles with complex mathematical notation, calibrated handwriting staves, randomized exam versions, and synchronized STEM animation.',
    keyFeatures: [
      {
        title: 'Custom XeLaTeX Book Classes & Workbooks',
        detail:
          'Bespoke packages (dosagemath & KCI templates) spanning Literacy, Numeracy, Natural Science, Applied Engineering, Logic & Pre-Coding, and SHS Mathematics.',
      },
      {
        title: 'Multi-Variant Exam & Marking-Scheme Generator',
        detail:
          'Compiles 6 distinct randomized MCQ/structured variants (A4 2-up & A5 booklets) plus matched answer keys from a single source file.',
      },
      {
        title: '16:9 & 9:16 Programmatic Manim Animations',
        detail:
          'Python-driven mathematical explainer videos featuring dual-level engineering blueprint grids, Palatino/Mathpazo formulas, and zero-drift FFmpeg audio sync.',
      },
      {
        title: 'ISBN Print Production & Vector Diagrams',
        detail:
          'High-precision TikZ geometric illustrations, calibrated ruling lines, and 600 DPI press-ready output.',
      },
    ],
    techHighlights: [
      'XeLaTeX & TikZ',
      'Custom .cls / .sty Systems',
      'Python & Manim',
      'FFmpeg Mastering',
      'Node Automated Build Scripts',
    ],
    metrics: ['Multi-Subject Book Series', '6-Variant Exam Automation', '1080p Widescreen & Vertical Video'],
  },
  {
    id: 'provision-pos-hikanotes',
    name: 'Provision POS & Hikanotes Store',
    tagline: 'Offline-First Retail Point-of-Sale Terminal & Multi-Branch Mobile Storefront',
    category: 'Retail & Commerce',
    platforms: ['Web POS', 'Fastify + SQLite', 'Android Storefront'],
    status: 'Production',
    monogram: 'PP',
    monogramTone: 'bg-[#1F3A33] text-[#D49B4B]',
    summary:
      'A complete retail commerce stack pairing an event-sourced offline checkout register (Provision POS) with a customer-facing mobile shopping app (Hikanotes Store).',
    problemSolved:
      'Retail counters cannot afford to halt sales during internet outages, yet owners still need shift accountability, void PIN controls, and synchronized multi-branch stock.',
    keyFeatures: [
      {
        title: 'Event-Sourced Outbox Sync Engine',
        detail:
          'Records sales, cash floats, and stock adjustments locally in IndexedDB and reconciles deterministically with the Fastify/SQLite server.',
      },
      {
        title: 'Shift Accountability & Manager Void PINs',
        detail:
          'Enforces register shift open/close balances, formatted receipt printing, and PIN-authorized sale void auditing.',
      },
      {
        title: 'Hikanotes Mobile Commerce App',
        detail:
          'Native Expo storefront with branch selector, product comparison, wishlists, promotions, and offline order queuing.',
      },
      {
        title: 'Daily Reports & Instant Catalog Backups',
        detail:
          'Live daily revenue summaries, inventory delta adjustments, and portable JSON catalog backup/restore.',
      },
    ],
    techHighlights: [
      'React 19 + Fastify 5',
      'Dexie IndexedDB + SQLite',
      'Outbox Event Sync',
      'Expo React Native',
    ],
    metrics: ['Zero-Downtime Register', 'PIN-Audited Voids', 'POS + Mobile Storefront'],
  },
  {
    id: 'letterland-trace',
    name: 'LetterLand Trace',
    tagline: 'Multisensory Early-Childhood Handwriting, Phonics & Local Numeracy App',
    category: 'EdTech & Schools',
    platforms: ['Android', 'iOS', 'Tablet'],
    status: 'Production',
    monogram: 'LL',
    monogramTone: 'bg-[#4A3219] text-[#F7C97E]',
    summary:
      'An interactive early-years learning app teaching stroke-by-stroke letter formation, phonics, and real-world numeracy (including authentic Ghana Cedi currency recognition) with voice encouragement.',
    problemSolved:
      'Generic overseas kids’ apps rarely reflect local currency or structured classroom stroke order, and often bombard children with ads.',
    keyFeatures: [
      {
        title: 'High-FPS Guided Stroke Canvas',
        detail:
          'Teaches proper directional stroke sequences with progressive star mastery and tactile visual cues.',
      },
      {
        title: 'Culturally Grounded Numeracy Worlds',
        detail:
          'Includes Alphabet Forest, Thinking Island, and Number City featuring real Ghana Cedi coin and banknote counting activities.',
      },
      {
        title: 'Synchronized Voice & Audio Feedback',
        detail:
          'Custom-generated spoken guidance and non-overlapping sound effects tailored for young learners.',
      },
      {
        title: 'Parent & Teacher Command Centre',
        detail:
          'Create custom tracing assignments and review per-child competency progress.',
      },
    ],
    techHighlights: [
      'React Native / Expo SDK 54',
      'New Architecture Enabled',
      'Optimized Gesture Canvas',
      'Voice Audio Registry',
    ],
    metrics: ['Preschool & KG Curriculum', 'Ad-Free Child Safety', 'Local Currency Numeracy'],
  },
  {
    id: 'integrity-doscan',
    name: 'Integrity DoScan & AI Pipelines',
    tagline: 'Native Android Document Analysis, Linguistic Metrics & Vision OCR Tooling',
    category: 'AI & Automation',
    platforms: ['Native Android', 'Kotlin', 'Cloud AI APIs'],
    status: 'Native Android',
    monogram: 'DS',
    monogramTone: 'bg-[#1D2D27] text-[#9ED5B8]',
    summary:
      'Specialized document intelligence and OCR utilities built in Kotlin and TypeScript—combining statistical linguistic metrics (burstiness, lexical perplexity) with structured AI evaluation and rewriting workflows.',
    problemSolved:
      'Educators and editors need transparent sentence-level document diagnostics and structured digitization pipelines rather than opaque black-box scores.',
    keyFeatures: [
      {
        title: 'Sentence-Level Linguistic & Similarity Engine',
        detail:
          'Computes sentence-length burstiness, lexical perplexity, history similarity, and sentence-by-sentence probability breakdowns.',
      },
      {
        title: 'Document Extraction & Guided Revision',
        detail:
          'Extracts text cleanly for review, comparison against local history, and structured editorial refinement.',
      },
      {
        title: 'Production Vision-to-Schema Workflows',
        detail:
          'Powers camera-based tabular extraction and sanitized JSON/LaTeX outputs across Dosagel Systems platforms.',
      },
    ],
    techHighlights: [
      'Kotlin & Jetpack Compose',
      'Statistical Text Metrics',
      'Multimodal Gemini APIs',
      'Local Scan History',
    ],
    metrics: ['Sentence-Level Granularity', 'On-Device Metrics + Cloud AI', 'Native Kotlin Speed'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    code: '01',
    title: 'Custom Mobile & Cloud Systems Engineering',
    subtitle: 'Offline-First Android, iOS & Multi-Tenant Web Platforms',
    description:
      'We architect and ship dependable production software—from native Kotlin/Jetpack Compose Android apps and Expo mobile tools to multi-tenant React 19 + Firebase/Fastify cloud suites.',
    deliverables: [
      'Native Android (Kotlin / Compose) & Cross-Platform Mobile Applications',
      'Multi-Tenant Web Platforms with Role-Based Access Control',
      'Offline-First SQLite & IndexedDB Event-Sync Architectures',
      'Release Signing, Play Store Packaging & Cloud Hosting Deployment',
    ],
    idealFor: 'Organizations and founders needing resilient software built for real network conditions.',
  },
  {
    id: 'institutional-deployment',
    code: '02',
    title: 'Institutional Digital Transformation',
    subtitle: 'Turnkey Rollout for Schools, Ministries & Retail Operations',
    description:
      'Adopt our proven platforms—DosagelEdu, ClassDesk GH, El-Dosage Church Suite, or Provision POS—configured around your institution’s workflows, branding, historical records, and staff roles.',
    deliverables: [
      'Dedicated Tenant Provisioning, Custom Domain & Brand Configuration',
      'Migration of Existing Spreadsheets, Registers & Product Catalogs',
      'QR ID Card Systems, Assessment Structures & Financial Chart Setup',
      'Hands-On Staff Onboarding & Long-Term Technical Support',
    ],
    idealFor: 'K-12 schools, colleges, church networks, and multi-branch retailers.',
  },
  {
    id: 'ui-ux-brand-systems',
    code: '03',
    title: 'Product UI/UX Audit & Design Engineering',
    subtitle: 'Interface Refactoring, Ergonomics & Visual System Coherence',
    description:
      'We transform cluttered or generic AI-generated prototypes into sharp, credible, brand-aligned software—optimizing mobile keyboard ergonomics, high-density data tables, and visual hierarchy.',
    deliverables: [
      'UI/UX Critique & Elimination of Generic Template Patterns',
      'Brand-Anchored Design Tokens, Typography & Component Systems',
      'Mobile Data-Entry Ergonomics & Offline State Feedback Design',
      'High-Craft Brand Assets, App Icons & Store Listing Visuals',
    ],
    idealFor: 'Teams whose working product needs executive polish and effortless usability.',
  },
  {
    id: 'applied-ai-automation',
    code: '04',
    title: 'Applied AI, Vision OCR & Workflow Automation',
    subtitle: 'Domain-Accurate Multimodal Integration',
    description:
      'Embed practical AI that solves measurable operational bottlenecks: camera scoresheet and form digitization, schema-safe STEM tutoring engines, voice guidance, and document analysis.',
    deliverables: [
      'Camera-to-Database OCR Pipelines for Physical Forms & Scoresheets',
      'Schema-Validated AI Generators with KaTeX & Markdown Rendering',
      'Custom Domain Assistants with Guardrails & Cost Controls',
      'Paystack Subscription & Automated Billing Workflows',
    ],
    idealFor: 'EdTech teams, administrative secretariats, and data-heavy operations.',
  },
  {
    id: 'stem-publishing-video',
    code: '05',
    title: 'STEM Publishing, LaTeX Engineering & Manim Video',
    subtitle: 'Print-Ready Books, Randomized Exam Banks & 1080p Math Animations',
    description:
      'Turn syllabi and manuscripts into publication-grade textbooks, automated multi-variant exam papers with marking schemes, and programmatic mathematical explainer videos.',
    deliverables: [
      'Custom XeLaTeX Book & Workbook Typesetting (ISBN Press-Ready PDF)',
      'Automated Multi-Variant Exam & Answer-Key Generation Systems',
      '16:9 Classroom & 9:16 Vertical Manim STEM Animations',
      'Calibrated TikZ Diagrams, Scientific Illustrations & Cover Art',
    ],
    idealFor: 'Publishers, schools, examination bodies, and STEM content studios.',
  },
];

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'agentic-coding',
    code: 'TRACK 01',
    title: 'Agentic Coding & AI-Assisted Software Engineering',
    subtitle: 'Plan-First Architecture, Context Engineering & Production Shipping',
    audience: 'Software Developers, Technical Founders, CS Students & Engineering Teams',
    format: 'Hands-On Intensive Cohort / Team Workshop',
    overview:
      'Go far beyond basic chat copy-pasting. Learn how Dosagel Systems architects, builds, verifies, and ships full-stack cloud and native Android applications using disciplined agentic coding workflows without sacrificing code quality or architectural control.',
    modules: [
      {
        title: 'Spec-First & Plan-Driven Agentic Execution',
        summary:
          'Decomposing complex features into verifiable plans, managing context windows, and keeping human architectural authority.',
      },
      {
        title: 'Workspace Rules, Skills & Tool Orchestration',
        summary:
          'Encoding project invariants (build pipelines, UI ergonomics, package stores, security rules) so coding agents follow team standards consistently.',
      },
      {
        title: 'Multi-File Refactoring & Verification Loops',
        summary:
          'Combining strict TypeScript/Kotlin compilers, automated linters, and runtime testing to catch regressions before deployment.',
      },
      {
        title: 'Shipping Real Web & Mobile Products',
        summary:
          'End-to-end capstone workflow covering database rules, offline sync, native Android release builds, and cloud deployment.',
      },
    ],
    outcomes: [
      'Ship production features 3–5× faster while maintaining clean, maintainable architecture',
      'Establish reusable project rules and verification guardrails for your codebase',
      'Debug complex native mobile and full-stack issues systematically with AI agents',
    ],
  },
  {
    id: 'ui-ux-craft',
    code: 'TRACK 02',
    title: 'UI/UX Considerations & Anti-Generic Interface Craft',
    subtitle: 'Designing Credible, Ergonomic & Brand-Coherent Digital Products',
    audience: 'Frontend Engineers, Product Designers, Indie Builders & AI App Creators',
    format: 'Practical Design-Engineering Critique & Build Lab',
    overview:
      'AI tools make it easy to generate interfaces—and equally easy to ship apps that look amateur, neon-cluttered, and untrustworthy. This training teaches practical UI/UX engineering grounded in real user workflows, brand restraint, and mobile ergonomics.',
    modules: [
      {
        title: 'Diagnosing & Fixing "AI-Template" Syndrome',
        summary:
          'Replacing gratuitous gradients, glowing orbs, and boilerplate card grids with intentional typography, proportion, and brand-anchored color systems.',
      },
      {
        title: 'Information Architecture & Multi-Page Flow',
        summary:
          'Structuring navigation, progressive disclosure, and focused page views versus overwhelming endless scroll layouts.',
      },
      {
        title: 'Mobile & Data-Entry Ergonomics',
        summary:
          'Handling on-screen keyboard resizing, compact sticky headers for data tables, thumb-zone touch targets, and clear offline/sync indicators.',
      },
      {
        title: 'Accessible Contrast, Light/Dark Parity & Micro-Details',
        summary:
          'Crafting crisp borders, readable mathematical/markdown rendering, and theme parity that respects brand assets.',
      },
    ],
    outcomes: [
      'Audit and redesign existing web or mobile UIs to executive production quality',
      'Translate any client logo and domain into a restrained, high-trust design system',
      'Eliminate frustrating mobile keyboard, form, and navigation usability bugs',
    ],
  },
  {
    id: 'image-prompting-quality',
    code: 'TRACK 03',
    title: 'Image Generation Prompting & Visual Quality Assurance',
    subtitle: 'Art Direction, Consistency & Production Finishing for Apps, Books & Media',
    audience: 'Designers, Content Creators, Publishers, Marketers & Product Teams',
    format: 'Studio Workshop with Live Critique & Post-Processing',
    overview:
      'Raw generated images rarely meet publication or app-store standards out of the box. Learn structured visual prompting, style consistency across multi-volume projects, rigorous defect auditing, and asset finishing pipelines.',
    modules: [
      {
        title: 'Structured Visual Prompt Architecture',
        summary:
          'Controlling subject framing, medium, surface palette, lighting direction, aspect ratio, and negative constraints with precision.',
      },
      {
        title: 'Brand & Character Consistency Across Series',
        summary:
          'Maintaining cohesive illustration styles, cultural authenticity, and color harmony across textbook chapters, app worlds, and icon suites.',
      },
      {
        title: 'Visual Quality Control & Artifact Remediation',
        summary:
          'Spotting anatomical/perspective flaws, muddy contrast, and warped lettering—and iterating or compositing to clean publication standards.',
      },
      {
        title: 'Production Finishing & Asset Optimization',
        summary:
          'Clean background/alpha extraction, vector typography pairing (TikZ/SVG/LaTeX), DPI calibration for print, and WebP compression for web/mobile.',
      },
    ],
    outcomes: [
      'Produce cohesive, brand-ready app icons, book illustrations, and marketing visuals',
      'Replace guesswork prompting with repeatable art-direction templates',
      'Master post-processing workflows for transparent logos, print covers, and fast web assets',
    ],
  },
  {
    id: 'applied-ai-educators-teams',
    code: 'TRACK 04',
    title: 'Applied AI Workflows for Educators, Teams & STEM Creators',
    subtitle: 'Operational Productivity, LaTeX Automation & Programmatic STEM Media',
    audience: 'School Leaders, University Faculty, Church Administrators & STEM Authors',
    format: 'On-Site Institutional Training or Virtual Bootcamp',
    overview:
      'Equip your faculty or administrative staff with reliable, privacy-conscious AI workflows—from automated assessment creation and scoresheet digitization to LaTeX publishing and Manim educational video production.',
    modules: [
      {
        title: 'AI-Assisted Assessment, Rubrics & Differentiated Instruction',
        summary:
          'Drafting syllabus-aligned lesson modules, multi-level questions, and actionable student intervention plans.',
      },
      {
        title: 'Administrative & Secretariat Automation',
        summary:
          'Streamlining meeting minutes, institutional reports, correspondence, and structured data extraction while protecting sensitive records.',
      },
      {
        title: 'Automated LaTeX Typesetting & Exam Variants',
        summary:
          'Generating publication-quality STEM worksheets, books, and randomized exam papers with matched marking schemes.',
      },
      {
        title: 'Programmatic STEM Explainer Videos (Manim)',
        summary:
          'Designing clear 16:9 classroom and 9:16 short-form mathematical animations synchronized with voice narration.',
      },
    ],
    outcomes: [
      'Cut weekly grading, reporting, and worksheet preparation hours significantly',
      'Adopt clear organizational guidelines for accurate and ethical AI use',
      'Build in-house capacity for digital textbooks and visual STEM media',
    ],
  },
];
