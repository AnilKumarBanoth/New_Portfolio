export interface FigmaProjectItem {
  id: string;
  title: string;
  date: string;
  domain: string;
  imageUrl: string;
  imageAlt: string;
  beforeAssetPath: string;
  afterAssetPath: string;
  beforeSummary: string;
  afterSummary: string;
  researchNotes: string;
  wireframeNotes: string;
  finalUiNotes: string;
  figmaPrototypeUrl?: string;
  problem: string;
  userRequirements: string[];
  designApproach: string;
  designDecisions: string[];
  outcome: string;
  paletteTokens: string[];
  screensPreview: { title: string; detail: string }[];
}

export const FIGMA_PROJECTS: FigmaProjectItem[] = [
  {
    id: 'flowpay',
    title: 'FlowPay — Mobile Payment & Wallet App',
    date: 'December 2025',
    domain: 'Fintech · Mobile UI/UX',
    imageUrl: '/assets/design/flowpay-after.webp',
    imageAlt: 'FlowPay wallet hub, PIN security lock, and QR confirmation screens',
    beforeAssetPath: '/assets/design/flowpay-before.webp',
    afterAssetPath: '/assets/design/flowpay-after.webp',
    beforeSummary: 'Low-fi wireframe: multi-step ledger list with secondary PIN confirmation buried inside menus.',
    afterSummary: 'Hi-fi Figma UI: high-contrast encrypted PIN gate, dual primary QR/Contact actions, explicit status badge.',
    researchNotes: 'Designed to reduce hesitation during peer-to-peer transfers by surfacing balance, primary scan/contact actions, and PIN confirmation status clearly.',
    wireframeNotes: 'Mapped 3-step wireframe funnel reducing transfer actions into two top-level buttons (Scan QR & Contact Pay).',
    finalUiNotes: 'Delivered high-contrast wallet dashboard + encrypted PIN Keypad with instant visual confirmation status.',
    problem:
      'Peer-to-peer payment apps often bury security confirmation states or clutter primary actions, creating hesitation during time-sensitive QR and bank transfers.',
    userRequirements: [
      'Fast QR scan and contact-synced money transfer without multi-screen detours',
      'Clear wallet balance visibility and scannable transaction history',
      'Reassuring encrypted PIN entry and real-time payment confirmation feedback',
    ],
    designApproach:
      'Structured a unified home dashboard around two primary actions (Scan QR & Send to Contact), paired with a dedicated security lock/PIN layer and crisp status feedback states.',
    designDecisions: [
      'Used high-contrast status indicators and explicit confirmation receipts to eliminate ambiguity after PIN verification.',
      'Standardized wallet iconography and card hierarchy so balance, quick contacts, and ledger entries stay readable at a glance.',
    ],
    outcome:
      'Delivered an end-to-end interactive payment interface system documented in the UI/UX Designer CV.',
    paletteTokens: ['#0F172A', '#10B981', '#F8FAFC', '#334155'],
    screensPreview: [
      { title: 'Secure Lock & PIN Module', detail: 'Encrypted keypad layout with clear error/success states' },
      { title: 'Unified Wallet Dashboard', detail: 'Primary balance card + quick QR & contact shortcuts' },
      { title: 'QR & Bank Transfer Flow', detail: '3-step transfer confirmation with real-time status badge' },
    ],
  },
  {
    id: 'bloomify',
    title: 'Blooming / Bloomify — Mobile & Responsive Web Commerce',
    date: 'March 2025',
    domain: 'E-Commerce · Mobile & Web',
    imageUrl: '/assets/design/bloomify-after.webp',
    imageAlt: 'Bloomify responsive web store and mobile live order tracking preview',
    beforeAssetPath: '/assets/design/bloomify-before.webp',
    afterAssetPath: '/assets/design/bloomify-after.webp',
    beforeSummary: 'Early grayscale skeleton: ungrouped category links and separate desktop/mobile checkout forms.',
    afterSummary: 'Hi-fi token system: unified 375/768/1280px grid, occasion filter chips, slide-over cart & tracker.',
    researchNotes: 'Structured occasion filtering and a persistent cart summary so shoppers move smoothly between discovery and checkout across breakpoints.',
    wireframeNotes: 'Created responsive breakpoint wireframes (375px, 768px, 1280px) aligning occasion discovery with persistent cart summary.',
    finalUiNotes: 'Built clickable Figma prototype pairing shared design tokens with slide-over cart drawer and live delivery progress.',
    figmaPrototypeUrl:
      'https://www.figma.com/proto/JPUV6zLh2JiE6RBrRotjw0/Untitled?t=WVlAf2Le33qI0H2U-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=1-5',
    problem:
      'Floral and gift shoppers frequently abandon carts when browsing filters feel clunky or mobile-to-desktop layouts break visual consistency during checkout.',
    userRequirements: [
      'Intuitive occasion & category browsing filters for rapid product discovery',
      'Streamlined cart management and low-friction checkout flow',
      'Real-time order tracking and consistent styling across mobile and web breakpoints',
    ],
    designApproach:
      'Mapped end-to-end shopper journeys from personalized onboarding through filtered catalog discovery, cart drawer adjustments, checkout, and post-purchase tracking.',
    designDecisions: [
      'Standardized a shared typography, spacing, and iconography style guide across mobile and web viewports.',
      'Kept cart summary, delivery slot selection, and order-tracking milestones scannable with minimal form clutter.',
    ],
    outcome:
      'Published interactive Figma prototype linked from the verified portfolio archive.',
    paletteTokens: ['#1E1B2E', '#F472B6', '#FFF1F2', '#4C1D95'],
    screensPreview: [
      { title: 'Discovery & Filter Grid', detail: 'Occasion tags, price filters, and clean product cards' },
      { title: 'Streamlined Cart & Checkout', detail: 'Inline quantity controls and delivery slot selector' },
      { title: 'Live Order Tracking', detail: 'Stepwise fulfillment timeline for post-order clarity' },
    ],
  },
  {
    id: 'fitness-app',
    title: 'Fitness Mobile App — Workout & Biometric Analytics',
    date: 'December 2024',
    domain: 'Health & Fitness · Data Viz UI',
    imageUrl: '/assets/design/fitness-after.webp',
    imageAlt: 'Fitness mobile onboarding, active biometric timer rings, and sleep tracking preview',
    beforeAssetPath: '/assets/design/fitness-before.webp',
    afterAssetPath: '/assets/design/fitness-after.webp',
    beforeSummary: 'Wireframe pass: single dense stats table competing with active workout video & interval cues.',
    afterSummary: 'Hi-fi split modes: large focus interval timer during sets + modular biometric summary cards after.',
    researchNotes: 'Designed distinct visual hierarchy separating glanceable active workout timers from calm post-workout metric summary cards.',
    wireframeNotes: 'Sketched onboarding, password recovery, and distinct In-Session vs Analytics card flows.',
    finalUiNotes: 'Published Figma interactive prototype with synchronized workout timer video player and modular sleep/heart-rate cards.',
    figmaPrototypeUrl:
      'https://www.figma.com/proto/zi96wCGwlHeDHskrkAqToD/Fitness-App?node-id=1-479&p=f&t=iP98OdaazlBnD6xC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A479&show-proto-sidebar=1',
    problem:
      'Fitness beginners need structured onboarding and distraction-free mid-workout timers while still wanting readable biometric progress charts afterward.',
    userRequirements: [
      'Smooth authentication, onboarding, and automated password recovery flows',
      'Engaging daily workout plans, challenges, and featured training programs',
      'In-session performance screens (video sync, duration timers, calories) plus biometric dashboards',
    ],
    designApproach:
      'Separated high-focus workout execution mode (large timers, interval cues, video sync) from post-workout biometric analytics (heart rate, sleep cycles, step counts, hydration).',
    designDecisions: [
      'Prioritized high-legibility numeric readouts during active exercise screens so users can glance mid-set.',
      'Grouped biometric metrics into distinct visual cards rather than cramming all trends onto a single dense chart.',
    ],
    outcome:
      'Created an interactive Figma prototype showcasing full onboarding, training discovery, and activity analytics.',
    paletteTokens: ['#09090B', '#22D3EE', '#A3E635', '#27272A'],
    screensPreview: [
      { title: 'Onboarding & Auth Suite', detail: 'Splash, sign-in/up, and password recovery path' },
      { title: 'Active Workout Player', detail: 'Synchronized video view, interval timer & kcal counter' },
      { title: 'Biometric Analytics', detail: 'Heart rate, sleep cycles, steps & hydration cards' },
    ],
  },
  {
    id: 'makeup-kit',
    title: 'Makeup Kit Mobile App — Product Discovery & Kit Builder',
    date: '2025',
    domain: 'Beauty & Retail · Mobile Prototype',
    imageUrl: '/assets/design/makeup-after.webp',
    imageAlt: 'Makeup Kit mobile shade swatch discovery and custom kit builder preview',
    beforeAssetPath: '/assets/design/makeup-before.webp',
    afterAssetPath: '/assets/design/makeup-after.webp',
    beforeSummary: 'Initial flow: text-heavy product list requiring deep navigation before comparing compatible shades.',
    afterSummary: 'Hi-fi swatch cards: direct texture/shade selectors on catalog tiles feeding a live kit builder.',
    researchNotes: 'Placed visual shade swatches directly on category cards so shoppers compare tones and assemble bundles without deep screen switching.',
    wireframeNotes: 'Structured tactile shade swatches directly inside category browse cards feeding a guided bundle drawer.',
    finalUiNotes: 'Delivered clickable mobile Figma kit-builder prototype with instant shade pairing and live bundle totals.',
    figmaPrototypeUrl:
      'https://www.figma.com/proto/hFj5G21bA7GHBRvV81ZJVw/Untitled?node-id=20-48&p=f&t=WVlAf2Le33qI0H2U-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    problem:
      'Shoppers assembling multi-item beauty kits struggle to compare shades and bundle compatible items in a single mobile workflow.',
    userRequirements: [
      'Visual shade exploration and guided product discovery',
      'Custom kit assembly with clear bundle pricing and item pairing',
    ],
    designApproach:
      'Designed a tactile product-discovery flow centered on visual swatches, virtual shade matching concepts, and step-by-step custom kit building.',
    designDecisions: [
      'Placed shade swatches and product texture cues directly on category cards to reduce back-and-forth navigation.',
    ],
    outcome:
      'Delivered an interactive Figma prototype linked from the verified portfolio archive.',
    paletteTokens: ['#1F1721', '#FB7185', '#FFF5F7', '#881337'],
    screensPreview: [
      { title: 'Shade Swatch Discovery', detail: 'Direct color/shade preview on category cards' },
      { title: 'Custom Kit Builder', detail: 'Guided bundle selection with live kit summary' },
    ],
  },
];
