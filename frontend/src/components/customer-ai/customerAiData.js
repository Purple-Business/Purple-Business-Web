const CUSTOMER_AI_ASSETS_BASE = `${process.env.PUBLIC_URL || ""}/assets/app/customer-ai`;

export const CUSTOMER_AI_STORAGE_KEY = "purple_business_customer_ai_state";

export const CUSTOMER_AI_BRAND_LOGOS = {
  purpleLogoSrc: `${process.env.PUBLIC_URL || ""}/assets/brand/logo-dark.png`,
  purpleLogoAlt: "Purple Business",
  merchantLogoSrc: `${process.env.PUBLIC_URL || ""}/assets/app/business/showcase/kairo-sushi-logo.svg`,
  merchantName: "Kairo Sushi",
  googleIconSrc: `${process.env.PUBLIC_URL || ""}/assets/app/business/google-profile/gbp-google-icon.svg`,
  metaEmblemSrc: `${process.env.PUBLIC_URL || ""}/assets/app/business/integrations/meta-emblem.svg`,
};

export const CUSTOMER_AI_TEST_IDS = {
  page: "customer-ai-page",
  header: "customer-ai-header",
  title: "customer-ai-title",
  metricsStrip: "customer-ai-metrics-strip",
  personaCard: "customer-ai-persona-card",
  personaEditBtn: "customer-ai-edit-target-btn",
  chatCtaBtn: "customer-ai-chat-cta-btn",
  tabToggle: "customer-ai-tab-toggle",
  tabExperience: "customer-ai-tab-experience",
  tabAbout: "customer-ai-tab-about",
  experienceTab: "customer-ai-experience-tab",
  aboutTab: "customer-ai-about-tab",
  aboutEditBtn: "customer-ai-about-edit-btn",
  createModal: "customer-ai-create-modal",
  createNameInput: "customer-ai-create-name-input",
  createContinueBtn: "customer-ai-create-continue-btn",
  chatModal: "customer-ai-chat-modal",
  chatInput: "customer-ai-chat-input",
  chatSendBtn: "customer-ai-chat-send-btn",
  chatMessages: "customer-ai-chat-messages",
  actionModal: "customer-ai-action-modal",
  actionInput: "customer-ai-action-input",
  actionSaveBtn: "customer-ai-action-save-btn",
};

