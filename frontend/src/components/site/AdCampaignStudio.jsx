import { useMemo, useState } from "react";
import {
    ArrowLeft,
    Bell,
    Check,
    ChevronRight,
    Clock,
    Eye,
    FileText,
    Pause,
    Play,
    Phone,
    Plus,
    RefreshCw,
    Scissors,
    ShieldCheck,
    Sliders,
    Sparkles,
    Sun,
    Target,
    TrendingUp,
    Users,
    Zap,
} from "lucide-react";
import { toast } from "sonner";

const SAMPLE_NOTE = "Sample data. No ad account is connected yet, so nothing is spent or changed.";

const CAMPAIGNS = [
    {
        id: "q4",
        name: "Q4 Sale Campaign",
        platform: "Google Ads",
        status: "Live",
        meta: "Search & PMax · 2 days ago",
        spend: "₹14,250",
        clicks: "1,840",
        roas: "4.2x",
        detail: {
            revenue: "₹2,48,000",
            revenueDelta: "+28%",
            spend: "₹32,000",
            budget: "₹50,000",
            spentPercent: 64,
            profit: "₹1,18,000",
            profitDelta: "+30%",
            customers: "420",
            customersDelta: "+35%",
        },
    },
    {
        id: "lookalike",
        name: "Lookalike Audience Test",
        platform: "Meta Ads",
        status: "Live",
        meta: "Advantage+ · 4 days ago",
        spend: "₹8,600",
        clicks: "920",
        roas: "3.1x",
        detail: {
            revenue: "₹96,000",
            revenueDelta: "+18%",
            spend: "₹18,000",
            budget: "₹30,000",
            spentPercent: 60,
            profit: "₹41,000",
            profitDelta: "+12%",
            customers: "236",
            customersDelta: "+21%",
        },
    },
    {
        id: "video",
        name: "Video Ad Variations",
        platform: "YouTube & Reels",
        status: "Paused",
        meta: "15s, 30s and 60s cuts · 2 days ago",
        spend: "₹5,100",
        clicks: "640",
        roas: "2.8x",
        detail: {
            revenue: "₹54,000",
            revenueDelta: "+9%",
            spend: "₹9,400",
            budget: "₹20,000",
            spentPercent: 47,
            profit: "₹22,000",
            profitDelta: "+6%",
            customers: "118",
            customersDelta: "+11%",
        },
    },
];

const ACCOUNTS = [
    { id: "google", name: "Google Ads", state: "Active", meta: "Account ID · 928 374 2815" },
    { id: "meta", name: "Meta", state: "Limited", meta: "No payment method" },
    { id: "amazon", name: "Amazon Ads", state: "Limited", meta: "Not connected" },
    { id: "unidash", name: "Unidash Lite", state: "Limited", meta: "Not connected" },
];

const BENCHMARK = {
    label: "F&B / Gourmet Dining",
    meta: "Hyderabad based",
    stats: [
        { label: "Avg CPC", value: "₹7.7", tag: "15% lower" },
        { label: "CTR", value: "3.4%", tag: "Above avg" },
        { label: "Conv. Rate", value: "4.8%", tag: "Top 10%" },
    ],
};

const OPTIMIZATIONS = [
    { title: "Hack the Ad Relevance Score", copy: "Improve CTR, ad relevance and landing page quality.", icon: Target },
    { title: "Narrow targeting to reduce competition", copy: "Go niche. Lower CPC and higher intent.", icon: Sliders },
    { title: "Exclude overlapping interests", copy: "Remove audience overlap and save up to 12% budget.", icon: Scissors },
    { title: "Use lookalike audiences", copy: "Reach new people similar to your best customers.", icon: Users },
    { title: "Schedule ads at low-competition hours", copy: "Show your ads when others are not bidding.", icon: Clock },
    { title: "Refresh creatives weekly", copy: "Avoid ad fatigue and keep CTR high.", icon: RefreshCw },
    { title: "Leverage retargeting", copy: "Bring back visitors who did not convert.", icon: Zap },
    { title: "Retarget video viewers", copy: "Target people who watched your ads.", icon: Play },
    { title: "Use bid cap or cost cap for stability", copy: "Control spend while you scale results.", icon: ShieldCheck },
    { title: "Optimise the landing page for conversion", copy: "Turn more clicks into customers.", icon: TrendingUp },
];

