import { useEffect, useMemo, useState } from "react";
import {
    ArrowLeft,
    Check,
    ChevronRight,
    CreditCard,
    Eye,
    Globe,
    HelpCircle,
    MapPin,
    Megaphone,
    Minus,
    Phone,
    Play,
    Plus,
    Rocket,
    Sparkles,
    Upload,
    Users,
} from "lucide-react";
import { toast } from "sonner";

const SAMPLE = "Sample flow. No ad account is connected, so nothing is published or charged.";

const PLATFORMS = [
    { id: "google", name: "Google Ads", badge: "G", tone: "bg-[#EAF3FF] text-[#1A73E8]" },
    { id: "meta", name: "Meta Ads", badge: "M", tone: "bg-[#E8F0FF] text-[#1877F2]" },
    { id: "instagram", name: "Instagram", badge: "IG", tone: "bg-[#FDEBF2] text-[#C13584]" },
    { id: "youtube", name: "YouTube", badge: "YT", tone: "bg-[#FDECEC] text-[#E11D1D]" },
    { id: "linkedin", name: "LinkedIn", badge: "in", tone: "bg-[#E9F1FB] text-[#0A66C2]" },
    { id: "microsoft", name: "Microsoft Ads", badge: "MS", tone: "bg-[#FFF3E6] text-[#E8710A]" },
];

const PLACEMENTS = [
    { id: "search", title: "Google Search & Maps", copy: "Show up when nearby people search for what you sell." },
    { id: "social", title: "Meta & Instagram feeds", copy: "Reach people in your area who look like your customers." },
    { id: "video", title: "YouTube & Reels", copy: "Short video ads that play before and between videos." },
];

const LOCATIONS = [
    { id: "near", title: "Near my business", copy: "People within 5 km of your shop or service area." },
    { id: "city", title: "My whole city", copy: "Everyone in the city you selected for your business." },
    { id: "areas", title: "Pick areas on a map", copy: "Choose the pincodes and neighbourhoods you want." },
];

const GOALS = [
    { id: "calls", title: "More phone calls", copy: "Send interested people straight to your phone.", icon: Phone },
    { id: "visits", title: "More website visits", copy: "Bring people to your page or online store.", icon: Globe },
    { id: "walks", title: "More walk-ins", copy: "Show your location and offers to nearby people.", icon: MapPin },
];

const PRESETS = [
    { value: 500, label: "Starter" },
    { value: 2500, label: "Growth" },
    { value: 10000, label: "Premium" },
];

const MESSAGES = ["Offer", "Quality", "Fast service", "Family owned", "New arrival", "Free delivery"];

const SPEND_SPLIT = [
    { label: "Search ads", share: 0.5, tone: "bg-[#7A60E2]" },
    { label: "Social feeds", share: 0.3, tone: "bg-ink" },
    { label: "Video ads", share: 0.2, tone: "bg-neutral-400" },
];

const MIN_BUDGET = 500;
const MAX_BUDGET = 25000;
const BUDGET_STEP = 100;

const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const initialsOf = (value) =>
    (value || "Your business")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");

const BackButton = ({ onClick, label = "Back" }) => (
    <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="grid h-9 w-9 flex-none place-items-center rounded-full border border-neutral-200 bg-white text-ink transition-colors hover:border-ink"
    >
        <ArrowLeft className="h-4 w-4" />
    </button>
);

const StepTop = ({ onBack, title, copy, right }) => (
    <div>
        <div className="flex items-center gap-3">
            {onBack ? <BackButton onClick={onBack} /> : <span className="h-9 w-9" />}
            <p className="min-w-0 flex-1 truncate text-center text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">
                {title}
            </p>
            {right || <span className="h-9 w-9" />}
        </div>
        {copy && <p className="mt-4 text-center text-sm leading-relaxed text-neutral-500">{copy}</p>}
    </div>
);

const Heading = ({ children, copy }) => (
    <div className="mt-5 text-center">
        <h1 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[1.7rem]">
            {children}
        </h1>
        {copy && <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">{copy}</p>}
    </div>
);

const PrimaryButton = ({ children, ...props }) => (
    <button
        type="button"
        {...props}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
    >
        {children}
    </button>
);

const PurpleButton = ({ children, ...props }) => (
    <button
        type="button"
        {...props}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7A60E2] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#6846E8] disabled:cursor-not-allowed disabled:opacity-40"
    >
        {children}
    </button>
);

const LinkButton = ({ children, ...props }) => (
    <button
        type="button"
        {...props}
        className="mx-auto mt-3 block text-xs font-semibold text-neutral-500 underline-offset-2 transition-colors hover:text-ink hover:underline disabled:opacity-40"
    >
        {children}
    </button>
);

