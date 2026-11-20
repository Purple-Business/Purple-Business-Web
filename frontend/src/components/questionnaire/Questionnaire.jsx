import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ChevronLeft,
    MoreVertical,
    ChevronRight,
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
    Check,
    ArrowRight,
    Sparkles,
    Smartphone,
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
    ArrowLeft,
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
    Star,
    Flame,
    Sliders,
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
    Bot,
    FileText,
    MessageSquare,
    Bell,
    AlignLeft,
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

// The 10 main categories from the Figma overview screen
const CATEGORIES = [
    {
        id: "business-basics",
        title: "Business Basics",
        subtitle: "Entity, founding date, team size",
        icon: Store,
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

// Tree graphic components for the winding trail roadmap
const TreeIcon = ({ className = "w-4 h-5" }) => (
    <svg viewBox="0 0 16 20" fill="none" className={className}>
        <path d="M8 2L13 9H10L14 15H2L6 9H3L8 2Z" fill="#588157" />
        <rect x="7" y="15" width="2" height="4" fill="#6B705C" rx="0.5" />
    </svg>
);

const TreeLight = ({ className = "w-3.5 h-4.5" }) => (
    <svg viewBox="0 0 16 20" fill="none" className={className}>
        <path d="M8 3L12 9H9.5L13 14H3L6.5 9H4L8 3Z" fill="#84A98C" />
        <rect x="7" y="14" width="2" height="4" fill="#7F5539" rx="0.5" />
    </svg>
);

export default function Questionnaire() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState(null);

    // Module 1: Business Basics multi-step state (1 to 4)
    const [businessBasicsStep, setBusinessBasicsStep] = useState(1);
    const [basicsData, setBasicsData] = useState({
        businessType: "",
        stage: "",
        description: "",
        presence: ""
    });

    // Module 2: Customers multi-step state (1 to 4)
    const [customersStep, setCustomersStep] = useState(1);
    const [customersData, setCustomersData] = useState({
        buyerType: "",
        ageGroup: "",
        reasons: [],
        retentionPattern: ""
    });

    // Module 3: Products & Services multi-step state (1 to 4)
    const [productsStep, setProductsStep] = useState(1);
    const [productsData, setProductsData] = useState({
        pricingMethod: "",
        bestseller1: "",
        bestseller2: "",
        bestseller3: "",
        minPrice: "",
        maxPrice: "",
        spendRange: "",
        profitableProducts: []
    });

    // Module 4: Marketing & Sales multi-step state (1 to 3)
    const [marketingStep, setMarketingStep] = useState(1);
    const [marketingData, setMarketingData] = useState({
        adPerformance: "",
        triedPaidAds: "",
        discoveryChannels: []
    });

    // Module 5: Goals & Metrics multi-step state (1 to 2)
    const [goalsStep, setGoalsStep] = useState(1);
    const [goalsData, setGoalsData] = useState({
        mainGoal: "",
        mainChallenge: ""
    });

    // Module 6: Operations multi-step state (1 to 2)
    const [operationsStep, setOperationsStep] = useState(1);
    const [operationsData, setOperationsData] = useState({
        timeConsumer: "",
        automationTask: ""
    });

    // Module 7: Technology multi-step state (1 to 2)
    const [technologyStep, setTechnologyStep] = useState(1);
    const [technologyData, setTechnologyData] = useState({
        comfortLevel: "",
        usePlatforms: ""
    });

    // Module 8: Tools & Systems multi-step state (Step 1 of 1)
    const [toolsStep, setToolsStep] = useState(1);
    const [toolsData, setToolsData] = useState({
        selectedTools: []
    });

    // Module 9: People multi-step state (1 to 2)
    const [peopleStep, setPeopleStep] = useState(1);
    const [peopleData, setPeopleData] = useState({
        teamSize: "",
        helpAreas: []
    });

    // Module 10: Finance multi-step state (1 to 2)
    const [financeStep, setFinanceStep] = useState(1);
    const [financeData, setFinanceData] = useState({
        monthlyProfit: "",
        marketingBudget: ""
    });

    const [completedMap, setCompletedMap] = useState({
        "business-basics": false,
        "customers": false,
        "products-services": false,
        "marketing-sales": false,
        "goals-metrics": false,
        "operations": false,
        "technology": false,
        "tools-systems": false,
        "people": false,
        "finance": false
    });

    const completedCount = Object.values(completedMap).filter(Boolean).length;
    const progressPercent = Math.round((completedCount / CATEGORIES.length) * 100);

    const handleCategoryClick = (cat) => {
        setActiveCategory(cat);
        if (cat.id === "business-basics") {
            setBusinessBasicsStep(1);
        } else if (cat.id === "customers") {
            setCustomersStep(1);
        } else if (cat.id === "products-services") {
            setProductsStep(1);
        } else if (cat.id === "marketing-sales") {
            setMarketingStep(1);
        } else if (cat.id === "goals-metrics") {
            setGoalsStep(1);
        } else if (cat.id === "operations") {
            setOperationsStep(1);
        } else if (cat.id === "technology") {
            setTechnologyStep(1);
        } else if (cat.id === "tools-systems") {
            setToolsStep(1);
        } else if (cat.id === "people") {
            setPeopleStep(1);
        } else if (cat.id === "finance") {
            setFinanceStep(1);
        }
    };

    const handleFinishBasics = () => {
        setCompletedMap(prev => ({ ...prev, "business-basics": true }));
        setActiveCategory(null);
        setBusinessBasicsStep(1);
    };

    const handleFinishCustomers = () => {
        setCompletedMap(prev => ({ ...prev, "customers": true }));
        setActiveCategory(null);
        setCustomersStep(1);
    };

    const handleFinishProducts = () => {
        setCompletedMap(prev => ({ ...prev, "products-services": true }));
        setActiveCategory(null);
        setProductsStep(1);
    };

    const handleFinishMarketing = () => {
        setCompletedMap(prev => ({ ...prev, "marketing-sales": true }));
        setActiveCategory(null);
        setMarketingStep(1);
    };

    const handleFinishGoals = () => {
        setCompletedMap(prev => ({ ...prev, "goals-metrics": true }));
        setActiveCategory(null);
        setGoalsStep(1);
    };

    const handleFinishOperations = () => {
        setCompletedMap(prev => ({ ...prev, "operations": true }));
        setActiveCategory(null);
        setOperationsStep(1);
    };

    const handleFinishTechnology = () => {
        setCompletedMap(prev => ({ ...prev, "technology": true }));
        setActiveCategory(null);
        setTechnologyStep(1);
    };

    const handleFinishTools = () => {
        setCompletedMap(prev => ({ ...prev, "tools-systems": true }));
        setActiveCategory(null);
        setToolsStep(1);
    };

    const handleFinishPeople = () => {
        setCompletedMap(prev => ({ ...prev, "people": true }));
        setActiveCategory(null);
        setPeopleStep(1);
    };

    const handleFinishFinance = () => {
        setCompletedMap(prev => ({ ...prev, "finance": true }));
        setActiveCategory(null);
        setFinanceStep(1);
    };

    const toggleHelpArea = (id) => {
        setPeopleData(prev => {
            const exists = prev.helpAreas.includes(id);
            if (exists) {
                return { ...prev, helpAreas: prev.helpAreas.filter(a => a !== id) };
            } else {
                return { ...prev, helpAreas: [...prev.helpAreas, id] };
            }
        });
    };

    const toggleTool = (id) => {
        setToolsData(prev => {
            const exists = prev.selectedTools.includes(id);
            if (exists) {
                return { ...prev, selectedTools: prev.selectedTools.filter(t => t !== id) };
            } else {
                return { ...prev, selectedTools: [...prev.selectedTools, id] };
            }
        });
    };

    const toggleDiscoveryChannel = (id) => {
        setMarketingData(prev => {
            const exists = prev.discoveryChannels.includes(id);
            if (exists) {
                return { ...prev, discoveryChannels: prev.discoveryChannels.filter(c => c !== id) };
            } else {
                return { ...prev, discoveryChannels: [...prev.discoveryChannels, id] };
            }
        });
    };

    const toggleReason = (id) => {
        setCustomersData(prev => {
            const exists = prev.reasons.includes(id);
            if (exists) {
                return { ...prev, reasons: prev.reasons.filter(r => r !== id) };
            } else {
                return { ...prev, reasons: [...prev.reasons, id] };
            }
        });
    };

    const toggleProfitableProduct = (id) => {
        setProductsData(prev => {
            const exists = prev.profitableProducts.includes(id);
            if (exists) {
                return { ...prev, profitableProducts: prev.profitableProducts.filter(r => r !== id) };
            } else {
                return { ...prev, profitableProducts: [...prev.profitableProducts, id] };
            }
        });
    };

    // -------------------------------------------------------------------------
    // Module 1 Data: Business Basics
    // -------------------------------------------------------------------------
    const businessTypes = [
        { id: "restaurant-cafe", title: "Restaurant / Café", subtitle: "Dining & Food", icon: Utensils },
        { id: "retail-boutique", title: "Retail / Boutique", subtitle: "Store & Goods", icon: Store },
        { id: "beauty-wellness", title: "Beauty / Wellness", subtitle: "Salons & Spa", icon: Sparkles },
        { id: "professional", title: "Professional", subtitle: "Advisory & Legal", icon: Briefcase },
        { id: "education", title: "Education", subtitle: "Tutoring & Courses", icon: GraduationCap },
        { id: "home-services", title: "Home Services", subtitle: "Trades & Repairs", icon: Wrench },
        { id: "ecommerce", title: "E-commerce", subtitle: "Online Brands", icon: ShoppingBag },
        { id: "other", title: "Other", subtitle: "Specialized Models", icon: Boxes },
    ];

    const stageOptions = [
        { id: "just-starting", title: "Just starting", subtitle: "Idea phase or under 1 year of operation", icon: Rocket },
        { id: "1-3-years", title: "1–3 years", badge: "Active", subtitle: "Early traction & established routine", icon: TrendingUp },
        { id: "3-10-years", title: "3–10 years", subtitle: "Growing business with steady customer base", icon: Building2 },
        { id: "10-plus-years", title: "10+ years", subtitle: "Mature enterprise & seasoned brand", icon: Award },
    ];

    const presenceOptions = [
        { id: "physical", title: "Physical Store", subtitle: "Brick-and-mortar location, dining room, retail shop, or studio", icon: Store },
        { id: "online", title: "Online Only", subtitle: "E-commerce store, digital services, delivery-only, or marketplace", icon: Globe },
        { id: "both", title: "Both (Hybrid / Omnichannel)", subtitle: "Physical storefront with online ordering, booking, or delivery", icon: ArrowLeftRight },
    ];

    // -------------------------------------------------------------------------
    // Module 2 Data: Customers
    // -------------------------------------------------------------------------
    const buyerTypes = [
        { id: "students", title: "Students", subtitle: "High schools, universities, campus crowds", icon: GraduationCap },
        { id: "working-professionals", title: "Working professionals", subtitle: "Corporate, tech, office commuters", icon: Briefcase },
        { id: "families", title: "Families", subtitle: "Parents with kids, multi-generation households", icon: Users },
        { id: "young-adults", title: "Young adults", subtitle: "Ages 18–25, trendsetters, social-first", icon: Smile },
        { id: "business-owners", title: "Business owners", subtitle: "Local merchants, corporate accounts, B2B buyers", icon: Store },
        { id: "tourists", title: "Tourists / Visitors", subtitle: "Travelers, weekend visitors, foot traffic", icon: Plane },
        { id: "other", title: "Other", subtitle: "Specialized or niche buyer segments", icon: Boxes },
    ];

    const ageGroupOptions = [
        { id: "under-18", title: "Under 18", subtitle: "Teens & school-age consumers", icon: BookOpen },
        { id: "18-24", title: "18–24", subtitle: "College students & early career starters", icon: Gamepad2 },
        { id: "25-34", title: "25–34", subtitle: "Core working adults, young professionals & parents", icon: TrendingUp },
        { id: "35-44", title: "35–44", subtitle: "Established careers, peak purchasing power", icon: Building2 },
        { id: "45-plus", title: "45+", subtitle: "Mature buyers, high-loyalty patrons", icon: ShieldCheck },
    ];

    const chooseReasons = [
        { id: "better-quality", title: "Better quality", subtitle: "Superior craft & ingredients", icon: Award },
        { id: "affordable-pricing", title: "Affordable pricing", subtitle: "Value-focused, competitive rates", icon: Banknote },
        { id: "unique-offerings", title: "Unique offerings", subtitle: "One-of-a-kind menu or products", icon: Sparkles },
        { id: "convenience", title: "Convenience", subtitle: "Fast service & easy ordering", icon: Zap },
        { id: "customer-service", title: "Customer service", subtitle: "Warm, attentive hospitality", icon: Heart },
        { id: "trust-reputation", title: "Trust & reputation", subtitle: "Reliability and reviews", icon: Shield },
        { id: "experience-vibe", title: "Experience & Vibe", subtitle: "Dining ambience & aesthetic", icon: Sparkles },
        { id: "other-advantage", title: "Other advantage", subtitle: "Distinct niche positioning", icon: MoreHorizontal },
    ];

    const retentionOptions = [
        { id: "high-repeat", title: "High Repeat Rate", subtitle: "Strong loyalty with recurring weekly or monthly visits", icon: Repeat },
        { id: "balanced-mix", title: "Balanced Mix", subtitle: "Healthy blend of first-timers and established regulars", icon: ArrowLeftRight },
        { id: "primarily-new", title: "Primarily New Buyers", subtitle: "High discovery and top-of-funnel acquisition, room for retention", icon: UserPlus },
        { id: "not-sure", title: "Not Sure Yet", subtitle: "Need customer tracking and analytics to measure return rate", icon: HelpCircle },
    ];

    // -------------------------------------------------------------------------
    // Module 3 Data: Product & Services (from new screenshot)
    // -------------------------------------------------------------------------
    const spendOptions = [
        { id: "under-500", title: "Under ₹500", subtitle: "Quick bite / single beverage / grab & go" },
        { id: "500-1000", title: "₹500 - ₹1000", badge: "BENCHMARK", subtitle: "Standard individual meal or combo" },
        { id: "1000-5000", title: "₹1000 - ₹5,000", subtitle: "Duo dining or generous family meal" },
        { id: "5000-plus", title: "₹5,000+", subtitle: "Large party, catering, or bulk order" }
    ];

    const profitOptions = [
        { id: "salmon-nigiri", title: "Signature Salmon Nigiri Box", subtitle: "High volume, ~65% estimated margin", icon: Utensils },
        { id: "tuna-roll", title: "Spicy Tuna Crunch Roll", subtitle: "Consistent margins, ~55% margin", icon: Layers },
        { id: "omakase-special", title: "Chef Omakase Lunch Special", subtitle: "Premium tier, ~72% estimated margin", icon: Award },
        { id: "not-sure", title: "Not sure", subtitle: "Need financial audit or recipe costing breakdown", icon: HelpCircle }
    ];

    // -------------------------------------------------------------------------
    // Module 4 Data: Marketing & Sales (from latest screenshot)
    // -------------------------------------------------------------------------
    const adPerformanceOptions = [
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

    const paidAdsOptions = [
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

    const discoveryOptions = [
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

    // -------------------------------------------------------------------------
    // Module 5 Data: Goals & Metrics (from latest screenshot)
    // -------------------------------------------------------------------------
    const businessGoalOptions = [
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

    const businessChallengeOptions = [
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

    // -------------------------------------------------------------------------
    // Module 6 Data: Operations (from latest screenshot)
    // -------------------------------------------------------------------------
    const operationsTimeOptions = [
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

    const automationSuggestions = [
        { label: "Invoice Generation", text: "Automatically generating invoices and GST-compliant receipts after every purchase.", icon: FileText },
        { label: "Customer Follow-ups", text: "Automatically sending WhatsApp order confirmations and post-visit review requests.", icon: MessageSquare },
        { label: "Inventory Alerts", text: "Real-time low stock detection and automated reorder alerts sent directly to suppliers.", icon: Bell },
        { label: "Shift Scheduling", text: "Automating weekly team shifts, absence coverage, and overtime tracking.", icon: Clock }
    ];

    // -------------------------------------------------------------------------
    // Module 7 Data: Technology (from latest screenshot)
    // -------------------------------------------------------------------------
    const techComfortOptions = [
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

    const digitalPlatformOptions = [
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

    // -------------------------------------------------------------------------
    // Module 8 Data: Tools & Systems (from latest screenshot)
    // -------------------------------------------------------------------------
    const toolsOptions = [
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

    // -------------------------------------------------------------------------
    // Module 9 Data: People (from latest screenshot)
    // -------------------------------------------------------------------------
    const teamSizeOptions = [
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

    const helpAreaOptions = [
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

    // -------------------------------------------------------------------------
    // Module 10 Data: Finance (from latest screenshot)
    // -------------------------------------------------------------------------
    const monthlyProfitOptions = [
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

    const marketingBudgetOptions = [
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

    return (
        <div className="min-h-screen bg-[#F6F5F2] text-[#0B0812] font-body flex flex-col items-center">
            {/* Top Bar */}
            <div className="w-full bg-white border-b border-neutral-200/80 px-4 sm:px-8 py-3 flex items-center justify-between text-xs sm:text-sm">
                <button
                    onClick={() => {
                        if (activeCategory) setActiveCategory(null);
                        else navigate("/");
                    }}
                    className="flex items-center gap-1.5 text-neutral-600 hover:text-black font-semibold transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" /> {activeCategory ? "Back to Modules" : "Back to Home"}
                </button>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600 font-medium bg-neutral-100/80 px-3 py-1.5 rounded-full">
                    <span className="inline-block w-2 h-2 rounded-full bg-purple-600"></span>
                    <span>Progress: <strong className="text-neutral-900">{progressPercent}%</strong></span>
                </div>
            </div>

            {/* Container */}
            <div className="w-full py-6 sm:py-10 px-4 sm:px-6 flex justify-center max-w-4xl">
                <div className="w-full bg-white rounded-3xl shadow-sm border border-neutral-200/70 p-6 sm:p-10">

                    {/* ========================================================================= */}
                    {/* SCENARIO A: 1. BUSINESS BASICS STEP-BY-STEP (1 to 4)                     */}
                    {/* ========================================================================= */}
                    {activeCategory && activeCategory.id === "business-basics" ? (
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (businessBasicsStep > 1) {
                                            setBusinessBasicsStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        1. Business Basics
                                    </h2>
                                </div>
                            </div>

                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {businessBasicsStep} of 4
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2, 3, 4].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= businessBasicsStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Step 1 of 4 */}
                            {businessBasicsStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What type of business do you own?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the category that best describes your operations
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pb-6">
                                            {businessTypes.map((item) => {
                                                const isSelected = basicsData.businessType === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setBasicsData(prev => ({ ...prev, businessType: item.id }))}
                                                        className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[105px] ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between">
                                                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                                isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                            }`}>
                                                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                            </div>
                                                        </div>
                                                        <div className="mt-3">
                                                            <h4 className={`text-xs sm:text-sm font-bold truncate ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                {item.title}
                                                            </h4>
                                                            <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setBusinessBasicsStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Step 2 of 4 */}
                            {businessBasicsStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How long have you been running it?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Choose the stage that matches your business journey
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {stageOptions.map((item) => {
                                                const isSelected = basicsData.stage === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setBasicsData(prev => ({ ...prev, stage: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                        {item.title}
                                                                    </h4>
                                                                    {item.badge && (
                                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                                            {item.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setBusinessBasicsStep(3)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Step 3 of 4 */}
                            {businessBasicsStep === 3 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Tell us briefly about your business.
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                What products or services do you offer? Keep it brief and focused.
                                            </p>
                                        </div>

                                        <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
                                            <div className="flex items-center gap-2 text-xs font-bold text-neutral-700">
                                                <Store className="w-4 h-4 text-purple-600" />
                                                <span>Business Offerings & Summary</span>
                                            </div>
                                            <textarea
                                                rows={4}
                                                maxLength={140}
                                                value={basicsData.description}
                                                onChange={(e) => setBasicsData(prev => ({ ...prev, description: e.target.value }))}
                                                placeholder="e.g., We serve fresh handcrafted sushi, poke bowls, and Japanese artisanal teas for dine-in, takeout, and corporate catering."
                                                className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
                                            />
                                            <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px] text-neutral-400">
                                                <span>Keep it to 1–2 sentences. This helps tailor your business insights.</span>
                                                <span className="font-medium text-neutral-500">{basicsData.description.length}/140</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setBusinessBasicsStep(4)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Step 4 of 4 */}
                            {businessBasicsStep === 4 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Where does your business operate?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Choose your primary sales presence and fulfillment channels
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {presenceOptions.map((item) => {
                                                const isSelected = basicsData.presence === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setBasicsData(prev => ({ ...prev, presence: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={handleFinishBasics}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Complete & Save</span>
                                            <Check className="w-4 h-4 stroke-[3]" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "customers" ? (
                        /* ========================================================================= */
                        /* SCENARIO B: 2. CUSTOMERS STEP-BY-STEP (1 to 4)                           */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (customersStep > 1) {
                                            setCustomersStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        2. Customers
                                    </h2>
                                </div>
                            </div>

                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {customersStep} of 4
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2, 3, 4].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= customersStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Customers Step 1 of 4 */}
                            {customersStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Who buys from you the most?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the group that represents the core of your orders.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {buyerTypes.map((item) => {
                                                const isSelected = customersData.buyerType === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setCustomersData(prev => ({ ...prev, buyerType: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setCustomersStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Customers Step 2 of 4 */}
                            {customersStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What age group do most of your customers belong to?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Define the geographic reach of your customer base.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {ageGroupOptions.map((item) => {
                                                const isSelected = customersData.ageGroup === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setCustomersData(prev => ({ ...prev, ageGroup: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setCustomersStep(3)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Customers Step 3 of 4 (Multi) */}
                            {customersStep === 3 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Why do customers choose you over competitors?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select all that apply to highlight your edge.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pb-6">
                                            {chooseReasons.map((item) => {
                                                const isSelected = customersData.reasons.includes(item.id);
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => toggleReason(item.id)}
                                                        className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[110px] ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between">
                                                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                                isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                            }`}>
                                                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                            </div>
                                                        </div>
                                                        <div className="mt-3">
                                                            <h4 className={`text-xs sm:text-sm font-bold truncate ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                {item.title}
                                                            </h4>
                                                            <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setCustomersStep(4)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Customers Step 4 of 4 */}
                            {customersStep === 4 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Do most customers return to your business?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the retention pattern that best reflects your customer lifecycle.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {retentionOptions.map((item) => {
                                                const isSelected = customersData.retentionPattern === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setCustomersData(prev => ({ ...prev, retentionPattern: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={handleFinishCustomers}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Complete & Save</span>
                                            <Check className="w-4 h-4 stroke-[3]" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "products-services" ? (
                        /* ========================================================================= */
                        /* SCENARIO C: 3. PRODUCT & SERVICES STEP-BY-STEP (1 to 4)                  */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (productsStep > 1) {
                                            setProductsStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        3. Product & Services
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {productsStep} of 4
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2, 3, 4].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= productsStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ------------------------------------------------------------- */}
                            {/* PRODUCT & SERVICES STEP 1: Top three bestselling products    */}
                            {/* ------------------------------------------------------------- */}
                            {productsStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What are your top three bestselling products or services?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Tell us which offerings drive the highest volume of sales or customer demand.
                                            </p>
                                        </div>

                                        {/* 3 Bestseller Input Cards */}
                                        <div className="space-y-4 pb-6">
                                            {/* Item 1 */}
                                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="font-semibold text-neutral-500">1 &nbsp;Primary Bestseller</span>
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 tracking-wider">
                                                        HIGHEST DEMAND
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                                    <Star className="w-4 h-4 text-purple-600 flex-shrink-0 fill-purple-600" />
                                                    <input
                                                        type="text"
                                                        value={productsData.bestseller1}
                                                        onChange={(e) => setProductsData(prev => ({ ...prev, bestseller1: e.target.value }))}
                                                        placeholder="e.g. Signature Salmon Nigiri Box"
                                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                                    />
                                                </div>
                                            </div>

                                            {/* Item 2 */}
                                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="font-semibold text-neutral-500">2 &nbsp;Second Bestseller</span>
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-600 tracking-wider">
                                                        VOLUME DRIVER
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                                    <Flame className="w-4 h-4 text-purple-600 flex-shrink-0" />
                                                    <input
                                                        type="text"
                                                        value={productsData.bestseller2}
                                                        onChange={(e) => setProductsData(prev => ({ ...prev, bestseller2: e.target.value }))}
                                                        placeholder="e.g. Spicy Tuna Crunch Roll"
                                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                                    />
                                                </div>
                                            </div>

                                            {/* Item 3 */}
                                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="font-semibold text-neutral-500">3 &nbsp;Third Bestseller</span>
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-600 tracking-wider">
                                                        HIGH CONVERSION
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                                    <TrendingUp className="w-4 h-4 text-purple-600 flex-shrink-0" />
                                                    <input
                                                        type="text"
                                                        value={productsData.bestseller3}
                                                        onChange={(e) => setProductsData(prev => ({ ...prev, bestseller3: e.target.value }))}
                                                        placeholder="e.g. Chef Omakase Lunch Special"
                                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setProductsStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ------------------------------------------------------------- */}
                            {/* PRODUCT & SERVICES STEP 2: Price range of these products     */}
                            {/* ------------------------------------------------------------- */}
                            {productsStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What is the approximate price range of these products or services?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Provide the typical price bracket or set individual prices for your key offerings.
                                            </p>
                                        </div>

                                        <div className="space-y-4 pb-6">
                                            {/* Card 1: Typical Price Bracket */}
                                            <div
                                                onClick={() => setProductsData(prev => ({ ...prev, pricingMethod: "bracket" }))}
                                                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                                                    productsData.pricingMethod === "bracket"
                                                        ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                        : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                                            productsData.pricingMethod === "bracket" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                                                        }`}>
                                                            <Sliders className="w-4 h-4" />
                                                        </div>
                                                        <div>
                                                            <h4 className={`text-sm font-bold ${productsData.pricingMethod === "bracket" ? "text-purple-950" : "text-ink"}`}>
                                                                Typical Price Bracket
                                                            </h4>
                                                            <p className="text-xs text-neutral-500">Estimated baseline range across all standard orders</p>
                                                        </div>
                                                    </div>
                                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                        productsData.pricingMethod === "bracket" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                    }`}>
                                                        {productsData.pricingMethod === "bracket" && <Check className="w-3 h-3 stroke-[3]" />}
                                                    </div>
                                                </div>

                                                <div className="space-y-3 pt-2">
                                                    <div>
                                                        <label className="text-xs font-semibold text-neutral-700">Minimum Price</label>
                                                        <div className="mt-1 flex items-center px-3 py-2 rounded-xl border border-neutral-200 bg-white">
                                                            <span className="text-sm font-bold text-neutral-700 mr-2">₹</span>
                                                            <input
                                                                type="text"
                                                                value={productsData.minPrice}
                                                                onChange={(e) => setProductsData(prev => ({ ...prev, minPrice: e.target.value, pricingMethod: "bracket" }))}
                                                                placeholder="350"
                                                                className="w-full text-sm font-semibold outline-none bg-transparent text-ink"
                                                            />
                                                        </div>
                                                        <p className="text-[11px] text-neutral-400 mt-1">Entry tier or baseline service</p>
                                                    </div>

                                                    <div>
                                                        <label className="text-xs font-semibold text-neutral-700">Maximum Price</label>
                                                        <div className="mt-1 flex items-center px-3 py-2 rounded-xl border border-neutral-200 bg-white">
                                                            <span className="text-sm font-bold text-neutral-700 mr-2">₹</span>
                                                            <input
                                                                type="text"
                                                                value={productsData.maxPrice}
                                                                onChange={(e) => setProductsData(prev => ({ ...prev, maxPrice: e.target.value, pricingMethod: "bracket" }))}
                                                                placeholder="1,200"
                                                                className="w-full text-sm font-semibold outline-none bg-transparent text-ink"
                                                            />
                                                        </div>
                                                        <p className="text-[11px] text-neutral-400 mt-1">Premium bespoke offering</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Card 2: Key Offerings Breakdown */}
                                            <div
                                                onClick={() => setProductsData(prev => ({ ...prev, pricingMethod: "breakdown" }))}
                                                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                                                    productsData.pricingMethod === "breakdown"
                                                        ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                        : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                                            productsData.pricingMethod === "breakdown" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                                                        }`}>
                                                            <Store className="w-4 h-4" />
                                                        </div>
                                                        <div>
                                                            <h4 className={`text-sm font-bold ${productsData.pricingMethod === "breakdown" ? "text-purple-950" : "text-ink"}`}>
                                                                Key Offerings Breakdown
                                                            </h4>
                                                            <p className="text-xs text-neutral-400">Customized prices for identified top 3 catalog items</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                            3 Items
                                                        </span>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            productsData.pricingMethod === "breakdown" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {productsData.pricingMethod === "breakdown" && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-2 pt-2 text-xs">
                                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                                        <div>
                                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">01</span>
                                                            <span className="font-semibold text-ink">Standard Core Product</span>
                                                            <p className="text-[10px] text-neutral-400 ml-4">Standard customer variant</p>
                                                        </div>
                                                        <span className="font-bold text-sm text-ink">₹ 450</span>
                                                    </div>
                                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                                        <div>
                                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">02</span>
                                                            <span className="font-semibold text-ink">Enhanced / Bundled Plan</span>
                                                            <p className="text-[10px] text-neutral-400 ml-4">Includes priority support</p>
                                                        </div>
                                                        <span className="font-bold text-sm text-ink">₹ 650</span>
                                                    </div>
                                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                                        <div>
                                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">03</span>
                                                            <span className="font-semibold text-ink">Full-Suite Retainer / Pack</span>
                                                            <p className="text-[10px] text-neutral-400 ml-4">Comprehensive deployment tier</p>
                                                        </div>
                                                        <span className="font-bold text-sm text-ink">₹ 1,100</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setProductsStep(3)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ------------------------------------------------------------- */}
                            {/* PRODUCT & SERVICES STEP 3: Spend per order                    */}
                            {/* ------------------------------------------------------------- */}
                            {productsStep === 3 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How much does a customer usually spend per order?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the typical spend range per order or visit.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {spendOptions.map((item) => {
                                                const isSelected = productsData.spendRange === item.id;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setProductsData(prev => ({ ...prev, spendRange: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <h4 className={`text-sm sm:text-base font-bold ${isSelected ? "text-purple-950" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                {item.badge && (
                                                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#4338CA] text-white tracking-wider">
                                                                        {item.badge}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-xs text-neutral-400 mt-0.5">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>

                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setProductsStep(4)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ------------------------------------------------------------- */}
                            {/* PRODUCT & SERVICES STEP 4: Generate the most profit (Multi)   */}
                            {/* ------------------------------------------------------------- */}
                            {productsStep === 4 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Which products or services generate the most profit?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the offerings that deliver your highest net margin percentage.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {profitOptions.map((item) => {
                                                const isSelected = productsData.profitableProducts.includes(item.id);
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => toggleProfitableProduct(item.id)}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={handleFinishProducts}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Complete & Save</span>
                                            <Check className="w-4 h-4 stroke-[3]" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "marketing-sales" ? (
                        /* ========================================================================= */
                        /* SCENARIO D: 4. MARKETING & SALES STEP-BY-STEP (1 to 3)                    */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (marketingStep > 1) {
                                            setMarketingStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        4. Marketing & Sales
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 3 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {marketingStep} of 3
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2, 3].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= marketingStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* MARKETING STEP 1 OF 3: How did your advertising perform?          */}
                            {/* ----------------------------------------------------------------- */}
                            {marketingStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How did your advertising perform?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the outcome that best reflects your past campaign return on investment.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {adPerformanceOptions.map((item) => {
                                                const isSelected = marketingData.adPerformance === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setMarketingData(prev => ({ ...prev, adPerformance: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setMarketingStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* MARKETING STEP 2 OF 3: Have you tried paid advertising before?     */}
                            {/* ----------------------------------------------------------------- */}
                            {marketingStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Have you tried paid advertising before?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select whether you have run ads on social media, Google, print, or local channels.
                                            </p>
                                        </div>

                                        <div className="space-y-4 pb-6">
                                            {paidAdsOptions.map((item) => {
                                                const isSelected = marketingData.triedPaidAds === item.id;
                                                const ItemIcon = item.icon;
                                                const TagIcon = item.tagIcon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setMarketingData(prev => ({ ...prev, triedPaidAds: item.id }))}
                                                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-start gap-4">
                                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mt-0.5 ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-5 h-5 stroke-[2]" />
                                                            </div>
                                                            <div className="space-y-1.5">
                                                                <h4 className={`text-base font-bold ${isSelected ? "text-purple-950" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                                                                    {item.subtitle}
                                                                </p>
                                                                <div className="flex items-center gap-1.5 pt-1">
                                                                    <TagIcon className={`w-3.5 h-3.5 ${isSelected ? "text-purple-600" : "text-neutral-400"}`} />
                                                                    <span className={`text-[11px] font-medium ${isSelected ? "text-purple-700" : "text-neutral-500"}`}>
                                                                        {item.tag}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={() => setMarketingStep(3)}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* MARKETING STEP 3 OF 3: How do customers usually discover you?     */}
                            {/* ----------------------------------------------------------------- */}
                            {marketingStep === 3 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How do customers usually discover your business?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select all channels that drive customer traffic and awareness.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 pb-6">
                                            {discoveryOptions.map((item) => {
                                                const isSelected = marketingData.discoveryChannels.includes(item.id);
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => toggleDiscoveryChannel(item.id)}
                                                        className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[110px] ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between">
                                                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            {isSelected && (
                                                                <div className="w-5 h-5 rounded-full flex items-center justify-center border border-purple-600 bg-purple-600 text-white transition-all">
                                                                    <Check className="w-3 h-3 stroke-[3]" />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="mt-3">
                                                            <h4 className={`text-xs sm:text-sm font-bold truncate ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                {item.title}
                                                            </h4>
                                                            <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-end">
                                        <button
                                            onClick={handleFinishMarketing}
                                            className="w-full sm:w-auto min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "goals-metrics" ? (
                        /* ========================================================================= */
                        /* SCENARIO E: 5. GOALS & METRICS STEP-BY-STEP (1 to 2)                      */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (goalsStep > 1) {
                                            setGoalsStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        5. Goals & Metrics
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 2 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {goalsStep} of 2
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= goalsStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* GOALS STEP 1 OF 2: What is your biggest business goal right now? */}
                            {/* ----------------------------------------------------------------- */}
                            {goalsStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What is your biggest business goal right now?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select your main strategic priority to align your growth roadmap.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {businessGoalOptions.map((item) => {
                                                const isSelected = goalsData.mainGoal === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setGoalsData(prev => ({ ...prev, mainGoal: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setGoalsStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* GOALS STEP 2 OF 2: What is the biggest challenge holding back?    */}
                            {/* ----------------------------------------------------------------- */}
                            {goalsStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What is the biggest challenge holding your business back?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Identify the critical friction point slowing your current momentum.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {businessChallengeOptions.map((item) => {
                                                const isSelected = goalsData.mainChallenge === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setGoalsData(prev => ({ ...prev, mainChallenge: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                        {item.title}
                                                                    </h4>
                                                                    {item.badge && (
                                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                                            {item.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setGoalsStep(1)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleFinishGoals}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "operations" ? (
                        /* ========================================================================= */
                        /* SCENARIO F: 6. OPERATIONS STEP-BY-STEP (1 to 2)                           */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (operationsStep > 1) {
                                            setOperationsStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        6. Operations
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 2 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {operationsStep} of 2
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= operationsStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* OPERATIONS STEP 1 OF 2: Which part takes up most of your time?    */}
                            {/* ----------------------------------------------------------------- */}
                            {operationsStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Which part of running your business takes up most of your time?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the operational area that consumes the largest share of your daily hours.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {operationsTimeOptions.map((item) => {
                                                const isSelected = operationsData.timeConsumer === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setOperationsData(prev => ({ ...prev, timeConsumer: item.id }))}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setOperationsStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* OPERATIONS STEP 2 OF 2: What is one task you wish you could ...   */}
                            {/* ----------------------------------------------------------------- */}
                            {operationsStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                What is one task you wish you could automate or make easier?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Describe the repetitive chore or friction point you want solved with automated workflows.
                                            </p>
                                        </div>

                                        {/* Automation Input Card */}
                                        <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
                                            <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
                                                <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                                                    <Bot className="w-3.5 h-3.5" />
                                                </div>
                                                <span>Automation Opportunity</span>
                                            </div>
                                            <div className="p-3 rounded-xl bg-purple-50/20 border border-purple-100/80">
                                                <textarea
                                                    rows={4}
                                                    maxLength={200}
                                                    value={operationsData.automationTask}
                                                    onChange={(e) => setOperationsData(prev => ({ ...prev, automationTask: e.target.value }))}
                                                    placeholder="e.g., Automatically sending WhatsApp order confirmations and syncing daily inventory with vendor restocking alerts..."
                                                    className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
                                                />
                                            </div>
                                            <div className="flex items-center justify-between pt-1 text-[11px] text-neutral-400">
                                                <span>Keep it to 1–2 sentences. Our AI maps this to playbooks.</span>
                                                <span className="font-medium text-neutral-500">{operationsData.automationTask.length}/200</span>
                                            </div>
                                        </div>

                                        {/* Quick Suggestions Chips */}
                                        <div className="pt-6 pb-2">
                                            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2.5">
                                                Tap Quick Suggestions
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {automationSuggestions.map((sug, idx) => {
                                                    const SugIcon = sug.icon;
                                                    const isCurrent = operationsData.automationTask === sug.text;
                                                    return (
                                                        <button
                                                            key={idx}
                                                            type="button"
                                                            onClick={() => setOperationsData(prev => ({ ...prev, automationTask: sug.text }))}
                                                            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                                                                isCurrent
                                                                    ? "border-purple-600 bg-purple-100/70 text-purple-950 font-semibold shadow-xs"
                                                                    : "border-neutral-200 hover:border-purple-300 bg-purple-50/40 text-neutral-700 hover:bg-purple-50"
                                                            }`}
                                                        >
                                                            <SugIcon className="w-3.5 h-3.5 text-purple-600" />
                                                            <span>{sug.label}</span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setOperationsStep(1)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleFinishOperations}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "technology" ? (
                        /* ========================================================================= */
                        /* SCENARIO G: 7. TECHNOLOGY STEP-BY-STEP (1 to 2)                           */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (technologyStep > 1) {
                                            setTechnologyStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        7. Technology
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 2 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {technologyStep} of 2
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= technologyStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* TECHNOLOGY STEP 1 OF 2: How comfortable using digital tools?      */}
                            {/* ----------------------------------------------------------------- */}
                            {technologyStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How comfortable are you using digital tools to manage your business?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the option that best describes your team's familiarity with modern software.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {techComfortOptions.map((item) => {
                                                const isSelected = technologyData.comfortLevel === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setTechnologyData(prev => ({ ...prev, comfortLevel: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                        {item.title}
                                                                    </h4>
                                                                    {item.badge && (
                                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                                            {item.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-neutral-400 mt-0.5 max-w-md">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setTechnologyStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* TECHNOLOGY STEP 2 OF 2: Currently use any digital platforms?      */}
                            {/* ----------------------------------------------------------------- */}
                            {technologyStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Do you currently use any digital platforms to manage sales, customers or marketing?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Indicate whether you operate active software systems for commerce, CRM, or outreach.
                                            </p>
                                        </div>

                                        <div className="space-y-4 pb-6">
                                            {digitalPlatformOptions.map((item) => {
                                                const isSelected = technologyData.usePlatforms === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setTechnologyData(prev => ({ ...prev, usePlatforms: item.id }))}
                                                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex items-start gap-3.5">
                                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                                                    isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                                }`}>
                                                                    <ItemIcon className="w-5 h-5 stroke-[2]" />
                                                                </div>
                                                                <div>
                                                                    <div className="flex items-center gap-2">
                                                                        <h4 className={`text-base font-bold ${isSelected ? "text-purple-950" : "text-ink"}`}>
                                                                            {item.title}
                                                                        </h4>
                                                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                                                            item.badgeColor === "purple"
                                                                                ? "bg-purple-100 text-purple-700"
                                                                                : "bg-neutral-100 text-neutral-700"
                                                                        }`}>
                                                                            {item.badge}
                                                                        </span>
                                                                    </div>
                                                                    <p className="text-xs text-neutral-500 mt-1 max-w-md leading-relaxed">
                                                                        {item.subtitle}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                                isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                            }`}>
                                                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                            </div>
                                                        </div>

                                                        {item.includes && (
                                                            <div className="mt-4 pt-3 border-t border-neutral-100/80 flex flex-wrap items-center gap-2">
                                                                <span className="text-[10px] font-bold text-neutral-400 tracking-wider">
                                                                    INCLUDES:
                                                                </span>
                                                                {item.includes.map((tool, idx) => (
                                                                    <span
                                                                        key={idx}
                                                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-neutral-100 text-neutral-700 border border-neutral-200/60"
                                                                    >
                                                                        {tool}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setTechnologyStep(1)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleFinishTechnology}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "tools-systems" ? (
                        /* ========================================================================= */
                        /* SCENARIO H: 8. TOOLS & SYSTEMS (Step 1 of 1)                              */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => setActiveCategory(null)}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        8. Tools & Systems
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: Step 1 of 1 */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step 1 of 1
                                </p>
                                <div className="max-w-xs mx-auto">
                                    <div className="h-1.5 w-full rounded-full bg-neutral-900 transition-all duration-300" />
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* TOOLS STEP 1 OF 1: Which apps or platforms do you currently use?  */}
                            {/* ----------------------------------------------------------------- */}
                            <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                <div>
                                    <div className="text-center mb-6">
                                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                            Which apps or platforms do you currently use for your business?
                                        </h3>
                                        <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                            Select all apps, tools, and platforms that form your daily operational stack.
                                        </p>
                                    </div>

                                    <div className="space-y-3 pb-6">
                                        {toolsOptions.map((item) => {
                                            const isSelected = toolsData.selectedTools.includes(item.id);
                                            const ItemIcon = item.icon;

                                            return (
                                                <div
                                                    key={item.id}
                                                    onClick={() => toggleTool(item.id)}
                                                    className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                        isSelected
                                                            ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                            : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-3.5">
                                                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                            isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                        }`}>
                                                            <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                        </div>
                                                        <div>
                                                            <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                {item.title}
                                                            </h4>
                                                            <p className="text-xs text-neutral-400 mt-0.5">
                                                                {item.subtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                        isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                    }`}>
                                                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                    <button
                                        onClick={() => setActiveCategory(null)}
                                        className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handleFinishTools}
                                        className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                    >
                                        <span>Next</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : activeCategory && activeCategory.id === "people" ? (
                        /* ========================================================================= */
                        /* SCENARIO I: 9. PEOPLE STEP-BY-STEP (1 to 2)                               */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (peopleStep > 1) {
                                            setPeopleStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        9. People
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 2 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {peopleStep} of 2
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= peopleStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* PEOPLE STEP 1 OF 2: How many people work in your business?        */}
                            {/* ----------------------------------------------------------------- */}
                            {peopleStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How many people work in your business, including yourself?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select your current headcount to help us tailor operational benchmarks and workflow delegation.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {teamSizeOptions.map((item) => {
                                                const isSelected = peopleData.teamSize === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setPeopleData(prev => ({ ...prev, teamSize: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setPeopleStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* PEOPLE STEP 2 OF 2: Where do you need the most help? (Multi)      */}
                            {/* ----------------------------------------------------------------- */}
                            {peopleStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Where do you need the most help?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select the primary operational or marketing areas where external expertise will drive the greatest impact.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {helpAreaOptions.map((item) => {
                                                const isSelected = peopleData.helpAreas.includes(item.id);
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => toggleHelpArea(item.id)}
                                                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setPeopleStep(1)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleFinishPeople}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : activeCategory && activeCategory.id === "finance" ? (
                        /* ========================================================================= */
                        /* SCENARIO J: 10. FINANCE STEP-BY-STEP (1 to 2)                             */
                        /* ========================================================================= */
                        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
                            {/* Header */}
                            <div className="relative flex items-center justify-center pt-2 pb-4">
                                <button
                                    onClick={() => {
                                        if (financeStep > 1) {
                                            setFinanceStep(prev => prev - 1);
                                        } else {
                                            setActiveCategory(null);
                                        }
                                    }}
                                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                                    aria-label="Back"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                                </button>
                                <div className="text-center">
                                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                                        10. Finance
                                    </h2>
                                </div>
                            </div>

                            {/* Stepper indicator: 2 steps */}
                            <div className="pt-2 pb-6 text-center">
                                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                                    Step {financeStep} of 2
                                </p>
                                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                                    {[1, 2].map((step) => (
                                        <div
                                            key={step}
                                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                                step <= financeStep ? "bg-neutral-900" : "bg-purple-100"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------- */}
                            {/* FINANCE STEP 1 OF 2: Monthly profit generation                    */}
                            {/* ----------------------------------------------------------------- */}
                            {financeStep === 1 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                Approximately how much profit does your business generate monthly?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Select your average monthly net earnings to help us calibrate realistic ROI expectations and growth trajectories.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {monthlyProfitOptions.map((item) => {
                                                const isSelected = financeData.monthlyProfit === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setFinanceData(prev => ({ ...prev, monthlyProfit: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                        {item.title}
                                                                    </h4>
                                                                    {item.badge && (
                                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                                            {item.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setActiveCategory(null)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={() => setFinanceStep(2)}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ----------------------------------------------------------------- */}
                            {/* FINANCE STEP 2 OF 2: Marketing spend allocation                   */}
                            {/* ----------------------------------------------------------------- */}
                            {financeStep === 2 && (
                                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                                    <div>
                                        <div className="text-center mb-6">
                                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                                How much would you be comfortable spending on marketing each month?
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                                Set your targeted monthly allocation for paid campaigns, creative production, and outreach initiatives.
                                            </p>
                                        </div>

                                        <div className="space-y-3 pb-6">
                                            {marketingBudgetOptions.map((item) => {
                                                const isSelected = financeData.marketingBudget === item.id;
                                                const ItemIcon = item.icon;

                                                return (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setFinanceData(prev => ({ ...prev, marketingBudget: item.id }))}
                                                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                                            isSelected
                                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-3.5">
                                                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                            }`}>
                                                                <ItemIcon className="w-4 h-4 stroke-[2]" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    <h4 className={`text-sm font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                                                                        {item.title}
                                                                    </h4>
                                                                    {item.badge && (
                                                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                                                            {item.badge}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <p className="text-xs text-neutral-400 mt-0.5">
                                                                    {item.subtitle}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                                        }`}>
                                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
                                        <button
                                            onClick={() => setFinanceStep(1)}
                                            className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                                            style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            Back
                                        </button>
                                        <button
                                            onClick={handleFinishFinance}
                                            className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                                            style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
                                        >
                                            <span>Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* ========================================================================= */
                        /* SCENARIO D: MAIN QUESTIONNAIRE 10-MODULE DASHBOARD                        */
                        /* ========================================================================= */
                        <>
                            {/* Mobile App Bar Header */}
                            <div className="px-5 pt-6 pb-2 flex items-center justify-between border-b border-neutral-100">
                                <button
                                    onClick={() => navigate("/")}
                                    className="w-10 h-10 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-800 transition-colors"
                                    aria-label="Back"
                                >
                                    <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                                </button>
                                <h1 className="font-display font-bold text-lg sm:text-xl text-[#0B0812] tracking-tight">
                                    Questionnaire
                                </h1>
                                <button
                                    className="w-10 h-10 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-800 transition-colors"
                                    aria-label="Options"
                                >
                                    <MoreVertical className="w-4 h-4 stroke-[2.2]" />
                                </button>
                            </div>

                            {/* Winding Milestones Roadmap Trail (Visual Header) */}
                            <div className="relative w-full h-36 sm:h-44 px-4 sm:px-6 pt-3 overflow-hidden select-none">
                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 500 130">
                                    <path
                                        d="M 10 105 C 80 100, 120 75, 180 72 C 240 68, 280 60, 340 45 C 400 30, 440 20, 490 12"
                                        fill="none"
                                        stroke="#EDE9FE"
                                        strokeWidth="36"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 10 105 C 80 100, 120 75, 180 72 C 240 68, 280 60, 340 45 C 400 30, 440 20, 490 12"
                                        fill="none"
                                        stroke="#DDD6FE"
                                        strokeWidth="16"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 10 105 C 80 100, 120 75, 180 72 C 240 68, 280 60, 340 45 C 400 30, 440 20, 490 12"
                                        fill="none"
                                        stroke="#C4B5FD"
                                        strokeWidth="2.5"
                                        strokeDasharray="6 6"
                                        strokeLinecap="round"
                                    />
                                </svg>

                                <div className="absolute left-[6%] top-[60%]">
                                    <TreeIcon className="w-4 h-6 opacity-90 drop-shadow-sm" />
                                </div>
                                <div className="absolute left-[44%] top-[45%]">
                                    <TreeLight className="w-3.5 h-5 opacity-90 drop-shadow-sm" />
                                </div>
                                <div className="absolute left-[62%] top-[55%]">
                                    <TreeIcon className="w-4 h-6 opacity-90 drop-shadow-sm" />
                                </div>

                                <div className="relative z-10 w-full h-full flex items-center justify-between px-3 sm:px-8">
                                    <div className="flex flex-col items-center translate-y-7">
                                        <span className="text-xs font-bold text-purple-600 mb-1">1</span>
                                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#6366F1] flex items-center justify-center text-white shadow-sm ring-4 ring-white">
                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center translate-y-2">
                                        <span className="text-xs font-bold text-purple-600 mb-1">2</span>
                                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#6366F1] flex items-center justify-center text-white shadow-sm ring-4 ring-white">
                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center -translate-y-3">
                                        <span className="text-xs font-bold text-purple-600 mb-1">3</span>
                                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#6366F1] flex items-center justify-center text-white shadow-sm ring-4 ring-white">
                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center -translate-y-8">
                                        <span className="text-xs font-bold text-purple-600 mb-1">4</span>
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border-[3.5px] border-[#6366F1] flex items-center justify-center shadow-md ring-4 ring-purple-100">
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]/30 animate-ping"></div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-center -translate-y-12">
                                        <span className="text-xs font-bold text-neutral-400 mb-1">5</span>
                                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white border-2 border-neutral-300/80 flex items-center justify-center text-neutral-300 ring-2 ring-white">
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Headline and Intro Copy */}
                            <div className="px-5 sm:px-6 pt-2 pb-6">
                                <h2 className="font-display font-bold text-[28px] sm:text-[34px] text-[#0B0812] tracking-[-0.03em] leading-[1.18]">
                                    Let's understand your<br className="hidden sm:inline" /> business from the inside.
                                </h2>
                                <p className="mt-2 text-[14px] sm:text-[15px] text-neutral-500 font-medium leading-relaxed max-w-xl">
                                    We'll ask a few questions to map your processes, people, tools and goals.
                                </p>
                            </div>

                            {/* 10 Assessment Modules Grid */}
                            <div className="px-4 sm:px-6 pb-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 justify-items-center max-w-[730px] mx-auto">
                                {CATEGORIES.map((cat) => {
                                    const IconComponent = cat.icon;
                                    const isDone = completedMap[cat.id];

                                    return (
                                        <div
                                            key={cat.id}
                                            onClick={() => handleCategoryClick(cat)}
                                            className={`group flex items-center justify-between w-full max-w-[350px] h-[68px] p-[14px] rounded-[12px] border border-solid transition-all duration-200 cursor-pointer opacity-100 ${
                                                isDone
                                                    ? "border-emerald-200/80 bg-emerald-50/20 hover:border-emerald-300 hover:shadow-sm"
                                                    : "border-neutral-150 bg-white hover:border-purple-400 hover:shadow-md"
                                            }`}
                                            style={{
                                                width: "350px",
                                                maxWidth: "100%",
                                                height: "68px",
                                                borderRadius: "12px",
                                                borderWidth: "1px",
                                                padding: "14px",
                                                justifyContent: "space-between",
                                                opacity: 1
                                            }}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                                    isDone
                                                        ? "bg-emerald-100 text-emerald-700"
                                                        : "bg-[#EEF0FF] text-[#6366F1] group-hover:bg-[#E0E4FF]"
                                                }`}>
                                                    <IconComponent className="w-5 h-5 stroke-[2]" />
                                                </div>

                                                <div className="truncate min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-display font-bold text-[14px] text-[#0B0812] tracking-tight truncate leading-tight">
                                                            {cat.title}
                                                        </h3>
                                                        {isDone && (
                                                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                                                Done
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-[11px] text-neutral-400 group-hover:text-neutral-500 font-normal truncate mt-0.5 leading-tight">
                                                        {cat.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="w-7 h-7 rounded-full bg-neutral-100/70 group-hover:bg-purple-50 flex items-center justify-center text-neutral-400 group-hover:text-purple-600 transition-colors flex-shrink-0 ml-2">
                                                <ChevronRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Bottom Action Footer for Web */}
                            <div className="px-5 sm:px-6 pt-4 pb-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div className="text-xs text-neutral-500">
                                    Completed <strong>{completedCount}</strong> of <strong>{CATEGORIES.length}</strong> modules
                                </div>
                                <button
                                    onClick={() => handleCategoryClick(CATEGORIES[0])}
                                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-sm"
                                >
                                    <span>Start Business Basics</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
}
