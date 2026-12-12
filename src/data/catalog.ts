import type { ProductCategory, ProductItem, ServiceItem, TrainingTrack } from '../types';

export const COMPANY_INFO = {
  brandName: 'Dosagel Systems',
  legalOwner: 'George Osafo (Dosagel)',
  tagline: 'Intelligent Software, Applied AI & Institutional Ecosystems',
  email: 'dosagel.sys@gmail.com',
  phone: '+233204749113',
  phoneDisplay: '+233 20 474 9113',
  whatsappNumber: '233204749113',
  githubUrl: 'https://github.com/georgeosafo-me',
  privacyHubUrl: 'https://georgeosafo-me.github.io/privacy-policy/',
  location: 'Nsawam & Accra, Ghana — Serving Global Teams',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'EdTech & Schools',
  'Ministry & Community',
  'Productivity & Mobile',
  'Retail & Commerce',
  'STEM Publishing & Media',
  'AI Innovations',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dosagel-edu',
    name: 'DosagelEdu',
    tagline: 'AI-Powered Dual-Mode Institutional Management System (K-12 & Higher Ed)',
    category: 'EdTech & Schools',
    platforms: ['Web Cloud', 'Android', 'Admin Portal'],
    status: 'Production',
    accentColor: '#3B82F6',
    gradientClass: 'from-blue-500/20 via-indigo-500/10 to-cyan-500/20',
    badgeText: 'DE',
    iconUrl: '/assets/products/dosageledu-icon.png',
    summary:
      'A unified school operating system replacing fragmented SIS, LMS, finance, and communication tools across both K-12 and Higher Education institutions from a single adaptive codebase.',
    problemSolved:
      'Schools often juggle disconnected spreadsheets, billing tools, and parent portals. DosagelEdu unifies admissions, academics, finance, and gamified student portals while adapting UI terminology dynamically between K-12 and College/University workflows.',
    keyFeatures: [
      {
        title: 'Dual-Product Adaptive Architecture',
        detail:
          'Dynamically tailors grade levels, academic workflows, and terminology for Creche–SHS or Higher Education institutions.',
      },
      {
        title: 'Unified SIS, LMS & Admissions',
        detail:
          'Manage student enrollment, programme placement, prospectus generation, class rosters, and digital transcripts end to end.',
      },
      {
        title: 'AI-Assisted Analytics & Insights',
        detail:
          'Powered by Next-Gen Multimodal AI to synthesize class performance, draft academic feedback, and surface intervention priorities.',
      },
      {
        title: 'Gamified Student Experience & Finance',
        detail:
          'Combines fee tracking, interactive Recharts reporting, and motivational student progression mechanics.',
      },
    ],
    techHighlights: [
      'React 19 & TypeScript',
      'Firebase Cloud & Storage',
      'Zustand State Engine',
      'Google Gemini AI',
      'KaTeX Math Support',
      'Capacitor Mobile',
    ],
    metrics: ['K-12 & Higher Ed Modes', 'Real-Time Cloud Sync', 'Role-Based Portals'],
    liveUrl: 'https://dosagel-edu.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/school.html',
  },
  {
    id: 'stemfinite-hub',
    name: 'STEMfinite Learning Hub',
    tagline: 'Gamified High-School STEM Platform, HoloBoard & AI Tutoring Engine',
    category: 'EdTech & Schools',
    platforms: ['Web Cloud', 'Android', 'Live Classroom'],
    status: 'Live Platform',
    accentColor: '#10B981',
    gradientClass: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    badgeText: 'SF',
    iconUrl: '/assets/products/stemfinite-icon.png',
    summary:
      'A futuristic "Mission Control" STEM learning ecosystem featuring Kofi AI Tutor, interactive HoloBoard live classrooms, curriculum packs, and Paystack-powered role subscriptions.',
    problemSolved:
      'High-school students struggle with abstract mathematics and science concepts outside class hours, while tutors lack interactive live digital tools tailored to local syllabi.',
    keyFeatures: [
      {
        title: 'Kofi AI Tutor & Voice Synthesis',
        detail:
          'Generates rich step-by-step LaTeX-formatted explanations, spin-wheel drills, error-correction exercises, and spoken TTS guidance.',
      },
      {
        title: 'HoloBoard Interactive Live Classroom',
        detail:
          'Real-time instructor whiteboard with Agora live classroom audio/video and persistent Class Codes for student cohorts.',
      },
      {
        title: 'Scalable Multi-Subject Curriculum Engine',
        detail:
          'Hosts structured learning packs across Additional Mathematics, Core Mathematics, Physics, Chemistry, and General Science.',
      },
      {
        title: 'Paystack Role-Based Billing',
        detail:
          'Automated onboarding and subscription tiers for students and instructors with Super Admin fee and feature controls.',
      },
    ],
    techHighlights: [
      'React 19 & Vite',
      'Multimodal Gemini AI + TTS',
      'Three.js 3D & KaTeX',
      'Agora Live RTC',
      'Paystack Billing',
      'IndexedDB Offline Cache',
    ],
    metrics: ['5+ STEM Subject Tracks', 'Live HoloBoard Sync', 'AI + Audio Explanations'],
    liveUrl: 'https://stemfinite-hub.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/school.html',
  },
  {
    id: 'classdesk-gh',
    name: 'ClassDesk GH (GES STP)',
    tagline: 'Offline-First Teacher Assessment, Dual-OCR Scanner & Analytics Companion',
    category: 'EdTech & Schools',
    platforms: ['Android', 'iOS', 'Expo Mobile'],
    status: 'Production',
    accentColor: '#0EA5E9',
    gradientClass: 'from-sky-500/20 via-blue-500/10 to-indigo-500/20',
    badgeText: 'CD',
    iconUrl: '/assets/products/classdesk-icon.png',
    summary:
      'Built for educators to manage multi-class student cohorts, compute A1–F9 grades, scan handwritten scoresheets with Dual Camera OCR, and sync securely offline-first.',
    problemSolved:
      'Teachers spend hours manually transcribing paper scoresheets, computing scaled totals, and tracking GES academic weeks without reliable internet in classrooms.',
    keyFeatures: [
      {
        title: 'Dual Camera OCR Scanning',
        detail:
          'Capture physical scoresheets to auto-fill assessment columns, or photograph a physical roster to bulk-import student names and index numbers.',
      },
      {
        title: 'Offline SQLite + Cloud Backup',
        detail:
          'Works 100% offline in the classroom using local SQLite storage with optional Firebase cloud sync and JSON backup/restore.',
      },
      {
        title: 'Group Heatmaps & Grade Analytics',
        detail:
          'Interactive grade distribution charts, trajectory graphs, and collaborative group heatmaps to spot learning gaps immediately.',
      },
      {
        title: 'AI Class Insights & PDF Transcripts',
        detail:
          'Surfaces at-risk students with actionable teaching strategies and exports official printable PDF transcripts and CSV sheets.',
      },
    ],
    techHighlights: [
      'React Native / Expo',
      'Local SQLite Engine',
      'Dual Camera OCR',
      'Multimodal AI Insights',
      'Firebase Sync',
      'Paystack Support',
    ],
    metrics: ['100% Offline Classroom Mode', 'Dual OCR Auto-Fill', 'PDF & CSV Reports'],
  },
  {
    id: 'el-dosage-church',
    name: 'El-Dosage Church Cloud',
    tagline: 'Multi-Tenant Ministry OS for Administration, Pastoral Care & Live Media',
    category: 'Ministry & Community',
    platforms: ['Web Cloud', 'Android', 'Media Booth'],
    status: 'Enterprise Ready',
    accentColor: '#8B5CF6',
    gradientClass: 'from-violet-500/20 via-purple-500/10 to-indigo-500/20',
    badgeText: 'ED',
    iconUrl: '/assets/products/eldosage-church-icon.png',
    summary:
      'An Aero-Glass, multi-tenant Ministry Operating System uniting wholistic member registries, Dual-Layer Family Engines, QR attendance rescue, non-profit accounting, and live sanctuary presentation.',
    problemSolved:
      'Churches rely on separate spreadsheets, accounting software, and presentation tools that miss pastoral relationships and inter-congregational workflows.',
    keyFeatures: [
      {
        title: 'Dual-Layer Family & Membership Engine',
        detail:
          'Models nuclear and extended household links, spiritual milestones, welfare needs, and geolocation zones for targeted pastoral care.',
      },
      {
        title: 'QR Attendance & Absentee Rescue',
        detail:
          'High-speed QR member ID check-in with streak tracking and automated follow-up team assignments for absentees.',
      },
      {
        title: 'Secretariat, Post Office & Treasury',
        detail:
          'Digital Baptism/Marriage registers, inter-church transfer letters, AI meeting minutes, and double-entry non-profit accounting.',
      },
      {
        title: 'Built-In Broadcast Presentation Booth',
        detail:
          'Live projection console supporting .pptx slides, broadcast lower-thirds, Bible scholarship tools, and Shape-Note singing lessons.',
      },
    ],
    techHighlights: [
      'React 19 & Aero Glass UI',
      'Multi-Tenant Firestore',
      'Offline-First Caching',
      'QR ID Card System',
      'AI Meeting Minutes',
      'Live Media Console',
    ],
    metrics: ['Multi-Tenant Isolation', 'v4.3+ Production Suite', 'Built-In Media Booth'],
    liveUrl: 'https://el-dosage-cocmgmt.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/church.html',
  },
  {
    id: 'el-dosage-hymnal',
    name: 'El-Dosage Hymnal',
    tagline: 'Bilingual (Twi & English) Offline Digital Hymnal & Worship Companion',
    category: 'Ministry & Community',
    platforms: ['Android', 'Web PWA'],
    status: 'Production',
    accentColor: '#EC4899',
    gradientClass: 'from-pink-500/20 via-rose-500/10 to-amber-500/20',
    badgeText: 'EH',
    iconUrl: '/assets/products/eldosage-church-icon.png',
    summary:
      'A fast, distraction-free digital hymnal providing instant offline access to bilingual Twi and English hymns, structured lyrics search, and worship-ready typography.',
    problemSolved:
      'Worshippers and song leaders often lack synchronized bilingual hymnals with instant full-text lyric lookup and clear screen readability during services.',
    keyFeatures: [
      {
        title: 'Bilingual Twi & English Collections',
        detail:
          'Structured song catalog enabling seamless switching and search across Twi and English hymnbooks.',
      },
      {
        title: 'Instant Offline Search & Indexing',
        detail:
          'Search by hymn number, title, or remembered lyric fragment in milliseconds without an active internet connection.',
      },
      {
        title: 'Shape-Note & Musical Reference',
        detail:
          'Supports tonic/solfa and shape-note notation metadata for congregational singing training and choir rehearsals.',
      },
      {
        title: 'Zero-Tracking Local Privacy',
        detail:
          'Built with local-first preferences and clean presentation without intrusive ads or unnecessary permissions.',
      },
    ],
    techHighlights: [
      'React & TypeScript',
      'Offline-First Data Store',
      'Firebase Hosting',
      'Capacitor Android',
      'Bilingual Search Index',
    ],
    metrics: ['Offline Bilingual Index', 'Zero Ad Tracking', 'Instant Number Lookup'],
    liveUrl: 'https://the-church-songs.web.app',
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/hymnal.html',
  },
  {
    id: 'prokey-keyboard',
    name: 'ProKey Smart Keyboard',
    tagline: 'Native Android System Keyboard with Built-In AI Math Solver & Live Calculator',
    category: 'Productivity & Mobile',
    platforms: ['Native Android IME', 'Jetpack Compose'],
    status: 'Native Android',
    accentColor: '#6366F1',
    gradientClass: 'from-indigo-500/20 via-blue-500/10 to-purple-500/20',
    badgeText: 'PK',
    iconUrl: '/assets/products/prokey-icon.png',
    screenshots: [
      {
        src: '/assets/products/prokey-math.png',
        caption: 'Built-in Scientific AI Math Solver & Live KaTeX Equation Rendering',
      },
      {
        src: '/assets/products/prokey-qwerty.png',
        caption: 'Smart Glide QWERTY Layout with Dynamic Frosted Popups',
      },
    ],
    summary:
      'A high-performance Android Input Method Service (IME) built with Jetpack Compose that puts glide typing, a live expression calculator, D-Pad precision editing, and an AI Math Solver directly inside your keyboard.',
    problemSolved:
      'Students, coders, and professionals constantly switch between messaging apps, calculators, and AI browsers just to compute expressions or format equations.',
    keyFeatures: [
      {
        title: 'Scientific AI Math Solver & KaTeX',
        detail:
          'Dedicated math keyboards for Algebra, Calculus, Statistics, and Chemistry with AI equation solving and crisp KaTeX rendering right above the keys.',
      },
      {
        title: 'Integrated Live Calculator Bar',
        detail:
          'Evaluate expressions in real time as you type, manage memory (MC/MR/M+/M-), and tap INS to insert answers into any app.',
      },
      {
        title: 'Smart Glide & Frosted Popups',
        detail:
          'Coordinate-mapped swipe typing paired with zero-latency long-press popups and predictive bigram dictionaries.',
      },
      {
        title: 'Precision D-Pad & Editing Cockpit',
        detail:
          'Granular cursor navigation with one-tap Select All, Copy, Cut, Paste, Undo, Redo, and clipboard history.',
      },
    ],
    techHighlights: [
      'Kotlin & Jetpack Compose',
      'Android InputMethodService',
      'ViewModel & StateFlow',
      'KaTeX Native Rendering',
      'On-Device Dictionary',
      'Multimodal AI Solver',
    ],
    metrics: ['120Hz Jetpack Compose UI', 'System-Wide IME', 'Local-First Dictionary'],
    privacyUrl: 'https://georgeosafo-me.github.io/privacy-policy/prokey.html',
  },
  {
    id: 'letterland-trace',
    name: 'LetterLand Trace',
    tagline: 'Multisensory Early-Childhood Literacy, Numeracy & Handwriting App',
    category: 'EdTech & Schools',
    platforms: ['Android', 'iOS', 'Tablet'],
    status: 'Production',
    accentColor: '#F59E0B',
    gradientClass: 'from-amber-500/20 via-orange-500/10 to-yellow-500/20',
    badgeText: 'LL',
    iconUrl: '/assets/products/letterland-icon.png',
    summary:
      'A joyful early-childhood learning world combining guided stroke-by-stroke handwriting, phonics audio rewards, cultural storytelling, and interactive numeracy games.',
    problemSolved:
      'Young learners need tactile, culturally relevant guidance to master letter formation, number recognition, and everyday counting without passive screen time.',
    keyFeatures: [
      {
        title: 'Guided Stroke & Tracing Engine',
        detail:
          'High-speed touch canvas with directional guides, progressive star mastery, and visual feedback for letters and numbers.',
      },
      {
        title: 'Multisensory Voice & SFX Rewards',
        detail:
          'Synchronized character voice prompts, celebratory audio effects, and personalized encouragement badges.',
      },
      {
        title: 'Cultural Numeracy & Discovery Worlds',
        detail:
          'Themed zones including Alphabet Forest, Number City (featuring authentic local currency recognition), and Thinking Island.',
      },
      {
        title: 'Parent & Educator Command Centre',
        detail:
          'Assign custom activities, track competency milestones, and manage child-safe learning sessions.',
      },
    ],
    techHighlights: [
      'React Native / Expo SDK 54',
      'High-FPS Gesture Canvas',
      'Synchronized Audio Engine',
      'Custom Curriculum Packs',
      'Tablet Optimized',
    ],
    metrics: ['Preschool & KG Ready', 'Custom Voice Audio', 'Multi-World Curriculum'],
  },
  {
    id: 'provision-pos-hikanotes',
    name: 'Provision POS & Hikanotes Store',
    tagline: 'Offline-First Retail Point-of-Sale & Multi-Branch Mobile Commerce Suite',
    category: 'Retail & Commerce',
    platforms: ['Web POS', 'Fastify Server', 'Android Storefront'],
    status: 'Production',
    accentColor: '#14B8A6',
    gradientClass: 'from-teal-500/20 via-emerald-500/10 to-sky-500/20',
    badgeText: 'PP',
    summary:
      'An integrated retail commerce pair: an offline-resilient browser POS terminal with event-sourced outbox sync alongside a full-featured native mobile storefront.',
    problemSolved:
      'Growing retail shops lose sales and inventory accuracy when internet drops or when in-store registers are disconnected from mobile customer ordering.',
    keyFeatures: [
      {
        title: 'Offline-First Event Outbox POS',
        detail:
          'Dexie IndexedDB + SQLite sync engine records every sale, cash float, and stock adjustment offline and reconciles cleanly when online.',
      },
      {
        title: 'Register Shifts, Receipts & Void Controls',
        detail:
          'Open/close register shifts, compute change, print clean formatted receipts, and enforce manager PIN authorization on voided sales.',
      },
      {
        title: 'Hikanotes Mobile Storefront',
        detail:
          'Native Expo shopping app with multi-branch stock visibility, product comparison, wishlists, promo engines, and order tracking.',
      },
      {
        title: 'Admin Inventory & Backup Tools',
        detail:
          'Real-time sales-today reporting, stock adjustments, and one-click JSON catalog backup and restore.',
      },
    ],
    techHighlights: [
      'React 19 + Fastify API',
      'Dexie IndexedDB + SQLite',
      'Event-Sourced Sync',
      'Expo Mobile Storefront',
      'PIN Void Auditing',
    ],
    metrics: ['Zero-Downtime Checkout', 'Multi-Branch Inventory', 'POS + Mobile App'],
  },
  {
    id: 'stem-publishing-manim',
    name: 'KCI Book Series & Manim Studio',
    tagline: 'Publication-Grade LaTeX Textbooks, Automated Exam Banks & STEM Animations',
    category: 'STEM Publishing & Media',
    platforms: ['Print / PDF', '1080p Video', 'Web Prototypes'],
    status: 'Production',
    accentColor: '#F43F5E',
    gradientClass: 'from-rose-500/20 via-pink-500/10 to-orange-500/20',
    badgeText: 'KC',
    summary:
      'An automated educational publishing and media pipeline producing full-color LaTeX textbooks (KCI & Senior High Mathematics series), multi-variant exam papers, and programmatic Manim math animations.',
    problemSolved:
      'Producing publication-grade STEM textbooks, differentiated exam variants, and visual math explainer videos manually is slow, error-prone, and costly.',
    keyFeatures: [
      {
        title: 'The KCI Series & Senior High Maths Books',
        detail:
          'Custom LaTeX book classes covering Early Years Literacy, Numeracy, Natural Science, Applied Engineering, Logic & Pre-Coding, and SHS Mathematics.',
      },
      {
        title: 'Multi-Variant Exam & Marking Scheme Engine',
        detail:
          'Generates randomized A5/A4 2-up MCQ variants, synchronized answer keys, and structured marking schemes from a single source.',
      },
      {
        title: '16:9 & 9:16 Manim STEM Animations',
        detail:
          'Programmatic mathematical video production with dual-level engineering grids, synchronized narration, and crisp mathpazo typography.',
      },
      {
        title: 'Custom Brand & Media Assets',
        detail:
          'Vector TikZ architectural diagrams, institutional letterheads, and print-ready 600 DPI promotional artwork.',
      },
    ],
    techHighlights: [
      'XeLaTeX & Custom .cls/.sty',
      'TikZ Vector Graphics',
      'Python & Manim Engine',
      'FFmpeg Audio-Video Sync',
      'Automated Exam Variants',
    ],
    metrics: ['Multi-Volume Book Series', '16:9 & 9:16 Video Ready', '6-Variant Exam Engine'],
  },
  {
    id: 'dosagel-ai-lab',
    name: 'Dosagel AI Lab & Training',
    tagline: 'Applied Multimodal AI Pipelines, OCR Automation & Institutional AI Training',
    category: 'AI Innovations',
    platforms: ['Cloud AI APIs', 'Android', 'Workshops'],
    status: 'Enterprise Ready',
    accentColor: '#22D3EE',
    gradientClass: 'from-cyan-500/20 via-sky-500/10 to-blue-500/20',
    badgeText: 'AI',
    summary:
      'Our dedicated AI R&D and training division—transforming cutting-edge multimodal models into reliable OCR pipelines, structured tutors, and practical workforce AI training.',
    problemSolved:
      'Organizations know AI matters but struggle to move beyond generic chat prompts into reliable, domain-accurate workflows and confident staff adoption.',
    keyFeatures: [
      {
        title: 'Structured JSON & LaTeX AI Pipelines',
        detail:
          'Schema-enforced AI generation engines that output clean, parseable mathematical notation, lesson modules, and analytics without formatting breakage.',
      },
      {
        title: 'Document & Scoresheet Vision OCR',
        detail:
          'Turn physical handwritten tables, student rosters, and institutional forms into validated digital database rows via mobile cameras.',
      },
      {
        title: 'Integrity & Document Analysis Tools',
        detail:
          'Linguistic burstiness, lexical diversity, and similarity analysis engines (built in Kotlin/Android) for academic document review.',
      },
      {
        title: 'Hands-On AI Workshops & Training',
        detail:
          'Practical bootcamps for schools, ministries, and SMEs on AI-assisted instruction, workflow automation, and responsible deployment.',
      },
    ],
    techHighlights: [
      'Google Gemini & Claude APIs',
      'Vision-to-Database OCR',
      'Schema-Validated Outputs',
      'Voice TTS Pipelines',
      'Executive & Faculty Training',
    ],
    metrics: ['Production AI Systems', 'Custom Team Bootcamps', 'Domain-Safe Guardrails'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-apps',
    title: 'Custom Mobile & Cloud SaaS Engineering',
    subtitle: 'Offline-First Android, iOS & Multi-Tenant Web Platforms',
    iconName: 'smartphone',
    accentClass: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
    description:
      'From native Android InputMethodServices in Jetpack Compose to React 19 + Firebase multi-tenant web platforms, we engineer resilient software built to perform smoothly on every device—even offline.',
    deliverables: [
      'Native Android (Kotlin / Jetpack Compose) & Cross-Platform Expo Apps',
      'React 19 + TypeScript Web Portals with Aero-Glass Design Systems',
      'Offline-First SQLite / IndexedDB Architecture with Cloud Sync',
      'Google Play Store & Web Hosting Deployment Readiness',
    ],
    idealFor: 'Startups, growing enterprises, and organizations needing dependable custom software.',
  },
  {
    id: 'ai-innovations-training',
    title: 'AI Innovations, Custom Agents & Team Training',
    subtitle: 'Applied Multimodal AI Integration & Workforce Upskilling',
    iconName: 'sparkles',
    accentClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
    description:
      'We build production AI features—from camera OCR data capture and interactive STEM tutors to automated reporting—and train your staff to leverage AI safely and effectively every day.',
    deliverables: [
      'Custom Multimodal AI Assistants & Domain Knowledge Integration',
      'Camera Vision OCR for Scoresheets, Receipts & Physical Forms',
      'Voice TTS & Automated Assessment/Content Pipelines',
      'On-Site & Virtual AI Fluency Workshops for Teams & Educators',
    ],
    idealFor: 'Schools, corporate teams, ministries, and leaders ready to adopt practical AI.',
  },
  {
    id: 'institutional-transformation',
    title: 'Institutional Digital Transformation',
    subtitle: 'Complete Ecosystems for Schools, Churches & Organizations',
    iconName: 'building',
    accentClass: 'text-violet-400 bg-violet-500/10 border-violet-500/25',
    description:
      'Deploy our proven flagship platforms—DosagelEdu, ClassDesk GH, or El-Dosage Church Cloud—tailored to your institution’s structure, branding, data migration, and staff workflows.',
    deliverables: [
      'White-Label or Dedicated Multi-Tenant Portal Setup',
      'Legacy Spreadsheet & Paper Record Migration',
      'Role-Based Access Control, QR ID Cards & Financial Registers',
      'Ongoing Technical Support & Administrator Onboarding',
    ],
    idealFor: 'K-12 schools, colleges, church networks, and non-profits.',
  },
  {
    id: 'retail-pos-payments',
    title: 'Retail POS, Storefronts & Payment Systems',
    subtitle: 'Local-First Point-of-Sale, Inventory & Paystack Integration',
    iconName: 'shoppingBag',
    accentClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
    description:
      'Modernize retail operations and subscription businesses with offline-resilient checkout terminals, multi-branch mobile storefronts, and automated Paystack / Mobile Money payment flows.',
    deliverables: [
      'Offline-First Web & Tablet POS with Shift & Void Controls',
      'Mobile Customer Storefronts with Multi-Branch Inventory',
      'Paystack Subscription, Fee Collection & Receipt Automation',
      'Real-Time Daily Sales Analytics & JSON Backup Safeguards',
    ],
    idealFor: 'Retail stores, pharmacies, bookshops, and subscription platforms.',
  },
  {
    id: 'stem-publishing-media',
    title: 'STEM Curriculum, LaTeX Publishing & Manim Video',
    subtitle: 'Publication-Grade Books, Exam Engines & Educational Animations',
    iconName: 'bookOpen',
    accentClass: 'text-rose-400 bg-rose-500/10 border-rose-500/25',
    description:
      'Transform complex curriculum standards into beautifully typeset LaTeX textbooks, multi-variant assessment banks, and crystal-clear 1080p mathematical animations.',
    deliverables: [
      'Custom LaTeX Textbook & Workbook Design (Print & Digital PDF)',
      'Multi-Variant Exam Papers with Automated Marking Schemes',
      '16:9 Classroom & 9:16 Vertical Manim STEM Explainer Videos',
      'Curriculum Mapping & Digital Interactive Lesson Packs',
    ],
    idealFor: 'Publishers, academies, STEM authors, and educational creators.',
  },
];

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'educators',
    title: 'AI & Digital Pedagogy for Educators',
    audience: 'Teachers, Heads of Department & Academic Deans',
    duration: '1–2 Day Intensive Workshop',
    outcomes: [
      'Automate lesson planning, differentiated worksheets, and rubric creation',
      'Use AI-assisted OCR & analytics to spot at-risk students early',
      'Design interactive STEM assessments while safeguarding academic integrity',
    ],
  },
  {
    id: 'enterprise',
    title: 'Applied AI Productivity for Organizations',
    audience: 'Administrators, Church Secretariats & SME Teams',
    duration: 'Half-Day Executive / Team Bootcamp',
    outcomes: [
      'Streamline meeting minutes, correspondence, and financial summaries',
      'Build repeatable prompt workflows and structured document templates',
      'Adopt local-first privacy practices when working with organizational data',
    ],
  },
  {
    id: 'technical',
    title: 'AI Engineering, LaTeX & STEM Automation',
    audience: 'Developers, STEM Authors & Technical Creators',
    duration: 'Project-Based Cohort / Mentorship',
    outcomes: [
      'Integrate schema-validated Multimodal AI APIs into web and mobile apps',
      'Automate publication-grade LaTeX documents and multi-variant exams',
      'Produce programmatic mathematical animations using Python & Manim',
    ],
  },
];
