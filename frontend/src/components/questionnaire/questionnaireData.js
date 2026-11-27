import {
    Store,
    Users,
    Package,
    Target,
    Flag,
    Settings2,
    Cpu,
    Share2,
    UserCheck,
    Wallet,
    Sparkles,
    Utensils,
    Briefcase,
    GraduationCap,
    Wrench,
    ShoppingBag,
    Boxes,
    Rocket,
    TrendingUp,
    Building2,
    Award,
    Globe,
    ArrowLeftRight,
    ArrowRight,
    Smile,
    Plane,
    BookOpen,
    Gamepad2,
    ShieldCheck,
    Banknote,
    Zap,
    Heart,
    Shield,
    MoreHorizontal,
    Repeat,
    UserPlus,
    HelpCircle,
    Layers,
    CircleDollarSign,
    Eye,
    Megaphone,
    Sprout,
    CheckCircle2,
    Camera,
    Search,
    Volume2,
    User,
    Calendar,
    Swords,
    TrendingDown,
    RefreshCw,
    Clock,
    UserX,
    Headphones,
    ClipboardList,
    Receipt,
    FileText,
    MessageSquare,
    Bell,
    AlignLeft,
    Smartphone,
    FileEdit,
    ShoppingCart,
    Contact,
    Video,
    IndianRupee,
    Landmark,
    BarChart3,
    EyeOff,
    FlaskConical
} from "lucide-react";

// The 10 main categories from Figma overview screen
export const CATEGORIES = [
    {
        id: "business-basics",
        title: "Business Basics",
        subtitle: "Entity, founding date, team size",
        icon: Store,
        iconSvg: "/assets/app/questionnaire/icons/business-basics.svg",
        step: 1
    },
    {
        id: "customers",
        title: "Customers",
        subtitle: "Buyer personas, retention & churn",
        icon: Users,
        step: 2
    },
    {
        id: "products-services",
        title: "Products & Services",
        subtitle: "Offerings, pricing tiers, margins",
        icon: Package,
        step: 3
    },
    {
        id: "marketing-sales",
        title: "Marketing & Sales",
        subtitle: "Acquisition loops, CAC, outreach",
        icon: Target,
        step: 4
    },
    {
        id: "goals-metrics",
        title: "Goals & Metrics",
        subtitle: "What matters most to you",
        icon: Flag,
        step: 5
    },
    {
        id: "operations",
        title: "Operations",
        subtitle: "Supply, workflows, execution speed",
        icon: Settings2,
        step: 6
    },
    {
        id: "technology",
        title: "Technology",
        subtitle: "Tech stack, automations, API integrations",
        icon: Cpu,
        step: 7
    },
    {
        id: "tools-systems",
        title: "Tools & Systems",
        subtitle: "Apps, spreadsheets, databases",
        icon: Share2,
        step: 8
    },
    {
        id: "people",
        title: "People",
        subtitle: "Teams, roles & responsibilities",
        icon: UserCheck,
        step: 9
    },
    {
        id: "finance",
        title: "Finance",
        subtitle: "Runway, monthly burn, unit margins",
        icon: Wallet,
        step: 10
    }
];

// Module 1: Business Basics
export const businessTypes = [
    { id: "restaurant-cafe", title: "Restaurant / Café", subtitle: "Dining & Food", icon: Utensils },
    { id: "retail-boutique", title: "Retail / Boutique", subtitle: "Store & Goods", icon: Store },
    { id: "beauty-wellness", title: "Beauty / Wellness", subtitle: "Salons & Spa", icon: Sparkles },
    { id: "professional", title: "Professional", subtitle: "Advisory & Legal", icon: Briefcase },
    { id: "education", title: "Education", subtitle: "Tutoring & Courses", icon: GraduationCap },
    { id: "home-services", title: "Home Services", subtitle: "Trades & Repairs", icon: Wrench },
    { id: "ecommerce", title: "E-commerce", subtitle: "Online Brands", icon: ShoppingBag },
    { id: "other", title: "Other", subtitle: "Specialized Models", icon: Boxes },
];

