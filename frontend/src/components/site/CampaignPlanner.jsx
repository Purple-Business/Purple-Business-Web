import { useEffect, useMemo, useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    BarChart3,
    CalendarDays,
    Check,
    ChevronRight,
    Circle,
    Clock3,
    Copy,
    Lightbulb,
    MapPin,
    Megaphone,
    Plus,
    Sparkles,
    Target,
    Trash2,
    Users,
    Wallet,
} from "lucide-react";
import { toast } from "sonner";
import "./CampaignPlanner.css";

const STORAGE_KEY = "purple-business-campaigns";

const GOALS = [
    { title: "Get more customers", description: "Reach new people nearby", icon: Users },
    { title: "Promote an offer", description: "Give people a reason to act", icon: Megaphone },
    { title: "Bring customers back", description: "Build repeat visits and loyalty", icon: Sparkles },
    { title: "Grow local awareness", description: "Help more people discover you", icon: Target },
];

const CHANNELS = [
    { id: "Google Business Profile", label: "Google Business", detail: "Posts & local discovery" },
    { id: "Instagram & Facebook", label: "Instagram & Facebook", detail: "Social posts & ads" },
    { id: "Google Ads", label: "Google Ads", detail: "Reach people searching" },
];

const STARTER_PROMPTS = [
    "I want more bookings this month",
    "Help me promote a new offer",
    "Bring my past customers back",
];

const INITIAL_DRAFT = {
    brief: "",
    goal: "",
    business: "",
    category: "",
    location: "",
    audience: "",
    offer: "",
    budget: "5000",
    duration: "14",
    channels: ["Google Business Profile", "Instagram & Facebook"],
};

const readCampaigns = () => {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Could not load saved campaigns.", error);
        return [];
    }
};

const makeCampaign = (draft) => {
    const goal = draft.goal || "Grow your business";
    const offer = draft.offer.trim() || goal;
    return {
        id: `${Date.now()}`,
        title: offer,
        business: draft.business.trim(),
        category: draft.category.trim(),
        location: draft.location.trim(),
        goal,
        audience: draft.audience.trim(),
        offer,
        budget: Number(draft.budget),
        duration: Number(draft.duration),
        channels: draft.channels,
        status: "Draft",
        createdAt: new Date().toISOString(),
        tasks: [
            { id: "offer", title: "Confirm your offer and campaign details", done: false },
            { id: "creative", title: "Prepare your first campaign post", done: false },
            { id: "review", title: "Review your audience and budget", done: false },
            { id: "launch", title: "Choose a launch date", done: false },
        ],
    };
};

const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

const formatDate = (date) =>
    new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(date));