const INSIGHTS = [
    { icon: Eye, value: "4,382", label: "people saw KOH-LA" },
    { icon: Users, value: "171", label: "were interested enough to visit" },
    { icon: FileText, value: "14", label: "explored the consultation page" },
    { icon: Phone, value: "3", label: "booked a 15-minute call" },
];

const RULE_GROUPS = [
    {
        id: "high",
        label: "High impact",
        tag: "High impact",
        rules: [
            {
                id: "keywords",
                title: "Pause underperforming keywords",
                copy: "Pause keywords with CTR < 1.5%, Low CTR < 1% in 7 days.",
            },
            {
                id: "drop",
                title: "Notify about key metric drops",
                copy: "Alert when a key metric drops more than 20% in 7 days.",
            },
            {
                id: "lowvalue",
                title: "Low-value campaigns",
                copy: "Pause campaigns with CPA > ₹20 and conversions < 5.",
            },
        ],
    },
    {
        id: "cost",
        label: "Cost saving",
        tag: "Cost saving",
        rules: [
            {
                id: "bids",
                title: "Increase bids on high performers",
                copy: "Increase bids by 15% for keywords with ROAS > 3.",
            },
            {
                id: "trim",
                title: "Reduce spend on low click-through",
                copy: "Trim 10% budget from ad groups with CTR < 0.5%.",
            },
        ],
    },
    {
        id: "performance",
        label: "Performance",
        tag: "Performance",
        rules: [
            {
                id: "match",
                title: "Expand match types for top keywords",
                copy: "Add phrase and broad match where ROAS is above 2.5x.",
            },
            {
                id: "landing",
                title: "Test a shorter landing page",
                copy: "Cut the landing page to two steps and measure again.",
            },
            {
                id: "creative",
                title: "Refresh creative every 14 days",
                copy: "Rotate two new creatives when frequency passes 2.5.",
            },
        ],
    },
];

const ALL_RULES = RULE_GROUPS.flatMap((group) => group.rules);

const STRATEGIES = [
    { id: "drops", title: "Notify about key metric drops", copy: "Get alerted when important metrics drop.", category: "Launch", icon: Bell },
    { id: "under", title: "Optimise performance against underperforming keywords", copy: "Refine bids and match types for weak keywords.", category: "Optimize", icon: Sliders },
    { id: "scale", title: "Scale campaigns", copy: "Increase budget for high performers.", category: "Launch", icon: TrendingUp },
    { id: "chop", title: "Chopping block", copy: "Pause inefficient keywords and placements.", category: "Optimize", icon: Scissors },
    { id: "day", title: "Day parting", copy: "Run ads at optimal times only.", category: "Optimize", icon: Sun },
    { id: "keep", title: "Keep it comin'", copy: "Increase bids for top converting keywords.", category: "Create", icon: Zap },
    { id: "cap", title: "Bid guardrail", copy: "Cap bids at your target cost per action.", category: "Create", icon: ShieldCheck },
    { id: "fresh", title: "Fresh creative", copy: "Swap creatives before ad fatigue sets in.", category: "Create", icon: RefreshCw },
];

const STRATEGY_TABS = ["All", "Launch", "Optimize", "Create"];

const cardClass = "rounded-[1.5rem] border border-neutral-200/80 bg-white p-5 sm:rounded-[1.75rem] sm:p-6";

const Label = ({ children }) => (
    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">{children}</span>
);

const BackButton = ({ onClick, children }) => (
    <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-ink"
    >
        <ArrowLeft className="h-4 w-4" /> {children}
    </button>
);