const OptionRow = ({ active, onClick, title, copy, children, testId, radio = false }) => (
    <button
        type="button"
        onClick={onClick}
        data-testid={testId}
        aria-pressed={active}
        className={`flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left transition-colors ${
            active ? "border-[#7A60E2] ring-2 ring-[#7A60E2]/20" : "border-neutral-200 hover:border-neutral-400"
        }`}
    >
        {children}
        <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-ink">{title}</span>
            {copy && <span className="mt-0.5 block text-[11px] leading-relaxed text-neutral-500">{copy}</span>}
        </span>
        <span
            className={`grid h-5 w-5 flex-none place-items-center border ${
                radio ? "rounded-full" : "rounded-md"
            } ${active ? "border-[#7A60E2] bg-[#7A60E2] text-white" : "border-neutral-300 text-transparent"}`}
        >
            <Check className="h-3 w-3" />
        </span>
    </button>
);

const InfoNote = ({ children }) => (
    <div className="mt-4 flex items-start gap-3 rounded-2xl bg-[#F1ECFB] p-4">
        <Sparkles className="mt-0.5 h-4 w-4 flex-none text-[#7A60E2]" />
        <p className="text-xs leading-relaxed text-[#4B3F86]">{children}</p>
    </div>
);

const MapPreview = ({ areas }) => (
    <div className="relative h-44 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F1EEE8]">
        <div
            className="absolute inset-0 opacity-70"
            style={{
                backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.9) 14px, transparent 14px), linear-gradient(90deg, rgba(255,255,255,0.9) 14px, transparent 14px)",
                backgroundSize: "56px 56px",
            }}
        />
        {areas.map((area) => (
            <span
                key={area.label}
                className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-bold text-ink/70"
                style={{
                    left: area.left,
                    top: area.top,
                    width: area.size,
                    height: area.size,
                    background: area.color,
                }}
            >
                {area.label}
            </span>
        ))}
        <span className="absolute left-1/2 top-1/2 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink text-white shadow-lg">
            <MapPin className="h-3.5 w-3.5" />
        </span>
    </div>
);

const CreativeCard = ({ index, onPlay }) => {
    const skins = [
        { bg: "from-[#7A60E2] via-[#B69CF7] to-[#F3D9C2]", tag: "15s cut" },
        { bg: "from-[#1F1B2E] via-[#7A60E2] to-[#F29BBF]", tag: "30s cut" },
        { bg: "from-[#2E7D5B] via-[#8FD0A8] to-[#F7CF6E]", tag: "60s cut" },
    ];
    const skin = skins[index % skins.length];
    return (
        <button
            type="button"
            onClick={onPlay}
            className={`relative aspect-[9/14] w-full overflow-hidden rounded-2xl bg-gradient-to-b ${skin.bg} text-left transition-transform hover:-translate-y-0.5`}
        >
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-ink">
                {skin.tag}
            </span>
            <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink">
                    <Play className="h-3.5 w-3.5" />
                </span>
            </span>
            <span className="absolute inset-x-2 bottom-2 rounded-xl bg-black/45 px-2 py-1.5 text-[9px] font-semibold leading-tight text-white backdrop-blur">
                {index === 0 && "Spotlight: one clear offer in 15 seconds."}
                {index === 1 && "Behind the counter: show the people behind the shop."}
                {index === 2 && "Customer story: a short review and a call to action."}
            </span>
        </button>
    );
};