export const stageOptions = [
    { id: "just-starting", title: "Just starting", subtitle: "Idea phase or under 1 year of operation", icon: Rocket },
    { id: "1-3-years", title: "1–3 years", badge: "Active", subtitle: "Early traction & established routine", icon: TrendingUp },
    { id: "3-10-years", title: "3–10 years", subtitle: "Growing business with steady customer base", icon: Building2 },
    { id: "10-plus-years", title: "10+ years", subtitle: "Mature enterprise & seasoned brand", icon: Award },
];

export const presenceOptions = [
    { id: "physical", title: "Physical Store", subtitle: "Brick-and-mortar location, dining room, retail shop, or studio", icon: Store },
    { id: "online", title: "Online Only", subtitle: "E-commerce store, digital services, delivery-only, or marketplace", icon: Globe },
    { id: "both", title: "Both (Hybrid / Omnichannel)", subtitle: "Physical storefront with online ordering, booking, or delivery", icon: ArrowLeftRight },
];

// Module 2: Customers
export const buyerTypes = [
    { id: "students", title: "Students", subtitle: "High schools, universities, campus crowds", icon: GraduationCap },
    { id: "working-professionals", title: "Working professionals", subtitle: "Corporate, tech, office commuters", icon: Briefcase },
    { id: "families", title: "Families", subtitle: "Parents with kids, multi-generation households", icon: Users },
    { id: "young-adults", title: "Young adults", subtitle: "Ages 18–25, trendsetters, social-first", icon: Smile },
    { id: "business-owners", title: "Business owners", subtitle: "Local merchants, corporate accounts, B2B buyers", icon: Store },
    { id: "tourists", title: "Tourists / Visitors", subtitle: "Travelers, weekend visitors, foot traffic", icon: Plane },
    { id: "other", title: "Other", subtitle: "Specialized or niche buyer segments", icon: Boxes },
];

export const ageGroupOptions = [
    { id: "under-18", title: "Under 18", subtitle: "Teens & school-age consumers", icon: BookOpen },
    { id: "18-24", title: "18–24", subtitle: "College students & early career starters", icon: Gamepad2 },
    { id: "25-34", title: "25–34", subtitle: "Core working adults, young professionals & parents", icon: TrendingUp },
    { id: "35-44", title: "35–44", subtitle: "Established careers, peak purchasing power", icon: Building2 },
    { id: "45-plus", title: "45+", subtitle: "Mature buyers, high-loyalty patrons", icon: ShieldCheck },
];

export const chooseReasons = [
    { id: "better-quality", title: "Better quality", subtitle: "Superior craft & ingredients", icon: Award },
    { id: "affordable-pricing", title: "Affordable pricing", subtitle: "Value-focused, competitive rates", icon: Banknote },
    { id: "unique-offerings", title: "Unique offerings", subtitle: "One-of-a-kind menu or products", icon: Sparkles },
    { id: "convenience", title: "Convenience", subtitle: "Fast service & easy ordering", icon: Zap },
    { id: "customer-service", title: "Customer service", subtitle: "Warm, attentive hospitality", icon: Heart },
    { id: "trust-reputation", title: "Trust & reputation", subtitle: "Reliability and reviews", icon: Shield },
    { id: "experience-vibe", title: "Experience & Vibe", subtitle: "Dining ambience & aesthetic", icon: Sparkles },
    { id: "other-advantage", title: "Other advantage", subtitle: "Distinct niche positioning", icon: MoreHorizontal },
];

export const retentionOptions = [
    { id: "high-repeat", title: "High Repeat Rate", subtitle: "Strong loyalty with recurring weekly or monthly visits", icon: Repeat },
    { id: "balanced-mix", title: "Balanced Mix", subtitle: "Healthy blend of first-timers and established regulars", icon: ArrowLeftRight },
    { id: "primarily-new", title: "Primarily New Buyers", subtitle: "High discovery and top-of-funnel acquisition, room for retention", icon: UserPlus },
    { id: "not-sure", title: "Not Sure Yet", subtitle: "Need customer tracking and analytics to measure return rate", icon: HelpCircle },
];

