export type Shot = {
  src: string
  label: string
  caption: string
  w: number
  h: number
  fit?: 'cover' | 'contain'
}

export type Project = {
  slug: string
  n: string
  name: string
  jp: string
  kicker: string
  summary: string
  year: string
  role: string
  type: string
  host: string
  live: string
  repo: string
  tags: string[]
  metrics: { value: string; label: string }[]
  shots: Shot[]
  overview: string
  problem: string
  approach: { title: string; body: string }[]
  system: string[]
  gallery: Shot[]
  table?: { head: string[]; rows: string[][]; note: string }
}

export const SOCIALS = {
  email: 'davpatal@gmail.com',
  github: 'https://github.com/dhruvmkolhe',
  linkedin: 'https://www.linkedin.com/in/dhruv-kolhe-409706303/',
  x: 'https://x.com/DhruvKolhe',
}

export const PROJECTS: Project[] = [
  {
    slug: 'predictiq',
    n: '01',
    name: 'PredictIQ',
    jp: '予測',
    kicker: 'Final-year project · Machine-learning platform',
    summary:
      'Behavioural segmentation and ensemble learning for customer purchase prediction — an end-to-end ML system with drift detection, explainability and a live analytics console.',
    year: '2026 — 27',
    role: 'Frontend developer — React analytics console',
    type: 'B.Tech capstone',
    host: 'predictiq · analytics console',
    live: 'https://finalyearproject-blush-seven.vercel.app',
    repo: 'https://github.com/dhruvmkolhe/finalyearproject',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'FastAPI', 'React', 'PostgreSQL', 'Docker'],
    metrics: [
      { value: '0.763', label: 'Best CV ROC-AUC (Random Forest)' },
      { value: '9-D', label: 'Behavioural features beyond RFM' },
      { value: '5', label: 'Classifiers incl. stacking ensemble' },
      { value: '5/s', label: 'Live WebSocket predictions' },
    ],
    shots: [
      { src: '/shots/arch.webp', label: 'Architecture', caption: 'System architecture — pipeline, API, monitoring', w: 1600, h: 1023, fit: 'contain' },
      { src: '/shots/pca.webp', label: 'Segments', caption: 'Customer segments in 2D PCA space', w: 1400, h: 1120, fit: 'contain' },
      { src: '/shots/shap.webp', label: 'Explainability', caption: 'SHAP beeswarm — XGBoost feature impact', w: 1400, h: 892, fit: 'contain' },
    ],
    overview:
      'PredictIQ is an end-to-end machine-learning platform that groups customers by behaviour and predicts whether they will purchase again — then keeps watching the model once it is live. A five-phase pipeline runs from preprocessing to drift detection, served through a FastAPI backend and a seven-page React analytics console.',
    problem:
      'Retail purchase data is noisy and imbalanced. A majority-class baseline scores 73.6% F1 while carrying zero real signal — MCC 0.0, ROC-AUC 0.5. The real challenge was to build a system that measures itself honestly and stays trustworthy after deployment.',
    approach: [
      { title: 'Preprocess', body: 'Cleaning and outlier removal on the UCI Online Retail dataset, producing reproducible processed CSVs.' },
      { title: 'Engineer', body: 'Nine behavioural dimensions beyond classic Recency-Frequency-Monetary, including return rate, basket size and customer lifetime.' },
      { title: 'Segment', body: 'K-Means, DBSCAN and hierarchical clustering resolve customers into Champions, Loyal, At-Risk and Lost.' },
      { title: 'Train', body: 'Logistic Regression, Random Forest, XGBoost, LightGBM and a stacking ensemble — SMOTE for imbalance, judged on MCC, ROC-AUC and PR-AUC.' },
      { title: 'Monitor', body: 'Population Stability Index drift detection with retraining alerts, SHAP explanations and one-click hot-reload retraining.' },
    ],
    system: [
      'FastAPI + SQLAlchemy over PostgreSQL, Redis cache',
      'React console: segments, models, predict, live feed, drift, assistant',
      'WebSocket streaming at five predictions per second',
      'Context-aware assistant on Groq (Llama 3.1)',
      'Prometheus + Grafana observability',
      'One-command Docker Compose deployment with Nginx',
    ],
    gallery: [
      { src: '/shots/predictiq-login.webp', label: 'Console', caption: 'Analytics console — JWT-secured entry', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/roc.webp', label: 'Evaluation', caption: 'ROC curves across all five classifiers', w: 1400, h: 1120, fit: 'contain' },
      { src: '/shots/pca.webp', label: 'Segments', caption: 'Four behavioural segments and their centroids', w: 1400, h: 1120, fit: 'contain' },
      { src: '/shots/shap.webp', label: 'Explainability', caption: 'Frequency and monetary value dominate purchase likelihood', w: 1400, h: 892, fit: 'contain' },
    ],
    table: {
      head: ['Model', 'Accuracy', 'ROC-AUC', 'MCC', 'CV ROC-AUC'],
      rows: [
        ['Random Forest', '66.4%', '0.714', '0.334', '0.763 ± 0.027'],
        ['Logistic Regression', '67.0%', '0.735', '0.360', '0.738 ± 0.004'],
        ['XGBoost', '65.0%', '0.711', '0.332', '0.752 ± 0.027'],
        ['LightGBM', '65.0%', '0.705', '0.299', '0.753 ± 0.032'],
        ['Stacking Ensemble', '65.2%', '0.721', '0.306', '0.744 ± 0.006'],
        ['Baseline (majority)', '58.2%', '0.500', '0.000', '0.500 ± 0.000'],
      ],
      note: 'The F1 paradox: the majority baseline reaches 73.6% F1 with 0.0 MCC — which is why the project is judged on MCC and AUC.',
    },
  },
  {
    slug: 'termsight',
    n: '02',
    name: 'TermSight',
    jp: '契約',
    kicker: 'Independent product · AI contract auditor',
    summary:
      'AI-assisted contract analysis, risk identification and document comparison. “You clicked accept. We read it for you.” — plain-language audits of terms, EULAs and freelance agreements.',
    year: '2025 — 26',
    role: 'Designer & full-stack developer',
    type: 'Open-source product',
    host: 'termsight-gamma.vercel.app',
    live: 'https://termsight-gamma.vercel.app/',
    repo: 'https://github.com/dhruvmkolhe/termsight',
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Node serverless', 'RAG', 'Gemini · Groq · NIM'],
    metrics: [
      { value: '0–100', label: 'Weighted fairness score, A–F grades' },
      { value: '±2', label: 'Sentence-window RAG context' },
      { value: '8', label: 'Interface & reasoning languages' },
      { value: '0', label: 'Documents stored — ephemeral by design' },
    ],
    shots: [
      { src: '/shots/termsight-hero.webp', label: 'Ingest', caption: 'Paste, drop a PDF/DOCX, or fetch a terms URL', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/termsight-verdict.webp', label: 'Verdict', caption: 'Executive verdict & pre-signing checklist', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/termsight-score.webp', label: 'Score', caption: 'Fairness rating and detected deadlines', w: 1440, h: 900, fit: 'cover' },
    ],
    overview:
      'TermSight audits Terms of Service, EULAs, privacy policies and freelance agreements in seconds. It surfaces predatory clauses, scores fairness from 0 to 100, compares contract versions side by side, and drafts the counter-clauses and legal notices you need to push back.',
    problem:
      'Contracts are long, one-sided and written to be skipped. Forced arbitration, auto-renewal traps and perpetual IP licences hide in plain sight — and pasting a contract into a chatbot leaks personal data and truncates fifty-page agreements.',
    approach: [
      { title: 'Retrieve', body: 'Sentence-window RAG indexes discrete legal sentences and expands ±2 neighbours, removing context loss on 50+ page agreements.' },
      { title: 'Protect', body: 'A client-side privacy shield redacts names, emails, phone numbers, tax IDs and compensation figures before any payload leaves the browser.' },
      { title: 'Judge', body: 'Clauses fall into Red Flag, Caution and Standard tiers with verbatim excerpts, rolled into a weighted fairness score and a signing verdict.' },
      { title: 'Compare', body: 'Diff mode places original and renewed terms side by side to expose sneaky amendments and score regressions.' },
      { title: 'Act', body: 'Redline counter-clauses, negotiation emails, arbitration opt-out letters and calendar exports for every detected deadline.' },
    ],
    system: [
      'React 19 + TypeScript + Vite 7, Tailwind CSS v4',
      'Node.js serverless: analyses, URL fetch, RAG query',
      'Multi-provider fallback: NVIDIA NIM, Gemini, Groq',
      'Deterministic heuristic rule engine when no key is present',
      'Typed i18n dictionary across 8 languages',
      'Vitest + Playwright test suites',
    ],
    gallery: [
      { src: '/shots/termsight-hero.webp', label: 'Ingest', caption: '“You clicked accept. We read it for you.”', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/termsight-verdict.webp', label: 'Verdict', caption: 'Seven clauses, no fog — a verdict before you sign', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/termsight-score.webp', label: 'Deadlines', caption: 'A health score of 35/100 and three time-sensitive obligations', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'projecthub',
    n: '03',
    name: 'ProjectHub',
    jp: '共有',
    kicker: 'Community platform · Peer review',
    summary: 'A community platform where developers showcase projects, receive structured peer feedback and build a public portfolio that goes beyond a list of repositories.',
    year: '2025 — 26',
    role: 'Designer & full-stack developer',
    type: 'Open-source product',
    host: 'project-hub-pearl-omega.vercel.app',
    live: 'https://project-hub-pearl-omega.vercel.app/',
    repo: 'https://github.com/dhruvmkolhe/project-hub',
    tags: ['Svelte 5', 'SvelteKit', 'MongoDB', 'Three.js', 'Zod', 'BcryptJS'],
    metrics: [
      { value: '3', label: 'Review axes: function, UI/UX, code' },
      { value: 'SSR', label: 'SvelteKit server rendering' },
      { value: '0', label: 'ORM layers — native Mongo driver' },
      { value: '3D', label: 'Three.js landing experience' },
    ],
    shots: [
      { src: '/shots/projecthub-1.webp', label: 'Landing', caption: 'Build together, grow together — the landing experience', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/projecthub-2.webp', label: 'Values', caption: 'Supportive community, real-time collaboration, skill growth', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/projecthub-3.webp', label: 'Process', caption: 'How it works — share, help others, get feedback', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'ProjectHub gives developers one considered place to present their work. Instead of scattered links and bare repositories, each project gets a page, a story and structured reviews from peers who score functionality, UI/UX and code quality.',
    problem: 'Repositories show code but not intent, and feedback in most communities is either absent or harsh. Early developers need a warm, structured way to get useful critique and a portfolio that represents their journey.',
    approach: [
      { title: 'Showcase', body: 'Project pages that capture the repo, the visuals and what kind of feedback the author is looking for.' },
      { title: 'Review', body: 'A review engine scoring functionality, UI/UX and code quality, so feedback is specific rather than vague.' },
      { title: 'Render', body: 'SvelteKit server-side rendering and Svelte 5 fine-grained reactivity for a fast, responsive interface.' },
      { title: 'Store', body: 'The native MongoDB Node.js driver with no ORM overhead, and Zod validation on every form submission.' },
      { title: 'Delight', body: 'A Three.js landing scene, fluid motion and an instant light/dark toggle.' },
    ],
    system: ['Svelte 5 runes and SvelteKit file-based routing', 'Server loads and secure API endpoints', 'MongoDB with the official native driver', 'BcryptJS password hashing, Zod validation', 'Three.js hardware-accelerated landing visuals', 'Seed script with demo accounts and reviews'],
    gallery: [
      { src: '/shots/projecthub-1.webp', label: 'Landing', caption: 'Build together, grow together — the landing experience', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/projecthub-2.webp', label: 'Values', caption: 'Supportive community, real-time collaboration, skill growth', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/projecthub-3.webp', label: 'Process', caption: 'How it works — share, help others, get feedback', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'mini-ops-erp',
    n: '04',
    name: 'Mini Ops ERP',
    jp: '業務',
    kicker: 'Operations system · Full-stack ERP',
    summary: 'A full-stack, transactional ERP for inventory, work orders, internal transfers and customer orders — with ACID-safe stock tracking, role-based workflows and automated shortage detection.',
    year: '2025 — 26',
    role: 'Full-stack developer',
    type: 'Independent build',
    host: 'mini-ops-erp-ruby.vercel.app',
    live: 'https://mini-ops-erp-ruby.vercel.app/',
    repo: 'https://github.com/dhruvmkolhe/Mini-ops-ERP',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Jest', 'Tailwind CSS'],
    metrics: [
      { value: '4', label: 'Modules: inventory, work, transfers, orders' },
      { value: 'ACID', label: 'Transactional stock movements' },
      { value: 'RBAC', label: 'Admin, operations, sales & customer roles' },
      { value: 'OpenAPI', label: '3.0 documented REST API' },
    ],
    shots: [
      { src: '/shots/minierp-1.webp', label: 'Access', caption: 'Role-based sign-in with demo accounts per role', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/minierp-2.webp', label: 'Inventory', caption: 'Inventory — physical, reserved and available stock by batch', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/minierp-3.webp', label: 'Work orders', caption: 'Work orders with shortage tracking and status filters', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'Mini Ops ERP runs the day-to-day of a small operation: stock across warehouses, production work orders, internal transfers between locations and customer reservations — all with role-based access and inventory that never drifts out of sync.',
    problem: 'Inventory systems fail quietly: a reservation and a transfer touch the same stock, and numbers drift. The goal was a small ERP where every movement is transactional and every role sees only what it should.',
    approach: [
      { title: 'Model', body: 'A PostgreSQL schema of users, inventory, work orders, transfers and customer orders, with indexes and triggers.' },
      { title: 'Protect', body: 'Physical vs reserved quantities updated inside transactions, so stock stays consistent under concurrent actions.' },
      { title: 'Guard', body: 'JWT auth with bcrypt and role-based access for admin, operations, sales and customer users.' },
      { title: 'Detect', body: 'Automated shortage detection on work orders and low-stock alerts across locations.' },
      { title: 'Verify', body: 'Jest + Supertest coverage and an OpenAPI 3.0 spec for the whole REST surface.' },
    ],
    system: ['Node.js 20 + TypeScript 5 + Express 4', 'PostgreSQL 14 with schema, indexes and triggers', 'JWT + bcryptjs, express-validator', 'React + TypeScript (Vite), Tailwind CSS v4', 'Jest, Supertest and ts-jest test suites', 'OpenAPI 3.0 documentation'],
    gallery: [
      { src: '/shots/minierp-1.webp', label: 'Access', caption: 'Role-based sign-in with demo accounts per role', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/minierp-2.webp', label: 'Inventory', caption: 'Inventory — physical, reserved and available stock by batch', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/minierp-3.webp', label: 'Work orders', caption: 'Work orders with shortage tracking and status filters', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'medishare',
    n: '05',
    name: 'MediShare',
    jp: '処方',
    kicker: 'Healthcare security · Verifiable credentials',
    summary: 'Replaces paper prescriptions with digitally signed, QR-verifiable medical credentials that pharmacists can validate instantly — preventing forgery, double-dispensing and tampering.',
    year: '2025 — 26',
    role: 'Full-stack & security engineering',
    type: 'Academic prototype',
    host: 'medishare-beta-vb1c.vercel.app',
    live: 'https://medishare-beta-vb1c.vercel.app/',
    repo: 'https://github.com/dhruvmkolhe/medishare-beta',
    tags: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'Ed25519', 'RFC 8785', 'W3C VC'],
    metrics: [
      { value: 'Ed25519', label: 'Signed prescriptions' },
      { value: '106/106', label: 'Vitest tests passing' },
      { value: '52/52', label: 'Security attack tests passing' },
      { value: '6-point', label: 'Pharmacist verification check' },
    ],
    shots: [
      { src: '/shots/medishare-1.webp', label: 'Overview', caption: 'Tamper-proof digital prescriptions — verify instantly', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/medishare-2.webp', label: 'Roles', caption: 'Designed for patients, prescribers and pharmacists', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/medishare-3.webp', label: 'Security', caption: 'How credential theft and fake dispensing are stopped', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'MediShare is a zero-trust credentialing system for prescriptions. Licensed prescribers issue signed credentials to patient wallets; pharmacists verify them in milliseconds and record each dispensation, so a prescription cannot be altered or used twice.',
    problem: 'Paper and legacy electronic prescriptions can be forged, edited (5 mg becomes 50 mg) or dispensed twice at different pharmacies. Verification often depends on phone calls or shared database access.',
    approach: [
      { title: 'Sign', body: 'Ed25519 signatures over RFC 8785-canonicalised JSON, so any change to dosage or drug breaks verification.' },
      { title: 'Gate', body: 'Real-time dispensation tracking and a patient pickup PIN prevent double-dispensing and stolen-QR misuse.' },
      { title: 'Audit', body: 'A cryptographically chained audit ledger makes every dispensation tamper-evident.' },
      { title: 'Disclose', body: 'Merkle-tree selective disclosure shares only what a pharmacist needs to see.' },
      { title: 'Attack', body: 'An OWASP-oriented automated attack suite — 52 security tests alongside 106 total passing.' },
    ],
    system: ['React 19 + TypeScript interface', 'Node.js serverless API with role-based access', 'Ed25519, RFC 8785 canonicalisation, AES-256-GCM', 'W3C Verifiable Credentials v2.0 and HL7 FHIR R4 alignment', 'Anomaly detection with impossible-travel alerts', 'KMS / HSM abstraction layer for keys'],
    gallery: [
      { src: '/shots/medishare-1.webp', label: 'Overview', caption: 'Tamper-proof digital prescriptions — verify instantly', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/medishare-2.webp', label: 'Roles', caption: 'Designed for patients, prescribers and pharmacists', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/medishare-3.webp', label: 'Security', caption: 'How credential theft and fake dispensing are stopped', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'linkforge',
    n: '06',
    name: 'LinkForge',
    jp: '連結',
    kicker: 'Infrastructure · URL management',
    summary: 'A scalable URL management platform with analytics, caching, security controls and intelligent redirect handling — short links that are fast, trackable and safe.',
    year: '2025',
    role: 'Full-stack developer',
    type: 'Independent build',
    host: 'url-short-mocha-nine.vercel.app',
    live: 'https://url-short-mocha-nine.vercel.app/',
    repo: 'https://github.com/dhruvmkolhe/url-short',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Prisma', 'Docker'],
    metrics: [
      { value: '<10ms', label: 'Cached redirects via Redis' },
      { value: 'CSV', label: 'Bulk shortening with live progress' },
      { value: 'QR', label: 'Dynamic codes with PNG export' },
      { value: 'Geo', label: 'Device, referrer & location analytics' },
    ],
    shots: [
      { src: '/shots/linkforge-1.webp', label: 'Shorten', caption: 'Shorten. Secure. Scale. — single and bulk shortening', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/linkforge-2.webp', label: 'Features', caption: 'Analytics, password gates, QR, vanity slugs, UTM, bulk CSV', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/linkforge-3.webp', label: 'Overview', caption: 'Feature overview — built for speed, security and insight', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'LinkForge turns long links into clean, trackable short URLs. Redirects resolve from Redis in milliseconds, every click is logged with device, referrer and approximate location, and links can be password-gated, aliased, bulk-created or shared as QR codes.',
    problem: 'A shortener lives or dies on redirect latency and trust. It has to stay fast under load, survive cache failures, and stop phishing or SSRF abuse while still giving owners meaningful analytics.',
    approach: [
      { title: 'Resolve', body: 'Redis in-memory lookups with automatic fallback to PostgreSQL on cache misses or outages.' },
      { title: 'Track', body: 'Background click telemetry: browser, OS, device, referrer and GeoIP country/city.' },
      { title: 'Lock', body: 'Optional bcrypt-hashed password gates and an anti-phishing / anti-SSRF scanner on destinations.' },
      { title: 'Scale', body: 'Base62 codes or custom aliases, plus a drag-and-drop CSV engine for parallel bulk shortening.' },
      { title: 'Ship', body: 'Docker Compose orchestration with Nginx in front of the API, Postgres and Redis.' },
    ],
    system: ['Node.js + Express (ES modules), Prisma ORM', 'PostgreSQL 15 and Redis 7', 'JWT auth, BcryptJS, GeoIP-lite, UA-Parser', 'React + Vite dashboard with Chart.js', 'Link previews scraped on creation', 'Docker Compose + Nginx reverse proxy'],
    gallery: [
      { src: '/shots/linkforge-1.webp', label: 'Shorten', caption: 'Shorten. Secure. Scale. — single and bulk shortening', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/linkforge-2.webp', label: 'Features', caption: 'Analytics, password gates, QR, vanity slugs, UTM, bulk CSV', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/linkforge-3.webp', label: 'Overview', caption: 'Feature overview — built for speed, security and insight', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'wicket-and-willow',
    n: '07',
    name: 'Wicket & Willow',
    jp: '球技',
    kicker: 'Browser game · 3D cricket simulation',
    summary: 'A browser-based 3D cricket simulation with ball physics, swing and spin bowling, shot timing and footwork, dynamic weather, animated stadium crowds and an automatic 2D Canvas fallback.',
    year: '2026',
    role: 'Game & interface developer',
    type: 'Independent build',
    host: 'buggy-cricket-browser.vercel.app',
    live: 'https://buggy-cricket-browser.vercel.app',
    repo: 'https://github.com/dhruvmkolhe/buggy-cricket-browser',
    tags: ['React 19', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Web Audio', 'Express', 'Vite'],
    metrics: [
      { value: '10', label: 'Game modes, from Super Over to Test' },
      { value: '4', label: 'Stadiums with distinct light & turf' },
      { value: '8', label: 'Teams with squad manager & auctions' },
      { value: '3D/2D', label: 'Three.js engine with Canvas fallback' },
    ],
    shots: [
      { src: '/shots/cricket-1.webp', label: 'Setup', caption: 'Match setup over a live 3D stadium preview', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/cricket-2.webp', label: 'Stadiums', caption: 'Mumbai Night Arena — floodlit deck, previewed live', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/cricket-3.webp', label: 'Live match', caption: 'Broadcast camera, shot timing bar and pitch map', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'Wicket & Willow is a full cricket simulation that runs in the browser. It renders a real-time Three.js stadium with five camera angles, simulates swing, spin and shot timing, and wraps it all in quick matches, T20s, ODIs, Tests, tournaments and a career mode.',
    problem: 'Sports games usually need a console or a heavy install. The challenge was to make cricket — with its physics, rules and long formats — feel responsive in a browser tab, and still run on devices without strong 3D support.',
    approach: [
      { title: 'Render', body: 'A Three.js stadium engine with High / Medium / Low quality presets and broadcast, batter, bowler, chase and aerial cameras.' },
      { title: 'Simulate', body: 'Ball physics with swing and spin bowling, shot timing, lofted shots, footwork, running between wickets and dives.' },
      { title: 'Adapt', body: 'Beginner to Expert AI plus dynamic difficulty adjustment, with an optional Autoplay AI mode.' },
      { title: 'Structure', body: 'Ten modes including IPL-style playoffs, World Cups and the Ashes, a career mode with form and fitness, and local two-player.' },
      { title: 'Fallback', body: 'Automatic 2D Canvas renderer when WebGL is unavailable, and Web Audio sound effects throughout.' },
    ],
    system: ['React 19 + TypeScript application shell', 'Three.js 3D stadium and player renderers', '2D Canvas fallback renderer', 'Match controller, rules, AI, stats and tournaments', 'Web Audio API sound effects', 'Express server with Vite middleware'],
    gallery: [
      { src: '/shots/cricket-1.webp', label: 'Setup', caption: 'Modes, squads, stadium, overs, weather and AI difficulty', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/cricket-2.webp', label: 'Stadiums', caption: 'Four stadiums — day, golden hour, dusk and floodlit night', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/cricket-3.webp', label: 'Live match', caption: 'In match — scorecard, player profiles and the timing bar', w: 1440, h: 900, fit: 'cover' },
    ],
  },
  {
    slug: 'distro-erp-crm',
    n: '08',
    name: 'DistroERP',
    jp: '卸売',
    kicker: 'Business system · Wholesale ERP & CRM',
    summary: 'A full-stack ERP and CRM for wholesale and distribution businesses — customers, inventory, sales challans and stock movements in one role-gated platform.',
    year: '2026',
    role: 'Full-stack developer',
    type: 'Independent build',
    host: 'erp-crm-drab.vercel.app',
    live: 'https://erp-crm-drab.vercel.app',
    repo: 'https://github.com/dhruvmkolhe/ERP-CRM',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'JWT', 'Tailwind CSS'],
    metrics: [
      { value: '4', label: 'Roles: admin, sales, warehouse, accounts' },
      { value: '4', label: 'Modules: CRM, inventory, challans, movements' },
      { value: '6', label: 'REST route groups behind JWT + RBAC' },
      { value: 'IN/OUT', label: 'Logged stock movements with min-stock alerts' },
    ],
    shots: [
      { src: '/shots/erpcrm-1.webp', label: 'Access', caption: 'Role-based sign-in with demo accounts per team', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/erpcrm-2.webp', label: 'Dashboard', caption: 'Customers, products, challans, revenue and low-stock alerts', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/erpcrm-3.webp', label: 'Challans', caption: 'Sales challans with status, quantities and amounts', w: 1440, h: 900, fit: 'cover' },
    ],
    overview: 'DistroERP brings the daily operations of a wholesale distributor into one place. Sales teams manage leads and raise challans, warehouse teams log stock in and out, accounts review revenue, and admins oversee users and master data — each seeing only what their role allows.',
    problem: 'Wholesale businesses run high-volume B2B orders across recurring customers and warehouses. Spreadsheets and fragmented tools lead to stockouts, negative balances, missed follow-ups and outdated pricing on historic orders.',
    approach: [
      { title: 'Gate', body: 'JWT authentication with role-guard middleware for Admin, Sales, Warehouse and Accounts, each with a defined scope.' },
      { title: 'Relate', body: 'A customer CRM tracking leads, active accounts and follow-up timelines alongside order history.' },
      { title: 'Stock', body: 'A product catalogue with IN/OUT stock movement logs and minimum-threshold alerts that prevent negative stock.' },
      { title: 'Sell', body: 'Sales challans with a draft-to-confirmed lifecycle that locks pricing and adjusts inventory on confirmation.' },
      { title: 'Report', body: 'A dashboard of active customers, products below minimum, confirmed challans and monthly revenue.' },
    ],
    system: ['React + TypeScript SPA with Auth and App context', 'Node.js + Express REST API', 'SQLite with schema migrations and seed data', 'JWT verification and RBAC middleware', 'Routes: auth, customers, products, challans, stock movements, dashboard', 'Monorepo deployed on Vercel'],
    gallery: [
      { src: '/shots/erpcrm-1.webp', label: 'Access', caption: 'Wholesale distribution management — one platform, four roles', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/erpcrm-2.webp', label: 'Dashboard', caption: 'Recent challans, low-stock alerts and stock movements at a glance', w: 1440, h: 900, fit: 'cover' },
      { src: '/shots/erpcrm-3.webp', label: 'Challans', caption: 'Searchable, filterable sales challans', w: 1440, h: 900, fit: 'cover' },
    ],
  },
]

export const EXPERIENCE = [
  {
    period: '2026 — 27',
    tag: 'Now',
    role: 'Final-year capstone — PredictIQ',
    org: 'B.Tech Computer Science Engineering · Frontend developer',
    body: 'Built the frontend of an end-to-end ML platform: the React analytics console for segments, model comparison, predictions, the live WebSocket feed, drift monitoring and the AI assistant.',
    tags: ['Frontend', 'React', 'Data visualisation'],
  },
  {
    period: '2025 — 26',
    tag: 'Internship · Dec 2025 – Mar 2026 · 4 mos',
    role: 'Lab Tech Intern',
    org: 'Parul University · Vadodara, on-site',
    body: 'Windows OS and software deployment, hardware and software troubleshooting, computer lab setup and maintenance — supporting multiple labs and systems across the university.',
    tags: ['IT support', 'Windows deployment', 'Troubleshooting', 'Lab maintenance'],
  },
  {
    period: '2025',
    tag: 'Internship · Jun 2025 – Oct 2025 · 5 mos',
    role: 'Software Engineer Intern',
    org: 'Parul University · Vadodara, on-site',
    body: 'UI/UX design and front-end prototyping. Explored interface directions with Google Stitch AI, turned the selected designs into working Svelte prototypes, used Gemini AI and prompt engineering to speed up design and development, and manually tested builds before hand-off.',
    tags: ['Svelte', 'UI/UX design', 'Google Stitch AI', 'Gemini AI', 'AI prompting', 'Prototyping', 'Manual testing'],
  },
  {
    period: '2024 — 25',
    tag: 'Club · Dec 2024 – Mar 2025 · 4 mos',
    role: 'PU DAO Club Member',
    org: 'PU DAO · Vadodara, on-site',
    body: 'Managed social media and promotional activities, and designed posters, event creatives and promotional content for university and external events.',
    tags: ['Graphic design', 'Social media', 'Event photography', 'Adobe Premiere Pro'],
  },
  {
    period: 'Ongoing',
    tag: 'Independent',
    role: 'Independent builder & open source',
    org: 'github.com/dhruvmkolhe',
    body: '50+ public repositories: an AI contract auditor, ERP and CRM systems, digitally signed prescriptions, a browser IDE, a CHIP-8 JIT written in C, and a long tail of interface experiments.',
    tags: ['TypeScript', 'Svelte', 'C', 'Python'],
  },
]

export const SKILLS = [
  {
    key: 'languages',
    name: 'Languages',
    jp: '言語',
    note: 'The vocabulary everything else is written in.',
    items: [
      { name: 'Python', where: 'PredictIQ pipeline' },
      { name: 'TypeScript', where: 'TermSight, ERP' },
      { name: 'JavaScript', where: 'Everywhere on the web' },
      { name: 'SQL', where: 'PostgreSQL systems' },
      { name: 'C / C++', where: 'CHIP-8 JIT, coursework' },
      { name: 'Java', where: 'Attendance system' },
      { name: 'HTML & CSS', where: 'Interfaces' },
    ],
  },
  {
    key: 'frontend',
    name: 'Interface',
    jp: '表層',
    note: 'Where systems meet people — built with care for motion and detail.',
    items: [
      { name: 'React', where: 'TermSight, PredictIQ' },
      { name: 'Svelte / SvelteKit', where: 'ProjectHub' },
      { name: 'Vite', where: 'Build tooling' },
      { name: 'Tailwind CSS', where: 'Design systems' },
      { name: 'Framer Motion', where: 'Interaction' },
      { name: 'Three.js', where: 'ProjectHub' },
    ],
  },
  {
    key: 'backend',
    name: 'Systems & Data',
    jp: '基盤',
    note: 'Services, storage and the plumbing that keeps them honest.',
    items: [
      { name: 'Node.js & Express', where: 'ERP, LinkForge' },
      { name: 'FastAPI', where: 'PredictIQ API' },
      { name: 'PostgreSQL', where: 'ERP, PredictIQ' },
      { name: 'MongoDB', where: 'MediShare, ProjectHub' },
      { name: 'Redis', where: 'Caching' },
      { name: 'WebSockets', where: 'Live predictions' },
    ],
  },
  {
    key: 'ml',
    name: 'ML & AI',
    jp: '機械学習',
    note: 'AI tools that are grounded, useful and respectful of privacy.',
    items: [
      { name: 'RAG pipelines', where: 'TermSight' },
      { name: 'LLM APIs', where: 'Gemini, Groq, NIM' },
    ],
  },
  {
    key: 'tools',
    name: 'Tools & Ops',
    jp: '道具',
    note: 'The workshop — shipping, testing and observing.',
    items: [
      { name: 'Git & GitHub', where: 'CI/CD workflows' },
      { name: 'Docker', where: 'Compose deployments' },
      { name: 'Linux', where: 'Daily driver' },
      { name: 'Prometheus & Grafana', where: 'Monitoring' },
      { name: 'Vitest, Jest, Playwright', where: 'Testing' },
      { name: 'Figma & Postman', where: 'Design, APIs' },
    ],
  },
]