export function AdLaunchFlow({ initialStep = "account", onExit }) {
    const [step, setStep] = useState(initialStep);
    const [hasAccount, setHasAccount] = useState(null);
    const [connected, setConnected] = useState([]);
    const [campaignName, setCampaignName] = useState("My first campaign");
    const [autoCampaign, setAutoCampaign] = useState(true);
    const [creatives, setCreatives] = useState(false);
    const [placements, setPlacements] = useState(["search", "social"]);
    const [location, setLocation] = useState("near");
    const [budget, setBudget] = useState(2500);
    const [goal, setGoal] = useState("calls");
    const [messages, setMessages] = useState(["Offer", "Quality"]);
    const [countdown, setCountdown] = useState(10 * 60);

    useEffect(() => {
        if (initialStep) setStep(initialStep);
    }, [initialStep]);

    useEffect(() => {
        if (step !== "assistedWait") return undefined;
        setCountdown(10 * 60);
        const id = window.setInterval(() => setCountdown((s) => Math.max(0, s - 1)), 1000);
        return () => window.clearInterval(id);
    }, [step]);

    const statusText = useMemo(() => {
        const m = Math.floor(countdown / 60);
        const s = String(countdown % 60).padStart(2, "0");
        return `${m}:${s}`;
    }, [countdown]);

    const reach = useMemo(() => {
        const views = Math.round(budget * 26);
        const clicks = Math.round(budget / 6.5);
        const calls = Math.max(1, Math.round(clicks * 0.08));
        return { views, clicks, calls };
    }, [budget]);

    const go = (next) => {
        setStep(next);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleConnected = (id) =>
        setConnected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

    const togglePlacement = (id) =>
        setPlacements((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

    const toggleMessage = (value) =>
        setMessages((list) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]));

    const setBudgetSafe = (value) => setBudget(Math.min(MAX_BUDGET, Math.max(MIN_BUDGET, Math.round(value / BUDGET_STEP) * BUDGET_STEP)));

    const connectedPlatforms = PLATFORMS.filter((p) => connected.includes(p.id));
    const primaryPlatform = connectedPlatforms[0] || null;
    const goalItem = GOALS.find((g) => g.id === goal) || GOALS[0];
    const locationItem = LOCATIONS.find((l) => l.id === location) || LOCATIONS[0];
    const locationLabel = locationItem.title;

    const publish = () => {
        if (step === "review") {
            setStep("done");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <main data-testid="ad-launch-flow" className="mx-auto w-full max-w-[460px] px-4 pb-12 pt-4 sm:px-6">
            <div className="rounded-[2rem] border border-neutral-200/80 bg-white p-5 sm:p-6">
                {step === "account" && (
                    <div data-testid="launch-step-account">
                        <StepTop title="Ad account" right={<span className="h-9 w-9" />} />
                        <Heading copy="This takes less than a minute. We only ask so we know how to set up your ads.">
                            Do you have an ad account?
                        </Heading>

                        <div className="mt-6 space-y-2.5">
                            <OptionRow
                                radio
                                testId="launch-account-yes"
                                active={hasAccount === "yes"}
                                onClick={() => setHasAccount("yes")}
                                title="Yes, I have an ad account"
                                copy="Connect Google Ads, Meta, YouTube and more."
                            />
                            <OptionRow
                                radio
                                testId="launch-account-no"
                                active={hasAccount === "no"}
                                onClick={() => setHasAccount("no")}
                                title="No, I am new to ads"
                                copy="Our team can create one for you."
                            />
                        </div>

                        <div className="mt-6">
                            <PrimaryButton
                                data-testid="launch-account-start"
                                disabled={!hasAccount}
                                onClick={() => go(hasAccount === "yes" ? "connect" : "assist")}
                            >
                                Get started
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                            <LinkButton onClick={() => onExit && onExit()}>Not now, take me to the studio</LinkButton>
                        </div>
                        <p className="mt-5 text-center text-[10px] leading-relaxed text-neutral-400">{SAMPLE}</p>
                    </div>
                )}

                {step === "assist" && (
                    <div data-testid="launch-step-assist">
                        <StepTop onBack={() => go("account")} title="We can set it up" />
                        <div className="mt-6 flex justify-center">
                            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#F1ECFB] text-[#7A60E2]">
                                <Users className="h-7 w-7" />
                            </span>
                        </div>
                        <Heading copy="Answer a few questions about your business. Our ads team creates the ad account, writes the first campaign and sends it to you for approval.">
                            We have got our team ready and can set things up for you
                        </Heading>

                        <div className="mt-5 space-y-2">
                            {[
                                "We create your ad account and payment profile.",
                                "We write and design your first campaign.",
                                "You review it before anything goes live.",
                            ].map((line, i) => (
                                <div key={line} className="flex items-start gap-3 rounded-2xl bg-paper p-3.5">
                                    <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-white text-[11px] font-bold text-ink">
                                        {i + 1}
                                    </span>
                                    <p className="text-xs leading-relaxed text-neutral-600">{line}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-assist-start" onClick={() => go("assistedWait")}>
                                Set up with our team
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                            <LinkButton onClick={() => go("account")}>Go back</LinkButton>
                        </div>
                    </div>
                )}

                {step === "assistedWait" && (
                    <div data-testid="launch-step-assisted" className="text-center">
                        <StepTop onBack={() => go("assist")} title="Team setup" />
                        <Heading copy="Sit back and relax. You will get your first campaign draft to review when setup is done.">
                            Our team is setting up ads for you
                        </Heading>

                        <div className="mt-6 flex justify-center">
                            <div className="relative grid h-32 w-32 place-items-center rounded-full border-[6px] border-[#F1ECFB] bg-paper">
                                <div>
                                    <p className="font-display text-4xl font-bold text-ink">10</p>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">minutes</p>
                                </div>
                            </div>
                        </div>
                        <p className="mt-4 text-sm font-bold text-ink">Come back after 10 minutes</p>
                        <p className="mt-1 text-xs text-neutral-500">Time left on this sample timer: {statusText}</p>

                        <div className="mt-5 space-y-2 text-left">
                            {[
                                { label: "Ad account created", done: true },
                                { label: "First campaign drafted", done: false },
                                { label: "Creative review with you", done: false },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-neutral-200 p-3.5">
                                    <span
                                        className={`grid h-5 w-5 flex-none place-items-center rounded-full ${
                                            item.done ? "bg-ink text-white" : "border border-neutral-300 text-transparent"
                                        }`}
                                    >
                                        <Check className="h-3 w-3" />
                                    </span>
                                    <span className="text-xs font-bold text-ink">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-assisted-exit" onClick={() => onExit && onExit()}>
                                Go to dashboard
                            </PrimaryButton>
                        </div>
                        <p className="mt-4 text-[10px] leading-relaxed text-neutral-400">{SAMPLE}</p>
                    </div>
                )}

                {step === "connect" && (
                    <div data-testid="launch-step-connect">
                        <StepTop
                            onBack={() => go("account")}
                            title="Accounts"
                            right={
                                <span className="grid h-9 w-9 place-items-center text-neutral-400">
                                    <HelpCircle className="h-4 w-4" />
                                </span>
                            }
                        />
                        <Heading copy="Pick the places where your ads should run. You can connect more accounts later.">
                            Connect your accounts
                        </Heading>

                        <div className="mt-6 grid grid-cols-2 gap-2.5">
                            {PLATFORMS.map((platform) => {
                                const active = connected.includes(platform.id);
                                return (
                                    <button
                                        key={platform.id}
                                        type="button"
                                        data-testid={`launch-connect-${platform.id}`}
                                        aria-pressed={active}
                                        onClick={() => toggleConnected(platform.id)}
                                        className={`relative flex flex-col items-center gap-2 rounded-2xl border bg-white px-3 py-4 transition-colors ${
                                            active ? "border-[#7A60E2] ring-2 ring-[#7A60E2]/20" : "border-neutral-200 hover:border-neutral-400"
                                        }`}
                                    >
                                        <span className={`grid h-10 w-10 place-items-center rounded-xl text-xs font-bold ${platform.tone}`}>
                                            {platform.badge}
                                        </span>
                                        <span className="text-xs font-bold text-ink">{platform.name}</span>
                                        {active && (
                                            <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-[#7A60E2] text-white">
                                                <Check className="h-3 w-3" />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton
                                data-testid="launch-connect-add"
                                disabled={connected.length === 0}
                                onClick={() => {
                                    toast.success(
                                        `${connected.length} ${connected.length === 1 ? "account" : "accounts"} selected for this sample campaign.`
                                    );
                                    go("create");
                                }}
                            >
                                Add ad accounts
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                            <LinkButton data-testid="launch-connect-later" onClick={() => onExit && onExit()}>
                                I will do it later
                            </LinkButton>
                        </div>
                        <p className="mt-5 text-center text-[10px] leading-relaxed text-neutral-400">{SAMPLE}</p>
                    </div>
                )}

                {step === "create" && (
                    <div data-testid="launch-step-create">
                        <StepTop
                            onBack={() => go(connected.length ? "connect" : "account")}
                            title="Create campaign"
                            right={
                                <span className="grid h-9 w-9 place-items-center text-neutral-400">
                                    <HelpCircle className="h-4 w-4" />
                                </span>
                            }
                        />
                        <Heading>How should your ads look?</Heading>

                        <label className="mt-5 block">
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Campaign name</span>
                            <input
                                data-testid="launch-create-name"
                                value={campaignName}
                                onChange={(e) => setCampaignName(e.target.value)}
                                maxLength={40}
                                placeholder="My first campaign"
                                className="mt-1.5 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-ink focus:border-ink focus:outline-none"
                            />
                        </label>

                        {primaryPlatform && (
                            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200 p-3.5">
                                <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl text-xs font-bold ${primaryPlatform.tone}`}>
                                    {primaryPlatform.badge}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-display text-sm font-bold text-ink">{primaryPlatform.name}</p>
                                        <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                                            Connected
                                        </span>
                                    </div>
                                    <p className="mt-0.5 truncate text-[11px] text-neutral-500">
                                        {connected.length > 1
                                            ? `${connectedPlatforms.map((p) => p.name).join(", ")}`
                                            : "Ads run from this account for the sample campaign."}
                                    </p>
                                </div>
                                <ChevronRight className="h-4 w-4 flex-none text-neutral-300" />
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={() => setAutoCampaign((v) => !v)}
                            aria-pressed={autoCampaign}
                            className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-neutral-200 p-3.5 text-left"
                        >
                            <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[#F1ECFB] text-[#7A60E2]">
                                <Sparkles className="h-4 w-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-bold text-ink">Automatic campaign</span>
                                <span className="block text-[11px] text-neutral-500">Let AI write, place and adjust your ads.</span>
                            </span>
                            <span
                                className={`relative h-6 w-11 flex-none rounded-full transition-colors ${
                                    autoCampaign ? "bg-[#7A60E2]" : "bg-neutral-300"
                                }`}
                            >
                                <span
                                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                                        autoCampaign ? "left-[22px]" : "left-0.5"
                                    }`}
                                />
                            </span>
                        </button>

                        <div className="mt-4 space-y-2">
                            <PurpleButton
                                data-testid="launch-generate"
                                onClick={() => {
                                    setCreatives(true);
                                    toast.success("Three sample ad ideas generated.");
                                }}
                            >
                                <Sparkles className="h-4 w-4" />
                                {creatives ? "Regenerate creatives" : "Generate creatives"}
                            </PurpleButton>
                            <button
                                type="button"
                                onClick={() => toast("Uploading your own creative is not switched on yet.")}
                                className="flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-ink"
                            >
                                <Upload className="h-4 w-4" />
                                Upload your own
                            </button>
                        </div>

                        {creatives && (
                            <div className="mt-5">
                                <div className="flex items-end justify-between gap-2">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Your ads</p>
                                        <p className="mt-0.5 font-display text-sm font-bold text-ink">Three cuts ready to preview</p>
                                    </div>
                                    <span className="text-[10px] font-bold text-neutral-400">15s · 30s · 60s</span>
                                </div>
                                <div className="mt-2.5 grid grid-cols-3 gap-2">
                                    {[0, 1, 2].map((i) => (
                                        <CreativeCard
                                            key={i}
                                            index={i}
                                            onPlay={() => toast("Sample preview only. No video file is created yet.")}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-5 rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Budget and schedule</p>
                                <span className="font-display text-sm font-bold text-ink">{inr(budget)}/mo</span>
                            </div>
                            <input
                                type="range"
                                min={MIN_BUDGET}
                                max={MAX_BUDGET}
                                step={BUDGET_STEP}
                                value={budget}
                                onChange={(e) => setBudgetSafe(Number(e.target.value))}
                                aria-label="Monthly budget"
                                className="mt-3 w-full accent-[#7A60E2]"
                            />
                            <div className="mt-1 flex justify-between text-[10px] font-semibold text-neutral-400">
                                <span>{inr(MIN_BUDGET)}</span>
                                <span>{inr(MAX_BUDGET)}</span>
                            </div>
                        </div>

                        <div className="mt-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Key messages</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {MESSAGES.map((message) => {
                                    const active = messages.includes(message);
                                    return (
                                        <button
                                            key={message}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => toggleMessage(message)}
                                            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                                                active
                                                    ? "border-ink bg-ink text-white"
                                                    : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400"
                                            }`}
                                        >
                                            {message}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-6">
                            <PrimaryButton
                                data-testid="launch-create-next"
                                disabled={!campaignName.trim() || !creatives}
                                onClick={() => go("placements")}
                            >
                                Continue
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                            {!creatives && (
                                <p className="mt-2 text-center text-[11px] text-neutral-400">
                                    Generate creatives first to continue.
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {step === "placements" && (
                    <div data-testid="launch-step-placements">
                        <StepTop onBack={() => go("create")} title="Placements" />
                        <Heading copy="Pick where your ads should appear. Choose one or more.">
                            Where should your ads run?
                        </Heading>

                        <div className="mt-6 space-y-2.5">
                            {PLACEMENTS.map((item) => (
                                <OptionRow
                                    key={item.id}
                                    testId={`launch-placement-${item.id}`}
                                    active={placements.includes(item.id)}
                                    onClick={() => togglePlacement(item.id)}
                                    title={item.title}
                                    copy={item.copy}
                                />
                            ))}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton
                                data-testid="launch-placements-next"
                                disabled={placements.length === 0}
                                onClick={() => go("locations")}
                            >
                                Continue
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                        </div>
                    </div>
                )}

                {step === "locations" && (
                    <div data-testid="launch-step-locations">
                        <StepTop onBack={() => go("placements")} title="Locations" />
                        <Heading copy="Tell us where your customers are. We show your ad only to people in this area.">
                            Which locations do you want to target?
                        </Heading>

                        <div className="mt-6 space-y-2.5">
                            {LOCATIONS.map((item) => (
                                <OptionRow
                                    key={item.id}
                                    radio
                                    testId={`launch-location-${item.id}`}
                                    active={location === item.id}
                                    onClick={() => setLocation(item.id)}
                                    title={item.title}
                                    copy={item.copy}
                                />
                            ))}
                        </div>

                        <div className="mt-4 rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-end justify-between gap-2">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Estimated reach</p>
                                    <p className="mt-1 font-display text-2xl font-bold text-ink">
                                        {location === "near" ? "48,000" : location === "city" ? "2.6 lakh" : "1.4 lakh"}
                                        <span className="ml-1 text-xs font-semibold text-neutral-400">people</span>
                                    </p>
                                </div>
                                <Users className="h-5 w-5 text-[#7A60E2]" />
                            </div>
                            <div className="mt-3 flex h-14 items-end gap-1.5">
                                {[38, 54, 44, 72, 60, 86, 66, 94, 78].map((h, i) => (
                                    <span
                                        key={i}
                                        className={`flex-1 rounded-t-md ${i === 7 ? "bg-[#7A60E2]" : "bg-[#E4DCFA]"}`}
                                        style={{ height: `${h}%` }}
                                    />
                                ))}
                            </div>
                        </div>

                        <InfoNote>Sample estimate. Real reach depends on your budget, offer and how many other businesses bid for the same area.</InfoNote>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-locations-next" onClick={() => go("budget")}>
                                Continue
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                        </div>
                    </div>
                )}

                {step === "budget" && (
                    <div data-testid="launch-step-budget">
                        <StepTop onBack={() => go("locations")} title="Budget" />
                        <Heading copy="You can change or stop your budget at any time.">What is your budget?</Heading>

                        <div className="mt-6 rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <button
                                    type="button"
                                    data-testid="launch-budget-minus"
                                    aria-label="Lower budget"
                                    onClick={() => setBudgetSafe(budget - BUDGET_STEP)}
                                    className="grid h-10 w-10 flex-none place-items-center rounded-full border border-neutral-200 text-ink transition-colors hover:border-ink"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>
                                <div className="text-center">
                                    <p className="font-display text-3xl font-bold text-ink" data-testid="launch-budget-value">
                                        {inr(budget)}
                                    </p>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">per month</p>
                                </div>
                                <button
                                    type="button"
                                    data-testid="launch-budget-plus"
                                    aria-label="Raise budget"
                                    onClick={() => setBudgetSafe(budget + BUDGET_STEP)}
                                    className="grid h-10 w-10 flex-none place-items-center rounded-full border border-neutral-200 text-ink transition-colors hover:border-ink"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>
                            </div>
                            <input
                                type="range"
                                min={MIN_BUDGET}
                                max={MAX_BUDGET}
                                step={BUDGET_STEP}
                                value={budget}
                                onChange={(e) => setBudgetSafe(Number(e.target.value))}
                                aria-label="Monthly budget"
                                className="mt-4 w-full accent-[#7A60E2]"
                            />
                            <div className="mt-1 flex justify-between text-[10px] font-semibold text-neutral-400">
                                <span>{inr(MIN_BUDGET)}</span>
                                <span>{inr(MAX_BUDGET)}</span>
                            </div>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2">
                            {PRESETS.map((preset) => {
                                const active = budget === preset.value;
                                return (
                                    <button
                                        key={preset.value}
                                        type="button"
                                        data-testid={`launch-budget-preset-${preset.value}`}
                                        aria-pressed={active}
                                        onClick={() => setBudget(preset.value)}
                                        className={`rounded-2xl border px-2 py-2.5 text-center transition-colors ${
                                            active ? "border-[#7A60E2] bg-[#F1ECFB] text-ink" : "border-neutral-200 text-neutral-500 hover:border-neutral-400"
                                        }`}
                                    >
                                        <span className="block text-xs font-bold">{preset.label}</span>
                                        <span className="mt-0.5 block text-[10px] font-semibold text-neutral-400">{inr(preset.value)}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">How should we spend it?</p>
                            <div className="mt-2 space-y-2">
                                {SPEND_SPLIT.map((row) => (
                                    <div key={row.label} className="rounded-2xl border border-neutral-200 p-3.5">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-ink">{row.label}</span>
                                            <span className="text-xs font-bold text-ink">{inr(budget * row.share)}</span>
                                        </div>
                                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper">
                                            <div className={`h-full rounded-full ${row.tone}`} style={{ width: `${row.share * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-budget-next" onClick={() => go("goal")}>
                                Next
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                        </div>
                    </div>
                )}

                {step === "goal" && (
                    <div data-testid="launch-step-goal">
                        <StepTop onBack={() => go("budget")} title="Goal" />
                        <Heading copy="We use your goal to write the ad and decide where it shows.">
                            What should we focus on?
                        </Heading>

                        <div className="mt-6 space-y-2.5">
                            {GOALS.map((item) => {
                                const active = goal === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        data-testid={`launch-goal-${item.id}`}
                                        aria-pressed={active}
                                        onClick={() => setGoal(item.id)}
                                        className={`flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left transition-colors ${
                                            active ? "border-[#7A60E2] ring-2 ring-[#7A60E2]/20" : "border-neutral-200 hover:border-neutral-400"
                                        }`}
                                    >
                                        <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[#F1ECFB] text-[#7A60E2]">
                                            <item.icon className="h-4 w-4" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-sm font-bold text-ink">{item.title}</span>
                                            <span className="mt-0.5 block text-[11px] leading-relaxed text-neutral-500">{item.copy}</span>
                                        </span>
                                        <span
                                            className={`grid h-5 w-5 flex-none place-items-center rounded-full border ${
                                                active ? "border-[#7A60E2] bg-[#7A60E2] text-white" : "border-neutral-300 text-transparent"
                                            }`}
                                        >
                                            <Check className="h-3 w-3" />
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-4 rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Estimated results</p>
                                <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-bold text-neutral-500">
                                    {inr(budget)}/mo
                                </span>
                            </div>
                            <div className="mt-3 space-y-2.5">
                                {[
                                    { label: "People reached", value: reach.views.toLocaleString("en-IN"), icon: Eye },
                                    { label: "Clicks to your business", value: reach.clicks.toLocaleString("en-IN"), icon: Megaphone },
                                    { label: goalItem.id === "calls" ? "Phone calls" : goalItem.id === "visits" ? "Website visits" : "Direction requests", value: reach.calls.toLocaleString("en-IN"), icon: goalItem.icon },
                                ].map((row) => (
                                    <div key={row.label} className="flex items-center gap-3">
                                        <span className="grid h-8 w-8 flex-none place-items-center rounded-xl bg-paper text-ink">
                                            <row.icon className="h-3.5 w-3.5" />
                                        </span>
                                        <span className="flex-1 text-xs font-semibold text-neutral-500">{row.label}</span>
                                        <span className="font-display text-base font-bold text-ink">{row.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <InfoNote>
                            Ads written for &ldquo;{messages.slice(0, 2).join(" and ") || "your business"}&rdquo; usually get more clicks when the
                            offer is clear and the first line names your business.
                        </InfoNote>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-goal-next" onClick={() => go("preview")}>
                                Next
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                        </div>
                    </div>
                )}

                {step === "preview" && (
                    <div data-testid="launch-step-preview">
                        <StepTop onBack={() => go("goal")} title="Preview" />
                        <Heading copy="These are the sample areas where people will see your ad.">
                            Where your ad will show
                        </Heading>

                        <div className="mt-5">
                            <MapPreview
                                areas={[
                                    { label: "5 km", left: "34%", top: "34%", size: 84, color: "#DDD3FA" },
                                    { label: "Zones", left: "66%", top: "38%", size: 78, color: "#C9E6CF" },
                                    { label: "Peak", left: "58%", top: "68%", size: 72, color: "#F7D9B8" },
                                    { label: "Nearby", left: "28%", top: "66%", size: 64, color: "#BFE3D2" },
                                ]}
                            />
                        </div>

                        <div className="mt-4 divide-y divide-neutral-100 rounded-2xl border border-neutral-200">
                            {[
                                { label: "Campaign", value: campaignName.trim() || "My first campaign" },
                                { label: "Account", value: primaryPlatform ? primaryPlatform.name : "Team setup" },
                                { label: "Where", value: placements.length ? `${placements.length} ${placements.length === 1 ? "placement" : "placements"}` : "None" },
                                { label: "Locations", value: locationLabel },
                                { label: "Goal", value: goalItem.title },
                                { label: "Budget", value: `${inr(budget)} / month` },
                                { label: "Estimated reach", value: `${reach.views.toLocaleString("en-IN")} people` },
                            ].map((row) => (
                                <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                                    <span className="text-xs font-semibold text-neutral-500">{row.label}</span>
                                    <span className="truncate text-right text-xs font-bold text-ink">{row.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-preview-next" onClick={() => go("review")}>
                                Review and pay
                                <span aria-hidden="true">→</span>
                            </PrimaryButton>
                        </div>
                    </div>
                )}

                {step === "review" && (
                    <div data-testid="launch-step-review">
                        <StepTop
                            onBack={() => go("preview")}
                            title="Payment"
                            right={
                                <span className="grid h-9 w-9 place-items-center text-neutral-400">
                                    <HelpCircle className="h-4 w-4" />
                                </span>
                            }
                        />
                        <Heading>Ready to go live?</Heading>

                        <div className="mt-5 rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-center gap-3">
                                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-ink text-sm font-bold text-white">
                                    {initialsOf(campaignName)}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-display text-sm font-bold text-ink">
                                        {campaignName.trim() || "My first campaign"}
                                    </p>
                                    <p className="mt-0.5 truncate text-[11px] text-neutral-500">
                                        {primaryPlatform ? primaryPlatform.name : "Setup by our team"} · {locationItem.title}
                                    </p>
                                </div>
                                <span className="rounded-full bg-[#F1ECFB] px-2.5 py-1 text-[10px] font-bold text-[#5B46B8]">
                                    Draft
                                </span>
                            </div>
                            <div className="mt-4 space-y-2 border-t border-neutral-100 pt-3 text-xs">
                                <div className="flex justify-between gap-3">
                                    <span className="text-neutral-500">Placements</span>
                                    <span className="text-right font-bold text-ink">
                                        {PLACEMENTS.filter((p) => placements.includes(p.id))
                                            .map((p) => p.title)
                                            .join(", ") || "None"}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <span className="text-neutral-500">Goal</span>
                                    <span className="text-right font-bold text-ink">{goalItem.title}</span>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <span className="text-neutral-500">Monthly budget</span>
                                    <span className="text-right font-bold text-ink">{inr(budget)}</span>
                                </div>
                                <div className="flex justify-between gap-3">
                                    <span className="text-neutral-500">Due today</span>
                                    <span className="text-right font-bold text-ink">{inr(budget)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-paper p-3.5">
                            <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-white text-ink">
                                <CreditCard className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-ink">UPI, card or net banking</p>
                                <p className="text-[11px] text-neutral-500">Payment is switched off in this sample flow.</p>
                            </div>
                        </div>

                        <InfoNote>You can change your budget, locations or ad after launch, and stop it at any time.</InfoNote>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-publish" onClick={publish}>
                                <Rocket className="h-4 w-4" />
                                Launch campaign
                            </PrimaryButton>
                            <LinkButton
                                data-testid="launch-save-draft"
                                onClick={() => {
                                    toast.success("Draft saved in this browser tab.");
                                    onExit && onExit();
                                }}
                            >
                                Save as draft
                            </LinkButton>
                        </div>
                        <p className="mt-5 text-center text-[10px] leading-relaxed text-neutral-400">{SAMPLE}</p>
                    </div>
                )}

                {step === "done" && (
                    <div data-testid="launch-step-done" className="text-center">
                        <div className="mt-2 flex justify-center">
                            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#F1ECFB] text-[#7A60E2]">
                                <Check className="h-7 w-7" />
                            </span>
                        </div>
                        <Heading
                            copy={`“${campaignName.trim() || "My first campaign"}” is saved as a sample campaign. Nothing was published and no money was charged.`}
                        >
                            Your campaign is ready
                        </Heading>

                        <div className="mt-5">
                            <MapPreview
                                areas={[
                                    { label: "Live area", left: "36%", top: "36%", size: 84, color: "#DDD3FA" },
                                    { label: "Peak", left: "64%", top: "62%", size: 74, color: "#C9E6CF" },
                                ]}
                            />
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2">
                            {[
                                { label: "Budget", value: inr(budget) },
                                { label: "Reach", value: reach.views.toLocaleString("en-IN") },
                                { label: "Goal", value: goalItem.id === "calls" ? "Calls" : goalItem.id === "visits" ? "Visits" : "Walk-ins" },
                            ].map((item) => (
                                <div key={item.label} className="rounded-2xl bg-paper px-2 py-3">
                                    <p className="font-display text-sm font-bold text-ink">{item.value}</p>
                                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-400">{item.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6">
                            <PrimaryButton data-testid="launch-done-exit" onClick={() => onExit && onExit()}>
                                Back to Campaign Studio
                            </PrimaryButton>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default AdLaunchFlow;