// Module 3: Products & Services
export const spendOptions = [
    { id: "under-500", title: "Under ₹500", subtitle: "Quick bite / single beverage / grab & go" },
    { id: "500-1000", title: "₹500 - ₹1000", badge: "BENCHMARK", subtitle: "Standard individual meal or combo" },
    { id: "1000-5000", title: "₹1000 - ₹5,000", subtitle: "Duo dining or generous family meal" },
    { id: "5000-plus", title: "₹5,000+", subtitle: "Large party, catering, or bulk order" }
];

export const profitOptions = [
    { id: "salmon-nigiri", title: "Signature Salmon Nigiri Box", subtitle: "High volume, ~65% estimated margin", icon: Utensils },
    { id: "tuna-roll", title: "Spicy Tuna Crunch Roll", subtitle: "Consistent margins, ~55% margin", icon: Layers },
    { id: "omakase-special", title: "Chef Omakase Lunch Special", subtitle: "Premium tier, ~72% estimated margin", icon: Award },
    { id: "not-sure", title: "Not sure", subtitle: "Need financial audit or recipe costing breakdown", icon: HelpCircle }
];

// Module 4: Marketing & Sales
export const adPerformanceOptions = [
    {
        id: "generated-more",
        title: "Generated more customers and sales",
        subtitle: "Clear positive ROI and direct conversion lift",
        icon: CircleDollarSign
    },
    {
        id: "increased-enquiries",
        title: "Increased enquiries but not conversions",
        subtitle: "High engagement or leads, but low closing rate",
        icon: HelpCircle
    },
    {
        id: "improved-awareness",
        title: "Improved brand awareness",
        subtitle: "Good visibility and recall, but direct sales were unmeasured",
        icon: Eye
    },
    {
        id: "didnt-generate-results",
        title: "Didn't generate expected results",
        subtitle: "High cost per lead, poor return, or negative ROI",
        icon: Zap
    },
    {
        id: "not-sure-measure",
        title: "Not sure how to measure performance",
        subtitle: "Lacked tracking pixels, analytics, or attribution setup",
        icon: HelpCircle
    }
];

export const paidAdsOptions = [
    {
        id: "yes",
        title: "Yes",
        subtitle: "I have run digital, social, local, or display ad campaigns",
        tag: "Historical data available",
        tagIcon: TrendingUp,
        icon: Megaphone
    },
    {
        id: "no",
        title: "No",
        subtitle: "All growth has been organic, word-of-mouth, or direct",
        tag: "Ready for baseline launch",
        tagIcon: CheckCircle2,
        icon: Sprout
    }
];

export const discoveryOptions = [
    { id: "instagram-facebook", title: "Instagram / Facebook", subtitle: "Meta social media", icon: Camera },
    { id: "google-search", title: "Google Search / Maps", subtitle: "Organic & SEO local", icon: Search },
    { id: "word-of-mouth", title: "Word of mouth", subtitle: "Direct advocacy", icon: Volume2 },
    { id: "referrals", title: "Referrals", subtitle: "Client programs", icon: Users },
    { id: "walk-ins", title: "Walk-ins", subtitle: "Physical storefront", icon: User },
    { id: "website", title: "Website", subtitle: "Direct domain traffic", icon: Globe },
    { id: "online-marketplaces", title: "Online Marketplaces", subtitle: "E-com channels", icon: ShoppingBag },
    { id: "paid-advertisements", title: "Paid Advertisements", subtitle: "PPC & sponsored", icon: Megaphone },
    { id: "other", title: "Other", subtitle: "Alternative or custom channels", icon: MoreHorizontal }
];