export const CampaignPlanner = () => {
    const [campaigns, setCampaigns] = useState(readCampaigns);
    const [page, setPage] = useState("home");
    const [section, setSection] = useState("overview");
    const [selectedId, setSelectedId] = useState(null);
    const [campaignTab, setCampaignTab] = useState("overview");
    const [editingId, setEditingId] = useState(null);
    const [draft, setDraft] = useState(INITIAL_DRAFT);
    const [step, setStep] = useState(0);
    const [prompt, setPrompt] = useState("");

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
        } catch (error) {
            console.error("Could not save campaigns.", error);
            toast.error("Your plan could not be saved on this device.");
        }
    }, [campaigns]);

    const selectedCampaign = campaigns.find((campaign) => campaign.id === selectedId);
    const plannedBudget = useMemo(
        () => campaigns.reduce((total, campaign) => total + Number(campaign.budget || 0), 0),
        [campaigns]
    );
    const completedTasks = campaigns.reduce(
        (total, campaign) => total + campaign.tasks.filter((task) => task.done).length,
        0
    );
    const allTasks = campaigns.reduce((total, campaign) => total + campaign.tasks.length, 0);

    const beginPlan = (brief = "", campaign = null) => {
        setEditingId(campaign?.id || null);
        setDraft(campaign
            ? {
                brief,
                goal: campaign.goal,
                business: campaign.business,
                category: campaign.category,
                location: campaign.location,
                audience: campaign.audience,
                offer: campaign.offer,
                budget: String(campaign.budget),
                duration: String(campaign.duration),
                channels: [...campaign.channels],
            }
            : { ...INITIAL_DRAFT, brief });
        setStep(0);
        setPage("wizard");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cancelWizard = () => {
        setPage(editingId ? "campaign" : "home");
        setEditingId(null);
    };

    const submitPrompt = (event) => {
        event.preventDefault();
        if (!prompt.trim()) return;
        beginPlan(prompt.trim());
        setPrompt("");
    };

    const createPlan = () => {
        const campaign = makeCampaign(draft);
        if (editingId) {
            setCampaigns((current) => current.map((saved) =>
                saved.id === editingId
                    ? { ...campaign, id: saved.id, tasks: saved.tasks, status: saved.status, createdAt: saved.createdAt }
                    : saved
            ));
            setSelectedId(editingId);
            setEditingId(null);
            toast.success("Your campaign plan has been updated.");
        } else {
            setCampaigns((current) => [campaign, ...current]);
            setSelectedId(campaign.id);
            toast.success("Your campaign plan is ready.");
        }
        setCampaignTab("overview");
        setPage("campaign");
    };

    const updateCampaign = (id, updater) => {
        setCampaigns((current) =>
            current.map((campaign) => (campaign.id === id ? updater(campaign) : campaign))
        );
    };

    const openCampaign = (id) => {
        setSelectedId(id);
        setCampaignTab("overview");
        setPage("campaign");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleTask = (campaignId, taskId) => {
        updateCampaign(campaignId, (campaign) => ({
            ...campaign,
            tasks: campaign.tasks.map((task) =>
                task.id === taskId ? { ...task, done: !task.done } : task
            ),
        }));
    };

    const deleteCampaign = () => {
        if (!selectedCampaign || !window.confirm(`Delete the campaign plan "${selectedCampaign.title}"? This cannot be undone.`)) return;
        setCampaigns((current) => current.filter((campaign) => campaign.id !== selectedCampaign.id));
        setSelectedId(null);
        setSection("campaigns");
        setPage("home");
        toast.success("Campaign plan deleted.");
    };

    const updateDraft = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

    const toggleChannel = (channel) => {
        setDraft((current) => ({
            ...current,
            channels: current.channels.includes(channel)
                ? current.channels.filter((item) => item !== channel)
                : [...current.channels, channel],
        }));
    };

    const changeSection = (nextSection) => {
        setSection(nextSection);
        setPage("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <main className="campaign-app" data-testid="campaign-planner">
            <div className="campaign-shell">
                {page === "home" && (
                    <>
                        <div className="campaign-page-heading">
                            <div>
                                <span className="campaign-eyebrow"><span className="campaign-eyebrow-dot" /> YOUR GROWTH WORKSPACE</span>
                                <h1>Plan your next<br className="campaign-mobile-break" /> business move.</h1>
                                <p>Good ideas, made into a plan you can actually put into action.</p>
                            </div>
                            <button className="campaign-primary campaign-new-button" onClick={() => beginPlan()}>
                                <Plus size={17} /> New campaign
                            </button>
                        </div>

                        <section className="planner-prompt-card">
                            <div className="planner-prompt-orb"><Sparkles size={20} /></div>
                            <div className="planner-prompt-copy">
                                <span className="campaign-card-kicker">YOUR CAMPAIGN PLANNER</span>
                                <h2>What would you like to grow?</h2>
                                <p>Start with a goal. We’ll help you turn it into a clear, practical campaign plan.</p>
                            </div>
                            <form className="planner-prompt-form" onSubmit={submitPrompt}>
                                <label className="sr-only" htmlFor="planner-prompt">Describe your business goal</label>
                                <textarea
                                    id="planner-prompt"
                                    data-testid="planner-prompt-input"
                                    rows="2"
                                    value={prompt}
                                    onChange={(event) => setPrompt(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" && !event.shiftKey) {
                                            event.preventDefault();
                                            submitPrompt(event);
                                        }
                                    }}
                                    placeholder="e.g. I run a salon and want to fill more weekday appointments..."
                                />
                                <button
                                    className="planner-prompt-send"
                                    type="submit"
                                    aria-label="Start campaign plan"
                                    disabled={!prompt.trim()}
                                >
                                    <ArrowRight size={19} />
                                </button>
                            </form>
                            <div className="planner-prompt-chips">
                                {STARTER_PROMPTS.map((item) => (
                                    <button key={item} onClick={() => beginPlan(item)}>
                                        <Sparkles size={13} /> {item}
                                    </button>
                                ))}
                            </div>
                        </section>

                        <div className="campaign-stats-grid">
                            <StatCard icon={Megaphone} label="Campaign plans" value={campaigns.length} tone="purple" />
                            <StatCard icon={Wallet} label="Planned budget" value={money(plannedBudget)} tone="peach" />
                            <StatCard icon={Check} label="Steps completed" value={`${completedTasks}/${allTasks}`} tone="green" />
                            <StatCard icon={CalendarDays} label="Next step" value={campaigns.length ? "Keep planning" : "Start anytime"} tone="blue" />
                        </div>

                        <div className="campaign-section-tabs" role="tablist" aria-label="Planner sections">
                            {[
                                ["overview", "Overview"],
                                ["campaigns", "My campaigns"],
                                ["calendar", "Calendar"],
                                ["ideas", "Ideas"],
                            ].map(([id, label]) => (
                                <button
                                    key={id}
                                    role="tab"
                                    aria-selected={section === id}
                                    className={section === id ? "is-active" : ""}
                                    onClick={() => changeSection(id)}
                                >
                                    {label}
                                    {id === "campaigns" && campaigns.length > 0 && <span className="campaign-tab-count">{campaigns.length}</span>}
                                </button>
                            ))}
                        </div>

                        {section === "overview" && (
                            <div className="campaign-dashboard-grid">
                                <section className="campaign-panel campaign-recent-panel">
                                    <div className="campaign-panel-heading">
                                        <div><span className="campaign-card-kicker">YOUR WORKSPACE</span><h2>Recent campaigns</h2></div>
                                        <button className="campaign-text-link" onClick={() => changeSection("campaigns")}>View all <ArrowRight size={15} /></button>
                                    </div>
                                    {campaigns.length ? (
                                        <div className="campaign-list">
                                            {campaigns.slice(0, 3).map((campaign) => (
                                                <CampaignRow key={campaign.id} campaign={campaign} onClick={() => openCampaign(campaign.id)} />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="campaign-empty-state">
                                            <span className="campaign-empty-icon"><Megaphone size={19} /></span>
                                            <div><strong>Your first campaign starts with an idea.</strong><p>Choose a goal and build a plan at your own pace.</p></div>
                                            <button className="campaign-icon-button" aria-label="Create your first campaign" onClick={() => beginPlan()}><ArrowRight size={17} /></button>
                                        </div>
                                    )}
                                </section>
                                <section className="campaign-panel campaign-ideas-panel">
                                    <div className="campaign-panel-heading">
                                        <div><span className="campaign-card-kicker">A LITTLE INSPIRATION</span><h2>Start with a goal</h2></div>
                                        <Lightbulb size={20} className="campaign-heading-icon" />
                                    </div>
                                    <div className="campaign-idea-list">
                                        {GOALS.slice(0, 3).map(({ title, description, icon: Icon }) => (
                                            <button key={title} className="campaign-idea-row" onClick={() => beginPlan(title)}>
                                                <span className="campaign-idea-icon"><Icon size={17} /></span>
                                                <span><strong>{title}</strong><small>{description}</small></span>
                                                <ChevronRight size={17} />
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        )}

                        {section === "campaigns" && (
                            <section className="campaign-panel campaign-full-panel">
                                <div className="campaign-panel-heading">
                                    <div><span className="campaign-card-kicker">YOUR WORKSPACE</span><h2>My campaigns</h2></div>
                                    <button className="campaign-primary campaign-small-primary" onClick={() => beginPlan()}><Plus size={16} /> New campaign</button>
                                </div>
                                {campaigns.length ? (
                                    <div className="campaign-list">
                                        {campaigns.map((campaign) => <CampaignRow key={campaign.id} campaign={campaign} onClick={() => openCampaign(campaign.id)} />)}
                                    </div>
                                ) : <EmptyPanel title="Nothing planned just yet" description="Create your first campaign when you’re ready. Your saved plans will live here." onClick={() => beginPlan()} />}
                            </section>
                        )}

                        {section === "calendar" && (
                            <section className="campaign-panel campaign-full-panel">
                                <div className="campaign-panel-heading">
                                    <div><span className="campaign-card-kicker">YOUR NEXT STEPS</span><h2>Campaign calendar</h2></div>
                                    <CalendarDays size={20} className="campaign-heading-icon" />
                                </div>
                                {campaigns.length ? campaigns.map((campaign) => (
                                    <div key={campaign.id} className="calendar-campaign">
                                        <div className="calendar-date-badge"><span>{formatDate(campaign.createdAt).split(" ")[0]}</span><small>{formatDate(campaign.createdAt).split(" ")[1]}</small></div>
                                        <div className="calendar-campaign-content">
                                            <strong>{campaign.title}</strong><span>{campaign.business} · {campaign.duration} day plan</span>
                                            <div className="calendar-first-task"><Clock3 size={14} /> First up: {campaign.tasks.find((task) => !task.done)?.title || "All steps complete"}</div>
                                        </div>
                                        <button className="campaign-text-link" onClick={() => openCampaign(campaign.id)}>Open plan <ArrowRight size={15} /></button>
                                    </div>
                                )) : <EmptyPanel title="Your calendar is ready" description="Create a campaign to see your upcoming planning steps here." onClick={() => beginPlan()} />}
                            </section>
                        )}

                        {section === "ideas" && (
                            <>
                                <div className="campaign-ideas-intro"><span className="campaign-card-kicker">SMALL STEPS, GOOD MOMENTUM</span><h2>What would you like to work on?</h2><p>Choose a starting point. You can shape the details as you go.</p></div>
                                <div className="campaign-goal-grid">
                                    {GOALS.map(({ title, description, icon: Icon }, index) => (
                                        <button key={title} className="campaign-goal-card" onClick={() => beginPlan(title)}>
                                            <span className={`campaign-goal-icon goal-tone-${index}`}><Icon size={20} /></span>
                                            <strong>{title}</strong><p>{description}</p><span className="campaign-card-link">Build a plan <ArrowRight size={15} /></span>
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                )}

                {page === "wizard" && (
                    <CampaignWizard
                        draft={draft}
                        step={step}
                        isEditing={Boolean(editingId)}
                        onUpdate={updateDraft}
                        onToggleChannel={toggleChannel}
                        onBack={() => step === 0 ? cancelWizard() : setStep((current) => current - 1)}
                        onNext={() => setStep((current) => current + 1)}
                        onCreate={createPlan}
                    />
                )}

                {page === "campaign" && selectedCampaign && (
                    <CampaignDetails
                        campaign={selectedCampaign}
                        tab={campaignTab}
                        onTab={setCampaignTab}
                        onBack={() => changeSection("campaigns")}
                        onToggleTask={(taskId) => toggleTask(selectedCampaign.id, taskId)}
                        onDelete={deleteCampaign}
                        onMarkReady={() => updateCampaign(selectedCampaign.id, (campaign) => ({ ...campaign, status: campaign.status === "Ready to review" ? "Draft" : "Ready to review" }))}
                        onEdit={() => beginPlan(selectedCampaign.goal, selectedCampaign)}
                    />
                )}
            </div>
            <PlannerBottomNav section={page === "campaign" ? "campaigns" : page === "wizard" ? "overview" : section} onChange={changeSection} />
        </main>
    );
};

const StatCard = ({ icon: Icon, label, value, tone }) => (
    <div className="campaign-stat-card">
        <span className={`campaign-stat-icon stat-tone-${tone}`}><Icon size={17} /></span>
        <span className="campaign-stat-copy"><small>{label}</small><strong>{value}</strong></span>
    </div>
);

const CampaignRow = ({ campaign, onClick }) => {
    const finished = campaign.tasks.filter((task) => task.done).length;
    return (
        <button className="campaign-row" onClick={onClick}>
            <span className="campaign-row-icon"><Megaphone size={17} /></span>
            <span className="campaign-row-main"><strong>{campaign.title}</strong><small>{campaign.business}{campaign.location ? ` · ${campaign.location}` : ""}</small></span>
            <span className={`campaign-status ${campaign.status === "Ready to review" ? "status-ready" : ""}`}><span />{campaign.status}</span>
            <span className="campaign-row-progress">{finished}/{campaign.tasks.length} steps</span>
            <ChevronRight size={17} className="campaign-row-chevron" />
        </button>
    );
};

const EmptyPanel = ({ title, description, onClick }) => (
    <div className="campaign-large-empty">
        <span className="campaign-empty-icon"><CalendarDays size={20} /></span>
        <strong>{title}</strong><p>{description}</p>
        <button className="campaign-primary campaign-small-primary" onClick={onClick}><Plus size={16} /> Create a plan</button>
    </div>
);

const CampaignWizard = ({ draft, step, isEditing, onUpdate, onToggleChannel, onBack, onNext, onCreate }) => {
    const canContinue = step === 0
        ? Boolean(draft.goal)
        : step === 1
            ? Boolean(draft.business.trim())
            : step === 2
                ? Boolean(draft.offer.trim() && draft.audience.trim() && draft.channels.length)
                : Number(draft.budget) > 0 && Number(draft.duration) > 0;
    const stepNames = ["Your goal", "Your business", "Offer & audience", "Budget & review"];

    return (
        <section className="campaign-wizard">
            <button className="campaign-back-link" onClick={onBack}><ArrowLeft size={16} /> Back</button>
            <div className="campaign-wizard-layout">
                <aside className="campaign-wizard-aside">
                    <span className="campaign-eyebrow"><span className="campaign-eyebrow-dot" /> CAMPAIGN PLANNER</span>
                    <h1>A good plan starts with <span>one clear goal.</span></h1>
                    <p>Work through a few simple steps. Your plan stays a draft until you’re ready to review it.</p>
                    {draft.brief && <div className="campaign-brief-quote"><Sparkles size={15} /><span>“{draft.brief}”</span></div>}
                    <div className="campaign-step-list">
                        {stepNames.map((name, index) => (
                            <div key={name} className={`campaign-step-item ${index === step ? "step-current" : ""} ${index < step ? "step-done" : ""}`}>
                                <span>{index < step ? <Check size={14} /> : index + 1}</span><strong>{name}</strong>
                            </div>
                        ))}
                    </div>
                </aside>
                <div className="campaign-wizard-card">
                    <div className="campaign-wizard-progress"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
                    <span className="campaign-card-kicker">STEP {step + 1} OF 4</span>
                    {step === 0 && (
                        <div className="campaign-wizard-step">
                            <h2>What would you like to achieve?</h2><p>Choose the outcome that matters most right now.</p>
                            <div className="campaign-choice-grid">
                                {GOALS.map(({ title, description, icon: Icon }) => (
                                    <button key={title} className={`campaign-choice-card ${draft.goal === title ? "choice-selected" : ""}`} onClick={() => onUpdate("goal", title)}>
                                        <span className="campaign-choice-icon"><Icon size={17} /></span><span><strong>{title}</strong><small>{description}</small></span>{draft.goal === title && <Check size={16} className="campaign-choice-check" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    {step === 1 && (
                        <div className="campaign-wizard-step">
                            <h2>Tell us about your business.</h2><p>A little context makes the plan more useful.</p>
                            <label className="campaign-field">Business name<input autoFocus value={draft.business} onChange={(event) => onUpdate("business", event.target.value)} placeholder="e.g. Sunday Flower Studio" maxLength="80" /></label>
                            <div className="campaign-field-row">
                                <label className="campaign-field">What kind of business?<input value={draft.category} onChange={(event) => onUpdate("category", event.target.value)} placeholder="e.g. Florist, café, salon" maxLength="80" /></label>
                                <label className="campaign-field">Where are you based?<span className="campaign-input-with-icon"><MapPin size={16} /><input value={draft.location} onChange={(event) => onUpdate("location", event.target.value)} placeholder="City or neighbourhood" maxLength="80" /></span></label>
                            </div>
                        </div>
                    )}
                    {step === 2 && (
                        <div className="campaign-wizard-step">
                            <h2>Shape the offer.</h2><p>Keep it clear, relevant and easy for a customer to act on.</p>
                            <label className="campaign-field">What are you promoting?<input autoFocus value={draft.offer} onChange={(event) => onUpdate("offer", event.target.value)} placeholder="e.g. A complimentary first consultation" maxLength="100" /></label>
                            <label className="campaign-field">Who do you want to reach?<input value={draft.audience} onChange={(event) => onUpdate("audience", event.target.value)} placeholder="e.g. People who live or work nearby" maxLength="100" /></label>
                            <div className="campaign-field">
                                <span className="campaign-field-label">Where would you like to show up?</span>
                                <div className="campaign-channel-list">
                                    {CHANNELS.map((channel) => (
                                        <button type="button" key={channel.id} className={`campaign-channel-option ${draft.channels.includes(channel.id) ? "channel-selected" : ""}`} onClick={() => onToggleChannel(channel.id)}>
                                            <span className="campaign-checkbox">{draft.channels.includes(channel.id) && <Check size={12} />}</span>
                                            <span><strong>{channel.label}</strong><small>{channel.detail}</small></span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    {step === 3 && (
                        <div className="campaign-wizard-step">
                            <h2>Set a comfortable starting point.</h2><p>These are planning guardrails, not a commitment to spend.</p>
                            <div className="campaign-field-row">
                                <label className="campaign-field">Total campaign budget (₹)<input type="number" min="1" value={draft.budget} onChange={(event) => onUpdate("budget", event.target.value)} /></label>
                                <label className="campaign-field">Plan duration<select value={draft.duration} onChange={(event) => onUpdate("duration", event.target.value)}><option value="7">7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label>
                            </div>
                            <div className="campaign-review-box">
                                <span className="campaign-review-icon"><Check size={17} /></span>
                                <span><strong>Nothing launches automatically.</strong><small>You can review every detail and update the plan before taking action.</small></span>
                            </div>
                            <div className="campaign-review-summary">
                                <span><small>Goal</small><strong>{draft.goal}</strong></span>
                                <span><small>Business</small><strong>{draft.business}</strong></span>
                                <span><small>Planned budget</small><strong>{money(draft.budget)} · {draft.duration} days</strong></span>
                            </div>
                        </div>
                    )}
                    <div className="campaign-wizard-actions">
                        {step > 0 && <button className="campaign-secondary" onClick={onBack} type="button">Back</button>}
                        {step < 3 ? (
                            <button className="campaign-primary" disabled={!canContinue} onClick={onNext}>Continue <ArrowRight size={16} /></button>
                        ) : (
                            <button className="campaign-primary" disabled={!canContinue} onClick={onCreate}><Sparkles size={16} /> {isEditing ? "Save changes" : "Create my plan"}</button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

const CampaignDetails = ({ campaign, tab, onTab, onBack, onToggleTask, onDelete, onMarkReady, onEdit }) => {
    const [copied, setCopied] = useState(false);
    const suggestedCaption = `A little something for our neighbours: ${campaign.offer}. We're here in ${campaign.location || "your neighbourhood"} and would love to see you. Message us to find out more.`;
    const copyCaption = async () => {
        try {
            await navigator.clipboard.writeText(suggestedCaption);
            setCopied(true);
            toast.success("Caption copied.");
            window.setTimeout(() => setCopied(false), 1800);
        } catch (error) {
            console.error("Could not copy the caption.", error);
            toast.error("Could not copy the caption. Please select and copy it manually.");
        }
    };

    return (
        <section className="campaign-detail">
            <button className="campaign-back-link" onClick={onBack}><ArrowLeft size={16} /> All campaigns</button>
            <div className="campaign-detail-hero">
                <span className="campaign-detail-mark"><Megaphone size={21} /></span>
                <div className="campaign-detail-title"><div className="campaign-detail-meta"><span className={`campaign-status ${campaign.status === "Ready to review" ? "status-ready" : ""}`}><span />{campaign.status}</span><span>{campaign.category || "Campaign plan"}</span></div><h1>{campaign.title}</h1><p>{campaign.business}{campaign.location ? ` · ${campaign.location}` : ""} · Created {formatDate(campaign.createdAt)}</p></div>
                <button className="campaign-secondary campaign-edit-button" onClick={onEdit}>Edit plan</button>
            </div>
            <div className="campaign-detail-stat-row">
                <StatCard icon={Target} label="Campaign goal" value={campaign.goal} tone="purple" />
                <StatCard icon={Wallet} label="Planning budget" value={money(campaign.budget)} tone="peach" />
                <StatCard icon={CalendarDays} label="Plan duration" value={`${campaign.duration} days`} tone="blue" />
                <StatCard icon={Check} label="Steps done" value={`${campaign.tasks.filter((task) => task.done).length}/${campaign.tasks.length}`} tone="green" />
            </div>
            <div className="campaign-section-tabs detail-tabs" role="tablist" aria-label="Campaign details">
                {[
                    ["overview", "Overview"],
                    ["tasks", "Your checklist"],
                    ["content", "Content ideas"],
                    ["budget", "Budget & channels"],
                ].map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "is-active" : ""} onClick={() => onTab(id)}>{label}</button>)}
            </div>
            {tab === "overview" && (
                <div className="campaign-dashboard-grid detail-content-grid">
                    <section className="campaign-panel campaign-detail-main">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">THE PLAN</span><h2>Your campaign, one step at a time</h2></div><Sparkles size={19} className="campaign-heading-icon" /></div>
                        <p className="campaign-detail-description">{`A thoughtful ${campaign.duration}-day plan to ${campaign.goal.toLowerCase()} for ${campaign.business}. Start small, review what you learn and adjust before you commit more.`}</p>
                        <TaskList tasks={campaign.tasks.slice(0, 3)} onToggle={onToggleTask} />
                        <button className="campaign-text-link campaign-view-tasks" onClick={() => onTab("tasks")}>See the full checklist <ArrowRight size={15} /></button>
                    </section>
                    <section className="campaign-panel">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">MADE FOR</span><h2>Your audience</h2></div><Users size={19} className="campaign-heading-icon" /></div>
                        <p className="campaign-audience-quote">“{campaign.audience}”</p>
                        <div className="campaign-channel-summary"><span className="campaign-card-kicker">PLANNED CHANNELS</span>{campaign.channels.map((channel) => <span key={channel} className="campaign-channel-pill"><Check size={13} />{channel}</span>)}</div>
                    </section>
                </div>
            )}
            {tab === "tasks" && (
                <section className="campaign-panel campaign-full-panel">
                    <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">A CLEAR NEXT STEP</span><h2>Your campaign checklist</h2></div><span className="campaign-progress-label">{campaign.tasks.filter((task) => task.done).length} of {campaign.tasks.length} done</span></div>
                    <TaskList tasks={campaign.tasks} onToggle={onToggleTask} />
                    <div className="campaign-review-box campaign-safe-note"><span className="campaign-review-icon"><Sparkles size={17} /></span><span><strong>Take it at your own pace.</strong><small>This is your planning checklist. Nothing is published or sent from here.</small></span></div>
                </section>
            )}
            {tab === "content" && (
                <div className="campaign-dashboard-grid detail-content-grid">
                    <section className="campaign-panel campaign-content-card">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">A FIRST DRAFT</span><h2>Social post idea</h2></div><Sparkles size={19} className="campaign-heading-icon" /></div>
                        <p className="campaign-content-caption">{suggestedCaption}</p>
                        <div className="campaign-content-footer"><span>Suggested caption · Edit before you share</span><button className="campaign-secondary campaign-copy-button" onClick={copyCaption}><Copy size={14} />{copied ? "Copied" : "Copy caption"}</button></div>
                    </section>
                    <section className="campaign-panel">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">CREATIVE CHECKLIST</span><h2>Before you post</h2></div><Check size={19} className="campaign-heading-icon" /></div>
                        <ul className="campaign-creative-list"><li><Check size={15} />Use a clear photo of the offer or experience.</li><li><Check size={15} />Include the details a customer needs to decide.</li><li><Check size={15} />Make the next step easy to find.</li></ul>
                    </section>
                </div>
            )}
            {tab === "budget" && (
                <div className="campaign-dashboard-grid detail-content-grid">
                    <section className="campaign-panel">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">YOUR SPENDING GUARDRAIL</span><h2>Budget at a glance</h2></div><Wallet size={19} className="campaign-heading-icon" /></div>
                        <div className="campaign-budget-total"><strong>{money(campaign.budget)}</strong><span>planned across {campaign.duration} days</span></div>
                        <div className="campaign-budget-bar"><span style={{ width: "100%" }} /></div>
                        <p className="campaign-budget-note">This is the maximum you set while planning. Decide how much, if any, to spend before starting an ad.</p>
                    </section>
                    <section className="campaign-panel">
                        <div className="campaign-panel-heading"><div><span className="campaign-card-kicker">YOUR CHANNEL MIX</span><h2>Where you’ll show up</h2></div><BarChart3 size={19} className="campaign-heading-icon" /></div>
                        <div className="campaign-channel-summary">{campaign.channels.map((channel, index) => <div className="campaign-channel-budget" key={channel}><span className={`campaign-channel-dot channel-dot-${index}`} /><span>{channel}</span><strong>{index === 0 ? "Organic" : "Optional spend"}</strong></div>)}</div>
                    </section>
                </div>
            )}
            <div className="campaign-detail-footer">
                <span><Circle size={14} /> You stay in control. This plan won’t launch or spend money automatically.</span>
                <div className="campaign-detail-actions">
                    <button className="campaign-danger-link" onClick={onDelete}><Trash2 size={14} /> Delete plan</button>
                    <button className={`campaign-primary ${campaign.status === "Ready to review" ? "campaign-ready-button" : ""}`} onClick={onMarkReady}>
                        {campaign.status === "Ready to review" ? <><Check size={16} /> Mark as draft</> : <><Check size={16} /> Mark ready to review</>}
                    </button>
                </div>
            </div>
        </section>
    );
};

const TaskList = ({ tasks, onToggle }) => (
    <div className="campaign-task-list">
        {tasks.map((task, index) => (
            <button key={task.id} className={`campaign-task ${task.done ? "task-complete" : ""}`} onClick={() => onToggle(task.id)}>
                <span className="campaign-task-checkbox">{task.done && <Check size={14} />}</span>
                <span className="campaign-task-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{task.title}</strong><span className="campaign-task-action">{task.done ? "Done" : "Mark done"}</span>
            </button>
        ))}
    </div>
);

const PlannerBottomNav = ({ section, onChange }) => (
    <nav className="planner-bottom-nav" aria-label="Planner navigation">
        {[
            ["overview", "Overview", Sparkles],
            ["campaigns", "Plans", Megaphone],
            ["calendar", "Calendar", CalendarDays],
            ["ideas", "Ideas", Lightbulb],
        ].map(([id, label, Icon]) => (
            <button key={id} className={section === id ? "bottom-nav-active" : ""} onClick={() => onChange(id)}>
                <Icon size={18} /><span>{label}</span>
            </button>
        ))}
    </nav>
);