const PageHeading = ({ title, copy, badge }) => (
    <div className="mt-4">
        <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">{title}</h1>
            {badge && (
                <span className="rounded-full bg-paper px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                    {badge}
                </span>
            )}
        </div>
        {copy && <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-500">{copy}</p>}
    </div>
);

const SampleNote = () => (
    <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
        <Sparkles className="mt-0.5 h-4 w-4 flex-none text-ink" />
        <p className="text-xs leading-relaxed text-neutral-600">{SAMPLE_NOTE}</p>
    </div>
);

export function AdCampaignStudio({ onOpenLaunch }) {
    const [view, setView] = useState("studio");
    const [campaignId, setCampaignId] = useState(CAMPAIGNS[0].id);
    const [selected, setSelected] = useState([]);
    const [pickedRules, setPickedRules] = useState(["drop", "lowvalue", "trim"]);
    const [ruleTab, setRuleTab] = useState("All");
    const [strategyTab, setStrategyTab] = useState("All");
    const [strategyId, setStrategyId] = useState(null);

    const campaign = CAMPAIGNS.find((item) => item.id === campaignId) || CAMPAIGNS[0];

    const openCampaign = (id) => {
        setCampaignId(id);
        setView("campaign");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const go = (next) => {
        setView(next);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleRule = (id) =>
        setPickedRules((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));

    const toggleOptimization = (title) =>
        setSelected((current) => (current.includes(title) ? current.filter((item) => item !== title) : [...current, title]));

    const visibleGroups = useMemo(() => {
        if (ruleTab === "All") return RULE_GROUPS;
        if (ruleTab === "High impact") return RULE_GROUPS.filter((group) => group.tag === "High impact");
        if (ruleTab === "Cost saving") return RULE_GROUPS.filter((group) => group.tag === "Cost saving");
        return RULE_GROUPS.filter((group) => group.tag === "Performance");
    }, [ruleTab]);

    const visibleStrategies = useMemo(
        () => (strategyTab === "All" ? STRATEGIES : STRATEGIES.filter((item) => item.category === strategyTab)),
        [strategyTab]
    );

    const pickedStrategy = STRATEGIES.find((item) => item.id === strategyId);

    return (
        <main className="mx-auto w-full max-w-[1200px] px-4 pb-10 pt-4 sm:px-6" data-testid="ad-campaign-studio">
            {view === "studio" && (
                <>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                <Sparkles className="h-3.5 w-3.5" /> AI-driven multi-platform engine
                            </span>
                            <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
                                Ads &amp; Campaign Studio
                            </h1>
                            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-500">
                                Drive local demand and grow sales across all major ad platforms.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                data-testid="campaign-launch-open"
                                onClick={() => (onOpenLaunch ? onOpenLaunch("account") : toast("Campaign setup is not switched on yet."))}
                                className="inline-flex items-center gap-2 rounded-full bg-[#7A60E2] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#6846E8]"
                            >
                                <Plus className="h-4 w-4" />
                                Launch a campaign
                            </button>
                            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-2">
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[11px] font-bold text-white">
                                    K
                                </span>
                                <span className="text-xs font-bold text-ink">KAJRO SUSHI BAR</span>
                            </div>
                        </div>
                    </div>

                    <SampleNote />

                    <section className={`mt-5 ${cardClass}`}>
                        <div className="flex items-center justify-between gap-3">
                            <Label>Connected accounts</Label>
                            <button
                                type="button"
                                data-testid="accounts-add"
                                onClick={() => (onOpenLaunch ? onOpenLaunch("connect") : toast("Account linking is not switched on yet."))}
                                className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-1.5 text-[11px] font-bold text-ink transition-colors hover:border-ink"
                            >
                                <Plus className="h-3 w-3" /> Add account
                            </button>
                        </div>

                        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200 p-3.5">
                            <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-ink text-sm font-bold text-white">
                                G
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-display text-sm font-bold text-ink">Google Ads</p>
                                    <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                                        Active
                                    </span>
                                </div>
                                <p className="mt-0.5 truncate text-[11px] text-neutral-500">{ACCOUNTS[0].meta}</p>
                            </div>
                            <ChevronRight className="h-4 w-4 flex-none text-neutral-300" />
                        </div>

                        <div className="mt-3 grid gap-2 sm:grid-cols-3">
                            {ACCOUNTS.slice(1).map((account) => (
                                <div
                                    key={account.id}
                                    className="flex items-center justify-between gap-2 rounded-2xl bg-paper px-3.5 py-3"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-xs font-bold text-ink">{account.name}</p>
                                        <p className="mt-0.5 truncate text-[10px] text-neutral-400">{account.meta}</p>
                                    </div>
                                    <span className="flex-none rounded-full bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                                        {account.state}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                    <section>
                        <div className="flex items-end justify-between gap-3">
                            <div>
                                <Label>Your campaigns</Label>
                                <h2 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                                    Three campaigns in flight
                                </h2>
                            </div>
                            <span className="text-[11px] font-bold text-neutral-400">{CAMPAIGNS.length} total</span>
                        </div>

                        <div className="mt-3 space-y-3">
                            {CAMPAIGNS.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => openCampaign(item.id)}
                                    data-testid={`campaign-row-${item.id}`}
                                    className="block w-full rounded-[1.5rem] border border-neutral-200/80 bg-white p-4 text-left transition-colors hover:border-ink sm:p-5"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="flex items-start gap-3">
                                            <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-paper text-ink">
                                                {item.status === "Live" ? (
                                                    <Play className="h-3.5 w-3.5" />
                                                ) : (
                                                    <Pause className="h-3.5 w-3.5" />
                                                )}
                                            </span>
                                            <div>
                                                <p className="font-display text-sm font-bold text-ink">{item.name}</p>
                                                <p className="mt-0.5 text-[11px] text-neutral-400">
                                                    {item.platform} · {item.meta}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="inline-flex items-center gap-2 rounded-full bg-paper px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-500">
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${
                                                    item.status === "Live" ? "bg-ink" : "bg-neutral-300"
                                                }`}
                                            />
                                            {item.status}
                                        </span>
                                    </div>

                                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-neutral-100 pt-3">
                                        {[
                                            { label: "Spend", value: item.spend },
                                            { label: "Clicks", value: item.clicks },
                                            { label: "ROAS", value: item.roas },
                                        ].map((metric) => (
                                            <div key={metric.label}>
                                                <p className="text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                                                    {metric.label}
                                                </p>
                                                <p className="mt-0.5 font-display text-base font-bold text-ink">{metric.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    <div className="space-y-5">
                    <section className={cardClass}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Label>Benchmark</Label>
                            <span className="rounded-full bg-paper px-3 py-1 text-[10px] font-bold text-neutral-500">
                                {BENCHMARK.label}
                            </span>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            {BENCHMARK.stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="font-display text-xl font-bold text-ink sm:text-2xl">{stat.value}</p>
                                    <p className="text-[10px] uppercase tracking-[0.12em] text-neutral-400">{stat.label}</p>
                                    <span className="mt-1.5 inline-block rounded-full bg-paper px-2 py-0.5 text-[9px] font-bold text-ink">
                                        {stat.tag}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p className="mt-4 border-t border-neutral-100 pt-3 text-[11px] text-neutral-400">
                            {BENCHMARK.meta} · Compared with similar food and drink businesses.
                        </p>
                    </section>

                    <section>
                        <Label>Grow your campaigns</Label>
                        <div className="mt-3 overflow-hidden rounded-[1.5rem] border border-neutral-200/80 bg-white">
                            {[
                                { view: "optimizations", icon: Target, title: "Optimisations", copy: `${OPTIMIZATIONS.length} checks ready` },
                                { view: "insights", icon: Eye, title: "Campaign insights", copy: "What people did after they saw the ad" },
                                { view: "suggestions", icon: Sparkles, title: "AI suggestions", copy: `${ALL_RULES.length} rules found` },
                                { view: "strategies", icon: Sliders, title: "Strategies", copy: `${STRATEGIES.length} playbooks` },
                            ].map((row, index) => (
                                <button
                                    key={row.view}
                                    type="button"
                                    onClick={() => go(row.view)}
                                    className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-paper sm:px-5 ${
                                        index === 0 ? "" : "border-t border-neutral-100"
                                    }`}
                                >
                                    <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-paper text-ink">
                                        <row.icon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold text-ink">{row.title}</span>
                                        <span className="block text-[11px] text-neutral-400">{row.copy}</span>
                                    </span>
                                    <ChevronRight className="h-4 w-4 flex-none text-neutral-300" />
                                </button>
                            ))}
                        </div>
                    </section>
                    </div>
                    </div>
                </>
            )}

            {view === "campaign" && (
                <>
                    <BackButton onClick={() => go("studio")}>Ads &amp; Campaign Studio</BackButton>
                    <PageHeading title="Your campaign" copy="Manage, automate and scale across all major ad platforms." />

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-bold text-ink">
                            {campaign.name}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-500">
                            {campaign.platform}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-500">
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                    campaign.status === "Live" ? "bg-ink" : "bg-neutral-300"
                                }`}
                            />
                            {campaign.status}
                        </span>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className={cardClass}>
                            <Label>Revenue generated</Label>
                            <p className="mt-2 font-display text-2xl font-bold text-ink">{campaign.detail.revenue}</p>
                            <p className="mt-1 text-[11px] font-bold text-neutral-500">
                                {campaign.detail.revenueDelta} <span className="font-normal text-neutral-400">vs last month</span>
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between gap-2">
                                <Label>Spend vs budget</Label>
                                <span className="text-[11px] font-bold text-neutral-400">
                                    {campaign.detail.spentPercent}% used
                                </span>
                            </div>
                            <p className="mt-2 font-display text-2xl font-bold text-ink">{campaign.detail.spend}</p>
                            <p className="mt-1 text-[11px] text-neutral-400">of {campaign.detail.budget} budget</p>
                            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper">
                                <div
                                    className="h-full rounded-full bg-ink"
                                    style={{ width: `${campaign.detail.spentPercent}%` }}
                                />
                            </div>
                        </div>

                        <div className={cardClass}>
                            <Label>Profit generated</Label>
                            <p className="mt-2 font-display text-2xl font-bold text-ink">{campaign.detail.profit}</p>
                            <p className="mt-1 text-[11px] font-bold text-neutral-500">
                                {campaign.detail.profitDelta} <span className="font-normal text-neutral-400">vs last month</span>
                            </p>
                        </div>

                        <div className={cardClass}>
                            <Label>New customers</Label>
                            <p className="mt-2 font-display text-2xl font-bold text-ink">{campaign.detail.customers}</p>
                            <p className="mt-1 text-[11px] font-bold text-neutral-500">
                                {campaign.detail.customersDelta}{" "}
                                <span className="font-normal text-neutral-400">vs last month</span>
                            </p>
                        </div>
                    </div>

                    <SampleNote />

                    <div className="mt-5 flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => go("optimizations")}
                            className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-700"
                        >
                            Review optimisations
                        </button>
                        <button
                            type="button"
                            onClick={() => go("insights")}
                            className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-ink"
                        >
                            See insights
                        </button>
                    </div>
                </>
            )}

            {view === "optimizations" && (
                <>
                    <BackButton onClick={() => go("studio")}>Ads &amp; Campaign Studio</BackButton>
                    <PageHeading
                        title="Optimisations"
                        copy="Review these checks and apply the rules that fit your campaign."
                    />

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {OPTIMIZATIONS.map((item) => {
                            const active = selected.includes(item.title);
                            return (
                                <button
                                    key={item.title}
                                    type="button"
                                    onClick={() => toggleOptimization(item.title)}
                                    className={`flex items-start gap-3 rounded-2xl border bg-white p-4 text-left transition-colors ${
                                        active ? "border-ink" : "border-neutral-200/80 hover:border-neutral-400"
                                    }`}
                                >
                                    <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-paper text-ink">
                                        <item.icon className="h-4 w-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-bold text-ink">{item.title}</span>
                                        <span className="mt-0.5 block text-[11px] leading-relaxed text-neutral-500">
                                            {item.copy}
                                        </span>
                                    </span>
                                    <span
                                        className={`grid h-5 w-5 flex-none place-items-center rounded-full border ${
                                            active ? "border-ink bg-ink text-white" : "border-neutral-300 text-transparent"
                                        }`}
                                    >
                                        <Check className="h-3 w-3" />
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3">
                        <span className="text-xs font-bold text-neutral-500">
                            {selected.length} {selected.length === 1 ? "check" : "checks"} selected
                        </span>
                        <button
                            type="button"
                            disabled={selected.length === 0}
                            onClick={() =>
                                toast.success(
                                    `${selected.length} ${selected.length === 1 ? "check" : "checks"} saved for review. Nothing is applied yet.`
                                )
                            }
                            className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Review &amp; apply
                        </button>
                    </div>
                </>
            )}

            {view === "insights" && (
                <>
                    <BackButton onClick={() => go("studio")}>Ads &amp; Campaign Studio</BackButton>
                    <PageHeading title="Campaign insights" copy="What people did after they saw your ad." />

                    <div className="mt-5 rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
                        <div className="space-y-6">
                            {INSIGHTS.map((item) => (
                                <div key={item.label} className="flex items-center gap-4">
                                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-white/10 text-white">
                                        <item.icon className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-display text-2xl font-bold leading-none">{item.value}</p>
                                        <p className="mt-1.5 text-xs text-white/60">{item.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="mt-4 text-[11px] text-neutral-400">Based on the last 30 days of sample data.</p>
                </>
            )}

            {view === "suggestions" && (
                <>
                    <BackButton onClick={() => go("studio")}>Ads &amp; Campaign Studio</BackButton>
                    <PageHeading
                        title="AI Suggestions"
                        badge="Beta"
                        copy="Review and apply rules that can improve performance."
                    />

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                            {ALL_RULES.length} rules found
                        </span>
                        {["All", "High impact", "Cost saving", "Performance"].map((tab) => {
                            const count =
                                tab === "All"
                                    ? ALL_RULES.length
                                    : RULE_GROUPS.find((group) => group.tag === tab)?.rules.length || 0;
                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setRuleTab(tab)}
                                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors ${
                                        ruleTab === tab
                                            ? "bg-ink text-white"
                                            : "border border-neutral-200 bg-white text-neutral-500 hover:text-ink"
                                    }`}
                                >
                                    {tab} ({count})
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-5 space-y-4">
                        {visibleGroups.map((group) => (
                            <section key={group.id} className="rounded-[1.5rem] border border-neutral-200/80 bg-white p-4 sm:p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <h2 className="font-display text-sm font-bold text-ink">{group.label}</h2>
                                    <ChevronRight className="h-4 w-4 text-neutral-300" />
                                </div>
                                <div className="mt-3 divide-y divide-neutral-100">
                                    {group.rules.map((rule) => {
                                        const active = pickedRules.includes(rule.id);
                                        return (
                                            <label
                                                key={rule.id}
                                                className="flex cursor-pointer items-start gap-3 py-3 first:pt-0 last:pb-0"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={active}
                                                    onChange={() => toggleRule(rule.id)}
                                                    className="mt-0.5 h-4 w-4 flex-none accent-ink"
                                                />
                                                <span className="min-w-0 flex-1">
                                                    <span className="flex flex-wrap items-center gap-2">
                                                        <span className="text-sm font-bold text-ink">{rule.title}</span>
                                                        <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                                                            {group.tag}
                                                        </span>
                                                    </span>
                                                    <span className="mt-0.5 block text-[11px] leading-relaxed text-neutral-500">
                                                        {rule.copy}
                                                    </span>
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-white px-4 py-3">
                        <span className="text-xs font-bold text-neutral-500">
                            {pickedRules.length} {pickedRules.length === 1 ? "rule" : "rules"} selected
                        </span>
                        <button
                            type="button"
                            disabled={pickedRules.length === 0}
                            onClick={() =>
                                toast.success(
                                    `${pickedRules.length} ${pickedRules.length === 1 ? "rule" : "rules"} saved for review. Nothing is applied yet.`
                                )
                            }
                            className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Review &amp; apply
                        </button>
                    </div>
                </>
            )}

            {view === "strategies" && (
                <>
                    <BackButton onClick={() => go("studio")}>Ads &amp; Campaign Studio</BackButton>
                    <PageHeading
                        title="Strategies"
                        copy="Pre-built AI strategies to automate your Google Ads."
                    />

                    <div className="mt-4 flex flex-wrap gap-2">
                        {STRATEGY_TABS.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setStrategyTab(tab)}
                                className={`rounded-full px-4 py-1.5 text-[11px] font-bold transition-colors ${
                                    strategyTab === tab
                                        ? "bg-ink text-white"
                                        : "border border-neutral-200 bg-white text-neutral-500 hover:text-ink"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {visibleStrategies.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setStrategyId(item.id)}
                                className={`flex h-full flex-col rounded-2xl border bg-white p-4 text-left transition-colors ${
                                    strategyId === item.id ? "border-ink" : "border-neutral-200/80 hover:border-neutral-400"
                                }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-paper text-ink">
                                        <item.icon className="h-4 w-4" />
                                    </span>
                                    <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white">
                                        New
                                    </span>
                                </div>
                                <p className="mt-4 font-display text-sm font-bold leading-snug text-ink">{item.title}</p>
                                <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-500">{item.copy}</p>
                                <span className="mt-auto pt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-400">
                                    {item.category}
                                </span>
                            </button>
                        ))}
                    </div>

                    {pickedStrategy && (
                        <div className="mt-5 rounded-2xl border border-neutral-200/80 bg-white p-4">
                            <p className="text-sm font-bold text-ink">{pickedStrategy.title}</p>
                            <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                                {pickedStrategy.copy} Nothing is changed until you connect an ad account.
                            </p>
                        </div>
                    )}
                </>
            )}
        </main>
    );
}
