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
    id: 'dosagel-published-books',
    name: 'Published Books & Study Series',
    tagline: 'Print & Digital Editions — Additional Mathematics (Vol. 1 & 2), Communication & KCI Series',
    category: 'STEM Publishing & Media',
    platforms: ['Print Books', 'Digital PDF', 'Bulk School Orders'],
    status: 'For Sale / Licensing',
    monogram: 'BK',
    monogramTone: 'bg-[#264032] text-[#E8C17A]',
    ctaLabel: 'Order / Request Pricing',
    screenshots: [
      {
        src: '/assets/products/book-math-vol1-cover.webp',
        caption: 'Additional Mathematics • Volume 1 (SHS Year 1 & Year 2 Learner Book)',
      },
      {
        src: '/assets/products/book-math-latex-unit-opener.webp',
        caption: 'LaTeX-Typeset Unit Opener — Sets and Real-Life Classification (Volume 1)',
      },
      {
        src: '/assets/products/book-math-latex-examples.webp',
        caption: 'LaTeX-Typeset Worked Examples & Practice Spread — Binary Operations (Volume 1)',
      },
      {
        src: '/assets/products/book-communication-cover.webp',
        caption: 'Effective Communication Skills — A Biblical Guide for the Home, the Church and Everyday Life',
      },
      {
        src: '/assets/products/kci-book-cover.webp',
        caption: 'The KCI Series — Early Years & Primary Exercise Books',
      },
    ],
    summary:
      'Original textbooks, workbooks, and practical guides available for individual purchase and institutional bulk orders—produced using High-Quality Automated Book Typesetting & Publishing for crisp typography, accurate equations, and press-ready consistency.',
    problemSolved:
      'Students, schools, and readers need accurate, visually structured books without misaligned formulas, low-resolution diagrams, or inconsistent editions. Automated typesetting lets us publish and maintain comprehensive print and digital titles at professional standards.',
    keyFeatures: [
      {
        title: 'Additional Mathematics — Volumes 1 & 2',
        detail:
          'Comprehensive Senior High School learner texts covering Algebra, Geometry, Trigonometry, Calculus, and Statistics, paired with worked answer supplements.',
      },
      {
        title: 'Effective Communication Skills',
        detail:
          'Practical, accessible guide titled "A Biblical Guide for the Home, the Church and Everyday Life," formatted for both e-book reading and print distribution.',
      },
      {
        title: 'The KCI Early-Years & Primary Series',
        detail:
          'Structured workbooks and student guides across Literacy, Numeracy, Natural Science, Applied Engineering, and Logic & Pre-Coding.',
      },
      {
        title: 'Available for Print, Digital & Institutional Orders',
        detail:
          'Order individual copies, school class sets, or licensed digital editions—and contact us for automated assessment/marking-scheme companions where needed.',
      },
    ],
    techHighlights: [
      'Automated Book Typesetting',
      'XeLaTeX & TikZ Precision',
      'Print-Ready PDF / eBook',
      'School Bulk Licensing',
    ],
    metrics: ['Volumes 1 & 2 Available', 'Print & Digital Editions', 'Bulk School Discounts'],
  },
  {
    id: 'stem-animation-library',
    name: 'Mathematics & STEM Animation Library',
    tagline: '1080p Classroom & Short-Form Vertical Explainer Videos for Sale & Licensing',
    category: 'STEM Publishing & Media',
    platforms: ['16:9 Widescreen', '9:16 Vertical', 'School Licensing'],
    status: 'For Sale / Licensing',
    monogram: 'MV',
    monogramTone: 'bg-[#1D3557] text-[#F4D35E]',
    ctaLabel: 'License / Request Samples',
    summary:
      'A growing library of high-clarity mathematics and science animation videos produced programmatically with Python & Manim—available for purchase and licensing by students, tutors, schools, and educational channels.',
    problemSolved:
      'Abstract calculus, geometry, and physics concepts are difficult to grasp from static chalkboard sketches. Programmatic animation turns multi-step proofs and graphs into fluid, visually accurate lessons synced with clear narration.',
    keyFeatures: [
      {
        title: '16:9 Classroom & YouTube Lesson Packs',
        detail:
          'Full HD (1920×1080) split-screen animations with clean graphs on one side and synchronized formula derivations on the other.',
      },
      {
        title: '9:16 Vertical Concept Explainers',
        detail:
          'Mobile-first visual hooks and concise step-by-step math explainers tailored for student revision on phones, Reels, Shorts, and WhatsApp.',
      },
      {
        title: 'Zero-Drift Typography & Blueprint Grids',
        detail:
          'Engineered with dual-level engineering grids, crisp Palatino/Mathpazo formulas, and tight audio-visual timeline synchronization.',
      },
      {
        title: 'Licensing & Custom Topic Commissions',
        detail:
          'License ready-made topic packs for your school or learning platform, or commission custom animated lessons for specific syllabi.',
      },
    ],
    techHighlights: [
      'Python & Manim Engine',
      '1080p Widescreen & Vertical',
      'FFmpeg Audio-Video Sync',
      'School & Creator Licensing',
    ],
    metrics: ['16:9 & 9:16 Formats', 'Ready-to-License Packs', 'Custom Topic Commissions'],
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
    title: 'High-Quality Automated Book Typesetting & Publishing',
    subtitle: 'Automated Book Production, Custom Templates & STEM Animation',
    description:
      'We help authors, publishers, churches, and institutions transform manuscripts and syllabi into press-ready books, journals, workbooks, and synchronized STEM animation videos—using automated typesetting pipelines instead of fragile manual layout tools.',
    deliverables: [
      'High-Quality Automated Book Typesetting (Print PDF, eBook & Custom Classes)',
      'Cover Design, Vector Diagrams (TikZ/SVG) & Complete ISBN Print Preparation',
      'Automated Assessment & Multi-Variant Exam / Marking-Scheme Systems',
      'Custom 16:9 Classroom & 9:16 Vertical Mathematics / STEM Animations',
    ],
    idealFor: 'Authors, publishers, universities, schools, ministries, and educational creators.',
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
    id: 'automated-book-typesetting',
    code: 'TRACK 04',
    title: 'High-Quality Automated Book Typesetting & Publishing',
    subtitle: 'Writing, Structuring & Publishing Full Books Using Automated Workflows',
    audience: 'Authors, Publishers, Lecturers, Teachers, Churches & Technical Writers',
    format: 'Hands-On Publishing Workshop / Guided Mentorship',
    overview:
      'Stop fighting broken page breaks and messy word-processor formatting. Learn how to write, design, illustrate, and publish professional textbooks, non-fiction books, academic manuscripts, and workbooks through repeatable, automated typesetting pipelines.',
    modules: [
      {
        title: 'Structured Manuscript Authoring & Typography',
        summary:
          'Separating content from layout using clean LaTeX/XeLaTeX document architectures for consistent chapters, margins, fonts, and indexes.',
      },
      {
        title: 'Equations, Diagrams, Tables & Custom Covers',
        summary:
          'Rendering publication-grade math notation, crisp vector TikZ illustrations, styled callout boxes, and press-ready front/back covers.',
      },
      {
        title: 'Automated Multi-Edition & Assessment Outputs',
        summary:
          'Compiling print books, digital eBooks, learner editions, answer supplements, and multi-variant tests cleanly from a single source.',
      },
      {
        title: 'Print Readiness, Preflighting & Publishing QA',
        summary:
          'Checking bleeds, DPI, pagination, table of contents, ISBN metadata, and final PDF/print shop verification.',
      },
    ],
    outcomes: [
      'Produce a professionally typeset book, workbook, or manual ready for print and digital sale',
      'Eliminate manual re-formatting when editing chapters, formulas, or new editions',
      'Build reusable institutional templates for exams, lecture notes, and handbooks',
    ],
  },
  {
    id: 'stem-animation-manim',
    code: 'TRACK 05',
    title: 'Programmatic Mathematics & STEM Animation Making',
    subtitle: 'Creating 1080p Educational Videos With Python, Manim & Audio Sync',
    audience: 'Mathematics & Science Teachers, Content Creators, EdTech Teams & Students',
    format: 'Project-Based Video Production Bootcamp',
    overview:
      'Master the art of explaining abstract mathematical and scientific ideas visually. Learn to script, style, render, and synchronize broadcast-quality 16:9 classroom lessons and 9:16 short-form explainers using Python and Manim.',
    modules: [
      {
        title: 'Visual Storyboarding & Pedagogical Clarity',
        summary:
          'Breaking complex proofs and concepts into visual beats, progressive reveals, and safe-zone layouts for widescreen and vertical screens.',
      },
      {
        title: 'Scripting Crisp Math & Engineering Visuals',
        summary:
          'Building animated graphs, geometric transformations, dual-level blueprint grids, and clean LaTeX/Mathpazo equations in Manim.',
      },
      {
        title: 'Voice Narration & Zero-Drift Timeline Sync',
        summary:
          'Matching animation timings cleanly to voice-over scripts and assembling crisp final videos via FFmpeg.',
      },
      {
        title: 'Packaging & Distributing Video Libraries',
        summary:
          'Exporting consistent branding, subtitle transitions, and high-bitrate deliverables ready for courses, YouTube, or licensing.',
      },
    ],
    outcomes: [
      'Create publishable 1080p math and science explainer videos from scratch',
      'Build repeatable visual themes for your school, channel, or course platform',
      'Update animated lessons quickly whenever a curriculum changes',
    ],
  },
  {
    id: 'applied-ai-educators-teams',
    code: 'TRACK 06',
    title: 'Applied AI Workflows for Educators & Institutions',
    subtitle: 'Operational Productivity, Assessment Support & Responsible Adoption',
    audience: 'School Leaders, University Faculty, Church Administrators & Operations Teams',
    format: 'On-Site Institutional Training or Virtual Bootcamp',
    overview:
      'Equip your faculty or administrative staff with reliable, privacy-conscious AI workflows—from differentiated lesson preparation and scoresheet digitization to faster meeting minutes and reporting.',
    modules: [
      {
        title: 'AI-Assisted Lesson Plans, Rubrics & Differentiated Work',
        summary:
          'Drafting syllabus-aligned lesson modules, practice banks, and actionable student intervention plans.',
      },
      {
        title: 'Administrative & Secretariat Automation',
        summary:
          'Streamlining meeting minutes, institutional reports, correspondence, and structured data extraction while protecting sensitive records.',
      },
      {
        title: 'Responsible AI Governance & Verification',
        summary:
          'Fact-checking AI outputs, designing clear institutional policies, and maintaining academic integrity.',
      },
      {
        title: 'Integrating Digital Tools Into Daily Workflows',
        summary:
          'Combining OCR capture, cloud storage, and repeatable prompt templates across departments.',
      },
    ],
    outcomes: [
      'Cut weekly grading, reporting, and preparation hours significantly',
      'Adopt clear organizational guidelines for accurate and ethical AI use',
      'Empower staff to deploy practical AI across daily institutional work',
    ],
  },
];