// Module 5: Goals & Metrics
export const businessGoalOptions = [
    {
        id: "get-more-customers",
        title: "Get more customers",
        subtitle: "Expand market reach and acquire first-time patrons",
        icon: UserPlus
    },
    {
        id: "increase-sales-revenue",
        title: "Increase sales and revenue",
        subtitle: "Maximize basket size, ticket values, and turnover",
        icon: TrendingUp
    },
    {
        id: "more-enquiries-bookings",
        title: "Generate more enquiries/ bookings",
        subtitle: "Drive high-intent appointment and consultation leads",
        icon: Calendar
    },
    {
        id: "improve-retention",
        title: "Improve customer retention",
        subtitle: "Boost repeat visits and customer lifetime value",
        icon: Repeat
    },
    {
        id: "build-brand-awareness",
        title: "Build brand awareness",
        subtitle: "Establish strong local reputation and recall",
        icon: Megaphone
    },
    {
        id: "launch-new-offering",
        title: "Launch a new product/ service",
        subtitle: "Bring innovative offerings to market successfully",
        icon: Rocket
    },
    {
        id: "expand-locations",
        title: "Expand to new locations",
        subtitle: "Open new branches, kitchens, or regional outlets",
        icon: Store
    },
    {
        id: "other-goal",
        title: "Other",
        subtitle: "Specific bespoke milestone or target",
        icon: MoreHorizontal
    }
];

export const businessChallengeOptions = [
    {
        id: "low-brand-awareness",
        title: "Low brand awareness",
        subtitle: "Prospective buyers don't know your business exists",
        icon: Eye
    },
    {
        id: "not-enough-customers",
        title: "Not enough customers",
        badge: "ACTIVE",
        subtitle: "Footfall or inbound visitor volume is below capacity",
        icon: UserX
    },
    {
        id: "high-competition",
        title: "High competition",
        subtitle: "Market crowded with alternative providers and price wars",
        icon: Swords
    },
    {
        id: "low-conversions",
        title: "Low conversions",
        subtitle: "Traffic visits but fails to buy, book, or transact",
        icon: TrendingDown
    },
    {
        id: "difficulty-retaining",
        title: "Difficulty retaining customers",
        subtitle: "High churn rate with too few repeat visits",
        icon: RefreshCw
    },
    {
        id: "limited-budget",
        title: "Limited marketing budget",
        subtitle: "Capital constraints restricting paid customer acquisition",
        icon: Wallet
    },
    {
        id: "lack-of-time",
        title: "Lack of time for marketing",
        subtitle: "Daily operational bandwidth leaves little room for outreach",
        icon: Clock
    },
    {
        id: "other-challenge",
        title: "Other challenge",
        subtitle: "Operational, supply chain, or staffing limitations",
        icon: MoreHorizontal
    }
];

// Module 6: Operations
export const operationsTimeOptions = [
    {
        id: "managing-customers",
        title: "Managing customers",
        subtitle: "Inquiries, customer support, and direct communication",
        icon: Headphones
    },
    {
        id: "marketing-promotions",
        title: "Marketing and promotions",
        subtitle: "Social posts, campaign creation, and outreach",
        icon: Megaphone
    },
    {
        id: "orders-bookings",
        title: "Managing orders and bookings",
        subtitle: "Fulfilling orders, scheduling tables, or appointment slots",
        icon: ClipboardList
    },
    {
        id: "inventory-stock",
        title: "Inventory and stock management",
        subtitle: "Tracking supplies, restocking, and vendor orders",
        icon: Boxes
    },
    {
        id: "accounting-finances",
        title: "Accounting and finances",
        subtitle: "Bookkeeping, invoicing, GST, and cash flow tracking",
        icon: Receipt
    },
    {
        id: "employee-management",
        title: "Employee management",
        subtitle: "Staff scheduling, payroll, training, and coordination",
        icon: UserCheck
    },
    {
        id: "other-operations",
        title: "Other",
        subtitle: "Bespoke administrative or supply bottlenecks",
        icon: MoreHorizontal
    }
];