export const CUSTOMER_AI_AVATARS = [
  {
    id: "claire",
    label: "Claire",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/avatar-claire.svg`,
    alt: "Customer AI avatar Claire",
  },
  {
    id: "maya",
    label: "Maya",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/avatar-maya.svg`,
    alt: "Customer AI avatar Maya",
  },
  {
    id: "aarav",
    label: "Aarav",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/avatar-aarav.svg`,
    alt: "Customer AI avatar Aarav",
  },
];

export const CUSTOMER_AI_TABS = [
  { id: "experience", label: "Customer Experience" },
  { id: "about", label: "About Customer" },
];

export const CUSTOMER_AI_METRICS = [
  {
    id: "total-customers",
    label: "Total Customers",
    value: "24,000",
    bgClass: "bg-[#FAF6F2]",
  },
  {
    id: "daily-customers",
    label: "Daily Customers",
    value: "10",
    bgClass: "bg-[#F4F7FC]",
  },
  {
    id: "monthly-customers",
    label: "Monthly Customers",
    value: "241",
    bgClass: "bg-[#F2FAF5]",
  },
];

export const CUSTOMER_AI_INITIAL_PROFILE = {
  isCreated: false,
  name: "Maya",
  avatarId: "maya",
  targetSummary: "16–30 year old foodies in Hyderabad",
  ageRange: "16–30 years",
  location: "Hyderabad (GSM Mall & Hi-Tech City)",
  interests: ["Japanese food & sushi", "Instagram reels", "Weekend hangouts", "New cafes"],
  behaviorNote: "Discovers restaurants through short viral videos and checks Google ratings before visiting with friends.",
};

export const CUSTOMER_AI_INITIAL_STAGES = [
  {
    id: "stage-discovery",
    stageLabel: "Stage 1",
    title: "Business Discovery",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/stage-discovery.svg`,
    imageAlt: "Customer discovering Kairo Sushi on social media and search",
    steps: [
      {
        id: "step-01",
        number: "01",
        timeLabel: "10:00 AM",
        title: "Sees Kairo Sushi",
        description:
          "Notices a 12s crunchy dragon roll viral review and gets curious about food aesthetics.",
        channels: [
          { id: "ch-ig", type: "instagram", label: "@kairo.sushi" },
          { id: "ch-fb", type: "facebook", label: "facebook.com/kairo.sushi" },
          { id: "ch-meta", type: "meta", label: "Meta Ads · Local Foodies Reel" },
        ],
        score: { value: 2, max: 10 },
        actionType: "improve",
        actionLabel: "Improve",
        note: "",
      },
      {
        id: "step-02",
        number: "02",
        timeLabel: "10:02 AM • Intent",
        title: "Searches Kairo Sushi on Maps",
        description:
          "Checks distance to GSM Mall, current dine-in rating (4.6★), and opening timings.",
        googleRating: { rating: "4.6", reviewCount: "1,280 reviews" },
        score: { value: 2, max: 10 },
        actionType: "improve",
        actionLabel: "Improve",
        note: "",
      },
    ],
  },
  {
    id: "stage-store",
    stageLabel: "Stage 2",
    title: "Store Experience",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/stage-store.svg`,
    imageAlt: "Customer arriving at Kairo Sushi storefront in the mall",
    steps: [
      {
        id: "step-03",
        number: "03",
        timeLabel: "11:30 AM",
        title: "Arrives at GSM Mall 3rd Floor",
        description:
          "Navigates the food court crowd with a group of 3 friends and spots the Kairo neon sign.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
    ],
  },
  {
    id: "stage-order",
    stageLabel: "Stage 3",
    title: "Order Experience",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/stage-order.svg`,
    imageAlt: "Customer browsing the menu and placing an order at the counter",
    steps: [
      {
        id: "step-04",
        number: "04",
        timeLabel: "12:15 PM",
        title: "Browses Visual Menu & Orders",
        description:
          "Compares signature rolls and combo platters at the counter; asks staff for spice recommendations.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
      {
        id: "step-05",
        number: "05",
        timeLabel: "12:25 PM",
        title: "Waits 20 Minutes for Fresh Order",
        description:
          "Experiences an unguided wait during rush hour with frequent menu re-checking and phone scrolling.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
    ],
  },
  {
    id: "stage-dining",
    stageLabel: "Stage 4",
    title: "Dining Experience",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/stage-dining.svg`,
    imageAlt: "Customer enjoying sushi dining experience with friends",
    steps: [
      {
        id: "step-06",
        number: "06",
        timeLabel: "12:45 PM",
        title: "Receives Food & Dines with Friends",
        description:
          "Platters arrive on wooden boats with crisp presentation; group captures photos before tasting.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
      {
        id: "step-07",
        number: "07",
        timeLabel: "1:10 PM",
        title: "Shares Table Highlights",
        description:
          "Praises freshness and dipping sauces, creating a natural moment for dessert upsell or loyalty signup.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
    ],
    highlights: [
      {
        id: "highlight-games",
        title: "Board Games & Quick-Play Zone",
        description:
          "Customers engage in quick tabletop Uno & mini wooden Jenga at table #42, turning idle wait time into lively group interaction.",
        badgeText: "Wait -40%",
        variant: "mint",
      },
      {
        id: "highlight-robot",
        eyebrow: "Delight Spike 98%",
        title: "Cute Robot Server Delivery",
        description:
          "Autonomous cat-eared food bot glides to table #42 with a glowing LED face and upbeat jingle as fresh tempura arrives.",
        variant: "amber",
      },
    ],
  },
  {
    id: "stage-post-visit",
    stageLabel: "Stage 5",
    title: "Post Visit",
    imageSrc: `${CUSTOMER_AI_ASSETS_BASE}/stage-post-visit.svg`,
    imageAlt: "Customer leaving a review and sharing Kairo Sushi online after visiting",
    steps: [
      {
        id: "step-08",
        number: "08",
        timeLabel: "1:45 PM",
        title: "Posts Story & Tags Location",
        description:
          "Uploads a quick sushi platter boomerang to Instagram Stories and tags @kairo.sushi from the table.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
      {
        id: "step-09",
        number: "09",
        timeLabel: "6:30 PM",
        title: "Leaves Review & Plans Next Visit",
        description:
          "Submits a 5-star Google review after receiving a friendly WhatsApp thank-you note and 10% comeback perk.",
        actionType: "modify",
        actionLabel: "Modify",
        note: "",
      },
    ],
  },
];

export const CUSTOMER_AI_INITIAL_MESSAGES = [
  {
    id: "msg-welcome",
    role: "assistant",
    text: "Hey! I'm your Customer AI persona. Ask me what catches my attention, why I'd visit, or what would make me come back.",
  },
];

export const CUSTOMER_AI_CHAT_SUGGESTIONS = [
  "Why did you pick Kairo Sushi?",
  "What bothered you during the wait?",
  "What would make you revisit?",
];