export const automationSuggestions = [
    { label: "Invoice Generation", text: "Automatically generating invoices and GST-compliant receipts after every purchase.", icon: FileText },
    { label: "Customer Follow-ups", text: "Automatically sending WhatsApp order confirmations and post-visit review requests.", icon: MessageSquare },
    { label: "Inventory Alerts", text: "Real-time low stock detection and automated reorder alerts sent directly to suppliers.", icon: Bell },
    { label: "Shift Scheduling", text: "Automating weekly team shifts, absence coverage, and overtime tracking.", icon: Clock }
];

// Module 7: Technology
export const techComfortOptions = [
    {
        id: "beginner",
        title: "Beginner",
        subtitle: "I mostly manage things manually (spreadsheets, paper registers, pen and notebook)",
        icon: AlignLeft
    },
    {
        id: "somewhat-comfortable",
        title: "Somewhat comfortable",
        badge: "CURRENT",
        subtitle: "I use a few digital tools (basic POS, WhatsApp, social apps)",
        icon: Smartphone
    },
    {
        id: "very-comfortable",
        title: "Very comfortable",
        subtitle: "I regularly use technology to manage my business (cloud ERP, CRM, automated marketing, analytics)",
        icon: Rocket
    }
];

export const digitalPlatformOptions = [
    {
        id: "yes",
        title: "Yes",
        badge: "Connected Ecosystem",
        badgeColor: "purple",
        subtitle: "We use software platforms for sales, customer records, billing, or promotion.",
        includes: ["POS", "CRM", "Shopify", "WhatsApp Business", "Mailchimp"],
        icon: Share2
    },
    {
        id: "no",
        title: "No",
        badge: "Manual Workflow",
        badgeColor: "neutral",
        subtitle: "All customer interactions, sales records, and promotions are handled offline or manually.",
        icon: FileEdit
    }
];

// Module 8: Tools & Systems
export const toolsOptions = [
    {
        id: "whatsapp-business",
        title: "WhatsApp Business",
        subtitle: "Customer chat, orders, support",
        icon: MessageSquare
    },
    {
        id: "google-business",
        title: "Google Business Profile",
        subtitle: "Local search presence & maps",
        icon: Store
    },
    {
        id: "instagram",
        title: "Instagram",
        subtitle: "Meta social media & direct selling",
        icon: Camera
    },
    {
        id: "facebook",
        title: "Facebook",
        subtitle: "Meta community & page management",
        icon: Users
    },
    {
        id: "google-ads",
        title: "Google Ads",
        subtitle: "PPC search & local search ads",
        icon: Target
    },
    {
        id: "meta-ads",
        title: "Meta Ads Manager",
        subtitle: "Instagram & Facebook ad campaigns",
        icon: Megaphone
    },
    {
        id: "shopify-ecommerce",
        title: "Shopify / Other e-commerce",
        subtitle: "Online store & catalog checkout",
        icon: ShoppingCart
    },
    {
        id: "crm-software",
        title: "CRM software",
        subtitle: "HubSpot, Zoho, Salesforce, or lead tracker",
        icon: Contact
    },
    {
        id: "accounting-software",
        title: "Accounting software",
        subtitle: "Tally, QuickBooks, Zoho Books, invoicing",
        icon: Receipt
    },
    {
        id: "other-tools",
        title: "Other",
        subtitle: "Bespoke or alternative tools",
        icon: MoreHorizontal
    }
];

// Module 9: People
export const teamSizeOptions = [
    {
        id: "just-me",
        title: "Just me",
        subtitle: "Solo founder / independent operator",
        icon: User
    },
    {
        id: "2-5",
        title: "2–5",
        subtitle: "Small close-knit core team",
        icon: Users
    },
    {
        id: "6-10",
        title: "6–10",
        subtitle: "Growing team with emerging department leads",
        icon: Users
    },
    {
        id: "11-25",
        title: "11–25",
        subtitle: "Established workforce with structured management",
        icon: Contact
    },
    {
        id: "more-than-25",
        title: "More than 25",
        subtitle: "Multi-tiered organization with distributed teams",
        icon: Building2
    }
];

export const helpAreaOptions = [
    {
        id: "building-website",
        title: "Building a website",
        subtitle: "High-converting custom store, portfolio, or landing pages",
        icon: Globe
    },
    {
        id: "ads-marketing",
        title: "Google Ads / Meta Ads",
        subtitle: "High-ROI paid search, Instagram & Facebook campaigns",
        icon: Megaphone
    },
    {
        id: "social-media",
        title: "Social media marketing",
        subtitle: "Consistent organic presence, reels, and community engagement",
        icon: Share2
    },
    {
        id: "content-creation",
        title: "Content creation",
        subtitle: "Professional copywriting, visual photography, and video assets",
        icon: Video
    },
    {
        id: "sales",
        title: "Sales",
        subtitle: "Lead pipeline generation, conversionscripts, and B2B closing",
        icon: TrendingUp
    },
    {
        id: "daily-operations",
        title: "Daily operations",
        subtitle: "Automating recurring workflows, inventory, and order fulfillment",
        icon: Settings2
    },
    {
        id: "managing-employees",
        title: "Managing employees",
        subtitle: "Hiring, payroll alignment, role onboarding, and delegation SOPs",
        icon: UserCheck
    },
    {
        id: "other-help",
        title: "Other",
        subtitle: "Custom challenges or specialized industry advisory",
        icon: MoreHorizontal
    }
];

// Module 10: Finance
export const monthlyProfitOptions = [
    {
        id: "below-50k",
        title: "Below ₹50,000",
        subtitle: "Early-stage or break-even operations",
        icon: IndianRupee
    },
    {
        id: "50k-1lakh",
        title: "₹50,000–₹1 lakh",
        subtitle: "Steady baseline profitability",
        icon: ArrowRight
    },
    {
        id: "1-5-lakh",
        title: "₹1–5 lakh",
        badge: "CURRENT",
        subtitle: "Consistent growth with healthy operating margin",
        icon: TrendingUp
    },
    {
        id: "5-10-lakh",
        title: "₹5–10 lakh",
        subtitle: "Established profitability and reinvestment capacity",
        icon: Landmark
    },
    {
        id: "10-25-lakh",
        title: "₹10–25 lakh",
        subtitle: "High-volume operations with strong cash flow",
        icon: BarChart3
    },
    {
        id: "above-25-lakh",
        title: "Above ₹25 lakh",
        subtitle: "Enterprise-tier commercial profitability",
        icon: Building2
    },
    {
        id: "prefer-not-say",
        title: "Prefer not to say",
        subtitle: "Skip financial disclosure for now",
        icon: EyeOff
    }
];

export const marketingBudgetOptions = [
    {
        id: "below-2000",
        title: "Below ₹2,000",
        subtitle: "Lean experimental testing and micro-budget outreach",
        icon: FlaskConical
    },
    {
        id: "2000-5000",
        title: "₹2,000–₹5,000",
        subtitle: "Targeted local awareness and initial ad campaigns",
        icon: Megaphone
    },
    {
        id: "5000-10000",
        title: "₹5,000–₹10,000",
        badge: "RECOMMENDED",
        subtitle: "Balanced growth budget across social and search ads",
        icon: Sparkles
    },
    {
        id: "10000-25000",
        title: "₹10,000–₹25,000",
        subtitle: "Aggressive customer acquisition and conversion scaling",
        icon: Rocket
    },
    {
        id: "25000-plus",
        title: "₹25,000+",
        subtitle: "High-velocity omnichannel paid marketing campaigns",
        icon: Wallet
    },
    {
        id: "not-sure-yet",
        title: "Not sure yet",
        subtitle: "We will help determine your optimal budget during strategy setup",
        icon: HelpCircle
    }
];
