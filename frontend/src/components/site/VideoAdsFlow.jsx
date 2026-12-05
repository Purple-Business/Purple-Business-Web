import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Check,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Clapperboard,
    Hand,
    Image as ImageIcon,
    Languages,
    Mic,
    Package,
    Pencil,
    Play,
    Plus,
    RotateCcw,
    Shirt,
    Shuffle,
    Sparkles,
    Trash2,
    Upload,
    UserRound,
    Video,
    Wand2,
    X,
} from "lucide-react";
import { toast } from "sonner";
import { LazyVideo } from "./shared";

const STORAGE_KEY = "purple-business-video-ads";

const STEPS = [
    { id: "brief", label: "Your business" },
    { id: "concept", label: "Concept" },
    { id: "actor", label: "Actor" },
    { id: "background", label: "Background" },
    { id: "settings", label: "Video settings" },
    { id: "prompt", label: "Prompt & voice" },
];

const AI_ACTORS = [
    { id: "aanya", name: "Aanya Mehra", src: "/assets/video-ads/actors/aanya.jpg" },
    { id: "aarav", name: "Aarav", src: "/assets/video-ads/actors/aarav.jpg" },
    { id: "anya", name: "Anya", src: "/assets/video-ads/actors/anya.jpg" },
    { id: "arjun", name: "Arjun Iyer", src: "/assets/video-ads/actors/arjun.jpg" },
    { id: "deepa", name: "Deepa Hegde", src: "/assets/video-ads/actors/deepa.jpg" },
    { id: "dev", name: "Dev Khurana", src: "/assets/video-ads/actors/dev.jpg" },
];

const VOICES = [
    { id: "aaditya-calm", name: "Aaditya", style: "Calm and Conversational", gender: "male" },
    { id: "aaditya-deep", name: "Aaditya", style: "Rich, Deep and Suspenseful", gender: "male" },
    { id: "aakash-professional", name: "Aakash Aryan", style: "Calm and Professional", gender: "male" },
    { id: "aakash-supportive", name: "Aakash Aryan", style: "Helpful and Supportive", gender: "male" },
    { id: "aaliyah-helpline", name: "Aaliyah", style: "Calm Paced Helpline Agent", gender: "female" },
    { id: "adarsh-warm", name: "Adarsh", style: "Warm and Emotional", gender: "male" },
];

const LANGUAGES = ["Hinglish (Hindi + English)", "English", "Hindi", "Tamil", "Telugu"];

const PLACEMENTS = [
    { id: "wearing", label: "Wearing", desc: "Avatar wears the product", icon: Shirt },
    { id: "holding", label: "Holding", desc: "Held on a hanger / in hand", icon: Hand },
    { id: "beside", label: "Beside", desc: "Placed next to the actor", icon: Package },
    { id: "background", label: "Background", desc: "Product featured in scene", icon: ImageIcon },
];

const DURATIONS = ["15s", "30s", "60s"];
const RATIOS = ["9:16", "1:1", "16:9"];

const SAMPLE_VIDEOS = {
    testimonial: "/assets/site/videos/ad-4.mp4",
    offer: "/assets/site/videos/ad-1.mp4",
    problem: "/assets/site/videos/ad-5.mp4",
    founder: "/assets/site/videos/ad-2.mp4",
};

const sampleVideoFor = (concept) => SAMPLE_VIDEOS[concept] || "/assets/site/videos/ad-3.mp4";

const GENERATION_STEPS = [
    "Reading your brief",
    "Casting the actor",
    "Writing and cutting scenes",
    "Mixing voice and music",
    "Preparing your preview",
];

const BACKGROUND_GROUPS = [
    {
        label: "Indian",
        items: [
            { id: "banana-grove", name: "Banana grove", src: "/assets/video-ads/backgrounds/banana-grove.jpg" },
            { id: "charminar", name: "Charminar", src: "/assets/video-ads/backgrounds/charminar.jpg" },
        ],
    },
    {
        label: "Indoor",
        items: [
            { id: "art-gallery", name: "Art gallery", src: "/assets/video-ads/backgrounds/art-gallery.jpg" },
            { id: "boutique-lobby", name: "Boutique lobby", src: "/assets/video-ads/backgrounds/boutique-lobby.jpg" },
        ],
    },
    {
        label: "Outdoor",
        items: [
            { id: "outdoor-cafe", name: "Outdoor cafe", src: "/assets/video-ads/backgrounds/outdoor-cafe.jpg" },
            { id: "rooftop-dusk", name: "Rooftop dusk", src: "/assets/video-ads/backgrounds/rooftop-dusk.jpg" },
        ],
    },
];

const ALL_BACKGROUNDS = BACKGROUND_GROUPS.flatMap((group) => group.items);

const CONCEPTS = [
    { id: "testimonial", label: "Testimonial", blurb: "A customer tells it straight to camera." },
    { id: "offer", label: "Offer spotlight", blurb: "Lead with the thing you want people to act on." },
    { id: "problem", label: "Problem to solution", blurb: "Name the everyday problem, then show the fix." },
    { id: "founder", label: "Founder story", blurb: "A short, human intro to why you started." },
];

const EMPTY_DRAFT = {
    mode: "ai",
    business: "",
    offer: "",
    city: "",
    concept: "testimonial",
    scenes: [],
    scenesDirty: false,
    actorMode: "preset",
    actorId: "aanya",
    customActor: null,
    backgroundId: "default",
    customBackground: null,
    backgroundPrompt: "",
    language: "Hinglish (Hindi + English)",
    placement: "holding",
    duration: "15s",
    ratio: "9:16",
    voiceId: "aaditya-calm",
    prompt: "",
};

const conceptById = (id) => CONCEPTS.find((concept) => concept.id === id) || CONCEPTS[0];
const actorById = (id) => AI_ACTORS.find((actor) => actor.id === id) || AI_ACTORS[0];
const voiceById = (id) => VOICES.find((voice) => voice.id === id) || VOICES[0];
const backgroundById = (id) => ALL_BACKGROUNDS.find((background) => background.id === id);
const placementById = (id) => PLACEMENTS.find((placement) => placement.id === id) || PLACEMENTS[1];

const lowerFirst = (value) => (value ? value.charAt(0).toLowerCase() + value.slice(1) : value);

const sceneTimes = (duration) => {
    if (duration === "60s") return ["0:00", "0:06", "0:20", "0:38", "0:52"];
    if (duration === "30s") return ["0:00", "0:04", "0:12", "0:22", "0:27"];
    return ["0:00", "0:03", "0:08", "0:12", "0:14"];
};

const creditsFor = (duration, actorMode) => {
    const base = duration === "60s" ? 32 : duration === "30s" ? 18 : 10;
    return actorMode === "custom" ? base + 2 : base;
};

const buildScenes = (conceptId, draft) => {
    const business = draft.business.trim() || "your business";
    const offer = draft.offer.trim() || "something worth a visit";
    const offerLower = lowerFirst(offer);
    const city = draft.city.trim();
    const stamp = Date.now();

    switch (conceptId) {
        case "offer":
            return [
                { id: `s${stamp}-1`, label: "Hook", script: `“${offer} — this week at ${business}.”` },
                { id: `s${stamp}-2`, label: "Transition", script: "“Here's how it works: walk in, ask for the offer, and we'll take it from there.”" },
                { id: `s${stamp}-3`, label: "Feature", script: `“${offer}. Done properly — no forms, no waiting around.”` },
                { id: `s${stamp}-4`, label: "Proof", script: "“Most people come back for it the following week.”" },
                { id: `s${stamp}-5`, label: "Close", script: city ? `“Come in before the week ends. ${business}, ${city}.”` : "“Come in before the week ends.”" },
            ];
        case "problem":
            return [
                { id: `s${stamp}-1`, label: "Hook", script: `“Still settling for less than ${business} should feel?”` },
                { id: `s${stamp}-2`, label: "Transition", script: "“Most places make it harder than it needs to be.”" },
                { id: `s${stamp}-3`, label: "Feature", script: `“At ${business}, ${offerLower} is the whole point.”` },
                { id: `s${stamp}-4`, label: "Proof", script: "“One visit, and you stop looking elsewhere.”" },
                { id: `s${stamp}-5`, label: "Close", script: "“Try it this week.”" },
            ];
        case "founder":
            return [
                { id: `s${stamp}-1`, label: "Hook", script: `“I started ${business} because I couldn't find this anywhere else.”` },
                { id: `s${stamp}-2`, label: "Transition", script: `“No big team, no shortcuts — just ${offerLower} done the way I'd want it.”` },
                { id: `s${stamp}-3`, label: "Feature", script: city ? `“Every corner of our space in ${city} is built around it.”` : "“Every detail in our space is built around it.”" },
                { id: `s${stamp}-4`, label: "Proof", script: "“People notice. That's the whole point.”" },
                { id: `s${stamp}-5`, label: "Close", script: "“Come see what we've built.”" },
            ];
        case "testimonial":
        default:
            return [
                { id: `s${stamp}-1`, label: "Hook", script: `“I kept coming back to ${business} — and I finally know why.”` },
                { id: `s${stamp}-2`, label: "Transition", script: "“At first it was just a quick stop. Then it became part of my week.”" },
                { id: `s${stamp}-3`, label: "Feature", script: `“${offer} — that's the bit I keep telling people about.”` },
                { id: `s${stamp}-4`, label: "Proof", script: "“You can see it in the little details. Everything feels considered.”" },
                { id: `s${stamp}-5`, label: "Close", script: "“If you're nearby, give it a try. You'll get it.”" },
            ];
    }
};

const buildPrompt = (draft) => {
    const actor = draft.actorMode === "custom" ? draft.customActor?.name || "your actor" : actorById(draft.actorId).name;
    const background =
        draft.backgroundId === "default"
            ? "the actor's default background"
            : draft.backgroundId === "custom"
                ? draft.customBackground?.name || "your uploaded backdrop"
                : backgroundById(draft.backgroundId)?.name || "a studio backdrop";
    const business = draft.business.trim() || "your business";
    const offer = draft.offer.trim() || "your offer";

    return `A ${draft.duration} ${draft.ratio} ${conceptById(draft.concept).label.toLowerCase()} video ad for ${business}, fronted by ${actor}. Open on a strong hook, then cut naturally while the actor speaks. Highlight “${offer}” with the product placement set to ${placementById(draft.placement).label.toLowerCase()}. Backdrop: ${background}. Use ${draft.language} voiceover, ${voiceById(draft.voiceId).name} (${voiceById(draft.voiceId).style}), short on-screen captions, and end on a clear call to action. Keep the edit high-contrast and readable on a phone.`;
};

const readSavedAds = () => {
    try {
        const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Could not load saved video ads.", error);
        return [];
    }
};

const formatDate = (date) =>
    new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(new Date(date));

const readImageFile = (file, maxSize = 900) =>
    new Promise((resolve, reject) => {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
            reject(new Error("Use a JPG, PNG or WebP photo."));
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            reject(new Error("That photo is larger than 10 MB."));
            return;
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Could not read that photo."));
        reader.onload = () => {
            const image = new Image();
            image.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);
                canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", 0.82));
            };
            image.onerror = () => reject(new Error("Could not read that photo."));
            image.src = reader.result;
        };
        reader.readAsDataURL(file);
    });

const matchBackground = (text) => {
    const value = text.toLowerCase();
    if (/(cafe|coffee|street|outdoor|garden|terrace|rooftop|evening)/.test(value)) {
        return value.includes("rooftop") || value.includes("terrace") ? backgroundById("rooftop-dusk") : backgroundById("outdoor-cafe");
    }
    if (/(gallery|studio|indoor|hotel|lobby|room|office|minimal)/.test(value)) {
        return value.includes("hotel") || value.includes("lobby") ? backgroundById("boutique-lobby") : backgroundById("art-gallery");
    }
    if (/(india|temple|monument|market|grove|nature|green|garden)/.test(value)) {
        return value.includes("monument") || value.includes("market") ? backgroundById("charminar") : backgroundById("banana-grove");
    }
    return backgroundById("banana-grove");
};

const ratioClass = (ratio) => {
    if (ratio === "1:1") return "aspect-square";
    if (ratio === "16:9") return "aspect-video";
    return "aspect-[9/16]";
};

export const VideoAdsFlow = () => {
    const [draft, setDraft] = useState(EMPTY_DRAFT);
    const [step, setStep] = useState(0);
    const [started, setStarted] = useState(false);
    const [created, setCreated] = useState(null);
    const [generating, setGenerating] = useState(null);
    const [saved, setSaved] = useState(readSavedAds);
    const [voiceOpen, setVoiceOpen] = useState(false);
    const [editingScene, setEditingScene] = useState(null);
    const [promptOpen, setPromptOpen] = useState(false);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch (error) {
            console.error("Could not save video ads.", error);
        }
    }, [saved]);

    useEffect(() => {
        if (!generating) return undefined;
        if (generating.progress >= 100) {
            const id = setTimeout(() => {
                setSaved((current) => [generating.ad, ...current]);
                setCreated(generating.ad);
                setGenerating(null);
                toast.success(generating.remix ? "Remix saved to your drafts." : "Draft saved in this browser.");
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 650);
            return () => clearTimeout(id);
        }
        const id = setTimeout(() => {
            setGenerating((current) =>
                current ? { ...current, progress: Math.min(100, current.progress + 10) } : current
            );
        }, 280);
        return () => clearTimeout(id);
    }, [generating]);

    const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

    const actorSrc = draft.actorMode === "custom" ? draft.customActor?.src : actorById(draft.actorId).src;
    const actorName = draft.actorMode === "custom" ? draft.customActor?.name || "Your actor" : actorById(draft.actorId).name;
    const backgroundSrc =
        draft.backgroundId === "custom"
            ? draft.customBackground?.src
            : draft.backgroundId === "default"
                ? null
                : backgroundById(draft.backgroundId)?.src;
    const backgroundName =
        draft.backgroundId === "custom"
            ? draft.customBackground?.name || "Your photo"
            : draft.backgroundId === "default"
                ? "Actor's default background"
                : backgroundById(draft.backgroundId)?.name || "Studio backdrop";

    const times = sceneTimes(draft.duration);
    const credits = creditsFor(draft.duration, draft.actorMode);
    const progress = Math.round(((step + 1) / STEPS.length) * 100);

    const startFlow = (mode) => {
        setDraft({
            ...EMPTY_DRAFT,
            mode,
            actorMode: mode === "human" ? "custom" : "preset",
            actorId: mode === "human" ? null : "aanya",
        });
        setStarted(true);
        setCreated(null);
        setGenerating(null);
        setStep(0);
        setEditingScene(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const resetAll = () => {
        setDraft(EMPTY_DRAFT);
        setStarted(false);
        setCreated(null);
        setGenerating(null);
        setStep(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goNext = () => {
        if (step === 0 && draft.scenes.length === 0) {
            const concept = conceptById(draft.concept);
            setDraft((current) => ({ ...current, scenes: buildScenes(concept.id, current) }));
        }
        if (step === 4) {
            setDraft((current) => (current.prompt.trim() ? current : { ...current, prompt: buildPrompt(current) }));
        }
        setStep((current) => Math.min(current + 1, STEPS.length - 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goBack = () => {
        setStep((current) => Math.max(current - 1, 0));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cycleConcept = (direction) => {
        if (draft.scenesDirty && !window.confirm("Switch concept and rebuild the script? Your edits to this script will be replaced.")) {
            return;
        }
        const index = CONCEPTS.findIndex((concept) => concept.id === draft.concept);
        const next = CONCEPTS[(index + direction + CONCEPTS.length) % CONCEPTS.length];
        setDraft((current) => ({
            ...current,
            concept: next.id,
            scenes: buildScenes(next.id, current),
            scenesDirty: false,
            prompt: "",
        }));
        setEditingScene(null);
    };

    const regenerateScenes = () => {
        if (draft.scenesDirty && !window.confirm("Rebuild the script from your business details? Your edits will be replaced.")) {
            return;
        }
        setDraft((current) => ({
            ...current,
            scenes: buildScenes(current.concept, current),
            scenesDirty: false,
            prompt: "",
        }));
        setEditingScene(null);
        toast.success("Script rebuilt from your business details.");
    };

    const updateScene = (id, script) =>
        setDraft((current) => ({
            ...current,
            scenesDirty: true,
            scenes: current.scenes.map((scene) => (scene.id === id ? { ...scene, script } : scene)),
        }));

    const addScene = () =>
        setDraft((current) => ({
            ...current,
            scenesDirty: true,
            scenes: [
                ...current.scenes,
                { id: `s${Date.now()}`, label: `Scene ${current.scenes.length + 1}`, script: "" },
            ],
        }));

    const moveScene = (index, direction) =>
        setDraft((current) => {
            const target = index + direction;
            if (target < 0 || target >= current.scenes.length) return current;
            const scenes = [...current.scenes];
            [scenes[index], scenes[target]] = [scenes[target], scenes[index]];
            return { ...current, scenesDirty: true, scenes };
        });

    const uploadActor = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        try {
            const src = await readImageFile(file, 900);
            setDraft((current) => ({
                ...current,
                actorMode: "custom",
                actorId: null,
                customActor: { src, name: current.customActor?.name || "" },
            }));
            toast.success("Your actor photo is ready.");
        } catch (error) {
            toast.error(error.message);
        }
    };

    const uploadBackground = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        try {
            const src = await readImageFile(file, 1000);
            setDraft((current) => ({
                ...current,
                backgroundId: "custom",
                customBackground: { src, name: "Your uploaded photo" },
            }));
            toast.success("Background photo added.");
        } catch (error) {
            toast.error(error.message);
        }
    };

    const describeBackground = (value) => {
        const match = matchBackground(value);
        setDraft((current) => ({
            ...current,
            backgroundId: match.id,
            customBackground: null,
            backgroundPrompt: value.trim(),
        }));
        toast.success(`Closest sample backdrop: ${match.name}.`);
    };

    const regeneratePrompt = () => {
        setDraft((current) => ({ ...current, prompt: buildPrompt(current) }));
        toast.success("Prompt regenerated.");
    };

    const canContinue = useMemo(() => {
        if (step === 0) return Boolean(draft.business.trim() && draft.offer.trim());
        if (step === 1) return draft.scenes.length > 0 && draft.scenes.every((scene) => scene.script.trim());
        if (step === 2) return draft.actorMode === "custom" ? Boolean(draft.customActor?.src) : Boolean(draft.actorId);
        if (step === 3) return Boolean(draft.backgroundId);
        if (step === 4) return true;
        return Boolean(draft.prompt.trim());
    }, [draft, step]);

    const startGeneration = (ad, remix = false) => {
        setVoiceOpen(false);
        setCreated(null);
        setGenerating({ ad, remix, progress: 0 });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const createAd = () => {
        if (!draft.prompt.trim()) {
            toast.error("Add a creative prompt before generating.");
            return;
        }
        startGeneration({
            ...draft,
            id: `${Date.now()}`,
            status: "Draft",
            credits,
            actorName,
            backgroundName,
            createdAt: new Date().toISOString(),
            remixOf: null,
        });
    };

    const remixAd = (ad) => {
        const conceptIndex = CONCEPTS.findIndex((concept) => concept.id === ad.concept);
        const nextConcept = CONCEPTS[(conceptIndex + 1) % CONCEPTS.length];
        const nextVoice = VOICES[(VOICES.findIndex((voice) => voice.id === ad.voiceId) + 1) % VOICES.length];
        const nextActor = AI_ACTORS[(AI_ACTORS.findIndex((actor) => actor.id === ad.actorId) + 1) % AI_ACTORS.length];
        const keepCustomActor = ad.actorMode === "custom";

        const remix = {
            ...ad,
            ...EMPTY_DRAFT,
            ...ad,
            id: `${Date.now()}`,
            concept: nextConcept.id,
            actorMode: keepCustomActor ? "custom" : "preset",
            actorId: keepCustomActor ? null : nextActor.id,
            customActor: keepCustomActor ? ad.customActor : null,
            voiceId: nextVoice.id,
            prompt: "",
            status: "Draft",
            createdAt: new Date().toISOString(),
            remixOf: ad.id,
            remixCount: (ad.remixCount || 0) + 1,
        };
        const actorNameForRemix = keepCustomActor ? ad.actorName : nextActor.name;
        const adForRemix = { ...remix, scenes: buildScenes(nextConcept.id, remix), actorName: actorNameForRemix };
        adForRemix.prompt = buildPrompt(adForRemix);
        adForRemix.credits = creditsFor(adForRemix.duration, adForRemix.actorMode);

        setDraft({ ...adForRemix, scenes: adForRemix.scenes.map((scene) => ({ ...scene })) });
        setStarted(true);
        setEditingScene(null);
        setStep(5);
        startGeneration(adForRemix, true);
    };

    const openSaved = (ad) => {
        setDraft({
            ...EMPTY_DRAFT,
            ...ad,
            scenes: (ad.scenes || []).map((scene) => ({ ...scene })),
        });
        setStarted(true);
        setCreated(null);
        setGenerating(null);
        setStep(5);
        setEditingScene(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteSaved = (ad) => {
        if (!window.confirm("Delete this saved ad draft? This cannot be undone.")) return;
        setSaved((current) => current.filter((item) => item.id !== ad.id));
        if (created?.id === ad.id) setCreated(null);
        toast.success("Draft deleted.");
    };

    const stageProps = {
        draft,
        update,
        actorSrc,
        actorName,
        backgroundSrc,
        backgroundName,
        times,
        uploadActor,
        uploadBackground,
        describeBackground,
        cycleConcept,
        regenerateScenes,
        editingScene,
        setEditingScene,
        updateScene,
        addScene,
        moveScene,
        setVoiceOpen,
        credits,
        regeneratePrompt,
        promptOpen,
        setPromptOpen,
    };

    return (
        <main className="min-h-screen bg-paper px-3 pb-16 pt-28 sm:px-5 sm:pt-36" data-testid="video-ads-flow">
            <div className="mx-auto w-full max-w-[1200px]">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-ink"
                        >
                            <ArrowLeft className="h-4 w-4" /> Purple Business
                        </Link>
                        <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
                            Make your first video ad.
                        </h1>
                        <p className="mt-4 max-w-xl text-base text-neutral-600">
                            Two ways to make it — with an AI actor, or with your own. Same steps either way: concept,
                            script, backdrop, voice and format.
                        </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
                        <span className="inline-flex items-center gap-2">
                            <Clapperboard className="h-4 w-4" /> {saved.length} saved
                        </span>
                        {(started || created) && (
                            <button
                                onClick={resetAll}
                                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 normal-case tracking-normal text-ink transition-colors hover:border-ink"
                            >
                                <RotateCcw className="h-4 w-4" /> Start over
                            </button>
                        )}
                    </div>
                </div>

                <div className="mt-8 overflow-hidden rounded-[2rem] bg-white p-5 sm:rounded-[3rem] sm:p-10">
                    {generating ? (
                        <GeneratingPanel generating={generating} />
                    ) : !started ? (
                        <ChoiceScreen onChoose={startFlow} />
                    ) : created ? (
                        <SuccessPanel
                            ad={created}
                            draft={draft}
                            actorSrc={actorSrc}
                            backgroundSrc={backgroundSrc}
                            onEdit={() => {
                                setCreated(null);
                                setStep(5);
                            }}
                            onRemix={() => remixAd(created)}
                            onAgain={resetAll}
                        />
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
                            <div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                        {draft.mode === "human" ? "Human creation" : "AI creation"} · Step {step + 1} of {STEPS.length}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                        {progress}% complete
                                    </span>
                                </div>
                                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper">
                                    <div className="h-full rounded-full bg-ink transition-all" style={{ width: `${progress}%` }} />
                                </div>

                                <div className="mt-7">
                                    {step === 0 && <BriefStep {...stageProps} />}
                                    {step === 1 && <ConceptStep {...stageProps} />}
                                    {step === 2 && <ActorStep {...stageProps} />}
                                    {step === 3 && <BackgroundStep {...stageProps} />}
                                    {step === 4 && <SettingsStep {...stageProps} />}
                                    {step === 5 && <PromptStep {...stageProps} />}
                                </div>

                                <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-neutral-100 pt-6">
                                    {step > 0 && (
                                        <button
                                            onClick={goBack}
                                            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-ink"
                                        >
                                            <ArrowLeft className="h-4 w-4" /> Back
                                        </button>
                                    )}
                                    <div className="ml-auto flex items-center gap-3">
                                        {step < STEPS.length - 1 ? (
                                            <button
                                                data-testid="va-continue"
                                                disabled={!canContinue}
                                                onClick={goNext}
                                                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                                            >
                                                Continue <ArrowRight className="h-4 w-4" />
                                            </button>
                                        ) : (
                                            <button
                                                data-testid="va-generate"
                                                disabled={!canContinue}
                                                onClick={createAd}
                                                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                                            >
                                                <Video className="h-4 w-4" /> Generate AI video ad
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <PreviewCard
                                draft={draft}
                                actorSrc={actorSrc}
                                actorName={actorName}
                                backgroundSrc={backgroundSrc}
                            />

                        </div>
                    )}
                </div>

                {saved.length > 0 && (
                    <section id="saved" className="mt-5 rounded-[2rem] bg-white p-6 sm:rounded-[3rem] sm:p-10">
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                                    Your video ads
                                </h2>
                                <p className="mt-2 text-sm text-neutral-500">
                                    Drafts saved in this browser. Nothing is published or charged from here.
                                </p>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
                                {saved.length} {saved.length === 1 ? "draft" : "drafts"}
                            </span>
                        </div>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {saved.map((ad) => (
                                <SavedCard
                                    key={ad.id}
                                    ad={ad}
                                    onOpen={() => openSaved(ad)}
                                    onDelete={() => deleteSaved(ad)}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {voiceOpen && (
                <VoiceSheet
                    selected={draft.voiceId}
                    onSelect={(id) => {
                        update("voiceId", id);
                        setVoiceOpen(false);
                        toast.success(`Voice set to ${voiceById(id).name}.`);
                    }}
                    onClose={() => setVoiceOpen(false)}
                />
            )}
        </main>
    );
};

const ChoiceScreen = ({ onChoose }) => (
    <div className="pb-2">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            How do you want to make it?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500">
            Pick a starting point. Both paths take you through the same builder — you can switch actor type later.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <button
                data-testid="va-choose-human"
                onClick={() => onChoose("human")}
                className="group relative flex flex-col items-start rounded-[1.75rem] border border-neutral-200 bg-white p-6 text-left transition-colors hover:border-ink"
            >
                <span className="absolute right-5 top-5 rounded-full bg-paper px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                    Your people
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
                    <UserRound className="h-5 w-5" />
                </span>
                <strong className="mt-5 font-display text-xl font-bold text-ink">Human creation</strong>
                <span className="mt-2 text-sm leading-relaxed text-neutral-500">
                    Upload a photo of yourself or someone from your team. The ad is built around a real face.
                </span>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-xs font-bold text-ink transition-colors group-hover:border-ink">
                    Start with my actor <ArrowRight className="h-3.5 w-3.5" />
                </span>
            </button>

            <button
                data-testid="va-choose-ai"
                onClick={() => onChoose("ai")}
                className="group relative flex flex-col items-start rounded-[1.75rem] border border-neutral-200 bg-white p-6 text-left transition-colors hover:border-ink"
            >
                <span className="absolute right-5 top-5 rounded-full bg-ink px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
                    Fastest
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
                    <Sparkles className="h-5 w-5" />
                </span>
                <strong className="mt-5 font-display text-xl font-bold text-ink">AI creation</strong>
                <span className="mt-2 text-sm leading-relaxed text-neutral-500">
                    Choose a preset AI actor and let Purple write, cast and cut the ad from your offer.
                </span>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white">
                    Start with an AI actor <ArrowRight className="h-3.5 w-3.5" />
                </span>
            </button>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
            <Sparkles className="mt-0.5 h-4 w-4 flex-none text-ink" />
            <p className="text-xs leading-relaxed text-neutral-600">
                This is a preview builder. Rendering isn’t switched on here — your work is saved as a draft in this
                browser, and no credits are spent.
            </p>
        </div>
    </div>
);

const StepHeading = ({ title, copy }) => (
    <>
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-500">{copy}</p>
    </>
);

const Field = ({ label, hint, children }) => (
    <label className="block">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">{label}</span>
        {children}
        {hint && <span className="mt-1.5 block text-xs text-neutral-400">{hint}</span>}
    </label>
);

const inputClass =
    "mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3.5 text-sm font-bold text-ink outline-none transition-colors placeholder:font-semibold placeholder:text-neutral-300 focus:border-ink";

const Segmented = ({ options, value, onChange, format = (option) => option }) => (
    <div className="mt-2 flex gap-1 rounded-xl border border-neutral-200 bg-paper p-1">
        {options.map((option) => (
            <button
                key={option}
                onClick={() => onChange(option)}
                className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                    value === option ? "bg-ink text-white" : "text-neutral-500 hover:text-ink"
                }`}
            >
                {format(option)}
            </button>
        ))}
    </div>
);

const BriefStep = ({ draft, update }) => (
    <div>
        <StepHeading
            title="Start with your business."
            copy="The script, on-screen text and end card are all written around this."
        />
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <Field label="Business name">
                <input
                    data-testid="va-business-input"
                    value={draft.business}
                    onChange={(event) => update("business", event.target.value)}
                    placeholder="e.g. Sunday Flower Studio"
                    maxLength={80}
                    className={inputClass}
                />
            </Field>
            <Field label="City or neighbourhood">
                <input
                    value={draft.city}
                    onChange={(event) => update("city", event.target.value)}
                    placeholder="e.g. Indiranagar, Bengaluru"
                    maxLength={80}
                    className={inputClass}
                />
            </Field>
            <div className="sm:col-span-2">
                <Field label="What are you promoting?" hint="Be specific — this becomes the hook and the end card.">
                    <input
                        data-testid="va-offer-input"
                        value={draft.offer}
                        onChange={(event) => update("offer", event.target.value)}
                        placeholder="e.g. A complimentary first consultation this month"
                        maxLength={120}
                        className={inputClass}
                    />
                </Field>
            </div>
        </div>
        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
            <span className="grid h-8 w-8 flex-none place-items-center rounded-xl bg-white text-ink">
                {draft.mode === "human" ? <UserRound className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            </span>
            <p className="text-xs leading-relaxed text-neutral-600">
                {draft.mode === "human"
                    ? "Human creation: you’ll upload your actor’s photo in step 3. Use someone you have permission to feature."
                    : "AI creation: you’ll pick a preset AI actor in step 3. You can still switch to your own actor there."}
            </p>
        </div>
    </div>
);

const ConceptStep = ({
    draft,
    cycleConcept,
    regenerateScenes,
    editingScene,
    setEditingScene,
    updateScene,
    addScene,
    moveScene,
    actorSrc,
    backgroundSrc,
    times,
}) => {
    const concept = conceptById(draft.concept);
    const index = CONCEPTS.findIndex((item) => item.id === draft.concept);

    return (
        <div>
            <StepHeading
                title="Select a concept."
                copy="Pick the structure, then edit any line. Scenes carry the actor and backdrop you choose next."
            />

            <div className="mt-6 flex items-center justify-between gap-2 rounded-full border border-neutral-200 bg-white p-1.5">
                <button
                    onClick={() => cycleConcept(-1)}
                    aria-label="Previous concept"
                    className="grid h-9 w-9 flex-none place-items-center rounded-full text-ink transition-colors hover:bg-paper"
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0 text-center">
                    <p className="font-display text-sm font-bold text-ink">
                        Concept {index + 1} of {CONCEPTS.length}
                    </p>
                    <p className="text-xs text-neutral-500">
                        {concept.label} · {concept.blurb}
                    </p>
                </div>
                <button
                    onClick={() => cycleConcept(1)}
                    aria-label="Next concept"
                    className="grid h-9 w-9 flex-none place-items-center rounded-full text-ink transition-colors hover:bg-paper"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                    Concept {index + 1} script
                </span>
                <div className="flex items-center gap-2">
                    <button
                        onClick={regenerateScenes}
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-2 text-[11px] font-bold text-ink transition-colors hover:border-ink"
                    >
                        <Wand2 className="h-3.5 w-3.5" /> Rewrite
                    </button>
                    <button
                        onClick={addScene}
                        className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-2 text-[11px] font-bold text-ink transition-colors hover:bg-neutral-200"
                    >
                        <Plus className="h-3.5 w-3.5" /> Add scene
                    </button>
                </div>
            </div>

            <div className="mt-3 space-y-3">
                {draft.scenes.map((scene, sceneIndex) => {
                    const editing = editingScene === scene.id;
                    return (
                        <article key={scene.id} className="rounded-2xl border border-neutral-200 bg-white p-4">
                            <div className="flex gap-3">
                                <span className="w-10 flex-none pt-0.5 text-[10px] font-bold text-neutral-400">
                                    {times[sceneIndex] || "—"}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-display text-sm font-bold text-ink">{scene.label}</h3>
                                        <span className="rounded-full bg-paper px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-neutral-500">
                                            Scene {sceneIndex + 1}
                                        </span>
                                    </div>

                                    <div className="mt-3 flex gap-2.5">
                                        <div className="flex flex-none flex-col gap-1.5">
                                            <span className="h-11 w-9 overflow-hidden rounded-lg bg-paper">
                                                {actorSrc ? (
                                                    <img src={actorSrc} alt="" className="h-full w-full object-cover" />
                                                ) : (
                                                    <span className="grid h-full w-full place-items-center text-neutral-400">
                                                        <UserRound className="h-4 w-4" />
                                                    </span>
                                                )}
                                            </span>
                                            <span className="h-9 w-9 overflow-hidden rounded-lg bg-paper">
                                                {backgroundSrc ? (
                                                    <img src={backgroundSrc} alt="" className="h-full w-full object-cover" />
                                                ) : (
                                                    <span className="grid h-full w-full place-items-center text-neutral-400">
                                                        <ImageIcon className="h-3.5 w-3.5" />
                                                    </span>
                                                )}
                                            </span>
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            {editing ? (
                                                <>
                                                    <textarea
                                                        autoFocus
                                                        rows={3}
                                                        value={scene.script}
                                                        onChange={(event) => updateScene(scene.id, event.target.value)}
                                                        maxLength={220}
                                                        className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm leading-relaxed text-ink outline-none focus:border-ink"
                                                    />
                                                    <button
                                                        onClick={() => setEditingScene(null)}
                                                        className="mt-1.5 text-[11px] font-bold text-ink underline underline-offset-4"
                                                    >
                                                        Done
                                                    </button>
                                                </>
                                            ) : (
                                                <p className="text-sm leading-relaxed text-neutral-600">“{scene.script}”</p>
                                            )}
                                        </div>
                                    </div>

                                    {!editing && (
                                        <div className="mt-3 flex items-center gap-2">
                                            <button
                                                onClick={() => setEditingScene(scene.id)}
                                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-[11px] font-bold text-ink transition-colors hover:border-ink"
                                            >
                                                <Pencil className="h-3.5 w-3.5" /> Edit
                                            </button>
                                            <button
                                                onClick={() => moveScene(sceneIndex, -1)}
                                                disabled={sceneIndex === 0}
                                                aria-label={`Move ${scene.label} up`}
                                                className="grid h-9 w-9 place-items-center rounded-xl border border-neutral-200 text-ink transition-colors hover:border-ink disabled:opacity-30"
                                            >
                                                <ArrowUp className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                onClick={() => moveScene(sceneIndex, 1)}
                                                disabled={sceneIndex === draft.scenes.length - 1}
                                                aria-label={`Move ${scene.label} down`}
                                                className="grid h-9 w-9 place-items-center rounded-xl border border-neutral-200 text-ink transition-colors hover:border-ink disabled:opacity-30"
                                            >
                                                <ArrowDown className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    );
};

const ActorStep = ({
    draft,
    update,
    uploadActor,
    setVoiceOpen,
}) => {
    const custom = draft.actorMode === "custom";

    return (
        <div>
            <StepHeading
                title="Select an actor."
                copy={custom ? "Upload your own actor and pick the voice they speak with." : "Choose a preset AI actor for the ad."}
            />

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-full border border-neutral-200 bg-paper p-1.5">
                <button
                    data-testid="va-actor-tab-preset"
                    onClick={() => {
                        update("actorMode", "preset");
                        if (!draft.actorId) update("actorId", AI_ACTORS[0].id);
                    }}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-2.5 text-xs font-bold transition-colors ${
                        !custom ? "bg-white text-ink shadow-sm" : "text-neutral-500 hover:text-ink"
                    }`}
                >
                    <Sparkles className="h-3.5 w-3.5" /> Preset actors
                </button>
                <button
                    data-testid="va-actor-tab-custom"
                    onClick={() => update("actorMode", "custom")}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-2.5 text-xs font-bold transition-colors ${
                        custom ? "bg-white text-ink shadow-sm" : "text-neutral-500 hover:text-ink"
                    }`}
                >
                    <UserRound className="h-3.5 w-3.5" /> Custom actor
                </button>
            </div>

            {custom ? (
                <div className="mt-5 space-y-4">
                    {draft.customActor?.src ? (
                        <div className="rounded-2xl border border-neutral-200 p-4">
                            <div className="flex items-center gap-4">
                                <span className="h-24 w-20 flex-none overflow-hidden rounded-xl bg-paper">
                                    <img src={draft.customActor.src} alt="Your actor" className="h-full w-full object-cover" />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">Your actor</p>
                                    <input
                                        value={draft.customActor.name}
                                        onChange={(event) =>
                                            update("customActor", { ...draft.customActor, name: event.target.value })
                                        }
                                        placeholder="Actor name (optional)"
                                        maxLength={40}
                                        className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm font-bold text-ink outline-none focus:border-ink"
                                    />
                                    <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold text-ink underline underline-offset-4">
                                        Replace photo
                                        <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={uploadActor} />
                                    </label>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <label
                            data-testid="va-custom-upload"
                            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-paper px-5 py-10 text-center transition-colors hover:border-ink"
                        >
                            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink">
                                <Upload className="h-5 w-5" />
                            </span>
                            <strong className="mt-4 font-display text-sm font-bold text-ink">Upload your own actor</strong>
                            <span className="mt-1 text-xs text-neutral-500">JPG, PNG or WebP · max 10 MB</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={uploadActor} />
                        </label>
                    )}

                    <p className="text-[11px] leading-relaxed text-neutral-400">
                        Your photo is compressed and stored in this browser only. Use a photo you have permission to
                        feature.
                    </p>
                </div>
            ) : (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {AI_ACTORS.map((actor) => {
                        const selected = draft.actorId === actor.id;
                        return (
                            <button
                                key={actor.id}
                                onClick={() => update("actorId", actor.id)}
                                aria-pressed={selected}
                                className={`group relative overflow-hidden rounded-2xl border-2 text-left transition-colors ${
                                    selected ? "border-ink" : "border-transparent hover:border-neutral-300"
                                }`}
                            >
                                <span className="block aspect-[4/5] bg-paper">
                                    <img src={actor.src} alt={actor.name} className="h-full w-full object-cover" />
                                </span>
                                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2.5 pt-8">
                                    <span className="block text-xs font-bold text-white">{actor.name}</span>
                                </span>
                                {selected && (
                                    <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white text-ink shadow">
                                        <Check className="h-3.5 w-3.5" />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}

            <button
                onClick={() => setVoiceOpen(true)}
                className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-neutral-200 px-4 py-3.5 text-left transition-colors hover:border-ink"
            >
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-paper text-ink">
                    <Mic className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">Voice</span>
                    <span className="block truncate text-sm font-bold text-ink">
                        {voiceById(draft.voiceId).name} · {voiceById(draft.voiceId).style}
                    </span>
                </span>
                <span className="text-[11px] font-bold text-ink underline underline-offset-4">Change</span>
            </button>

            <p className="mt-4 text-[11px] leading-relaxed text-neutral-400">
                Preset actors are synthetic. Prefer a real face? Switch to Custom actor — it's the human creation path.
            </p>
        </div>
    );
};

const BackgroundStep = ({
    draft,
    update,
    uploadBackground,
    describeBackground,
    setPromptOpen,
    promptOpen,
}) => {
    const [description, setDescription] = useState("");

    return (
        <div>
            <StepHeading title="Select a background." copy="Set the backdrop for every scene. You can change it per concept later." />

            <button
                onClick={() => update("backgroundId", "default")}
                className={`mt-6 flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
                    draft.backgroundId === "default" ? "border-ink bg-paper" : "border-neutral-200 hover:border-neutral-400"
                }`}
            >
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-paper text-ink">
                    <UserRound className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-bold text-ink">Actor's default background</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500">
                        Keep the actor's built-in background — no extra composition needed.
                    </span>
                </span>
                <span
                    className={`grid h-5 w-5 flex-none place-items-center rounded-full border ${
                        draft.backgroundId === "default" ? "border-ink bg-ink text-white" : "border-neutral-300"
                    }`}
                >
                    {draft.backgroundId === "default" && <Check className="h-3 w-3" />}
                </span>
            </button>

            <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Use custom background</span>
                {draft.backgroundPrompt && (
                    <span className="max-w-[45%] truncate text-[10px] font-bold text-neutral-400">“{draft.backgroundPrompt}”</span>
                )}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-3 text-xs font-bold text-ink transition-colors hover:border-ink">
                    <Upload className="h-4 w-4" /> Upload photo
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={uploadBackground} />
                </label>
                <button
                    onClick={() => setPromptOpen((value) => !value)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-3 text-xs font-bold text-ink transition-colors hover:border-ink"
                >
                    <Sparkles className="h-4 w-4" /> Describe with AI
                </button>
            </div>

            {promptOpen && (
                <div className="mt-3 rounded-2xl border border-neutral-200 p-3">
                    <label className="block">
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                            Describe the backdrop
                        </span>
                        <input
                            autoFocus
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            placeholder="e.g. a sunny outdoor cafe with plants"
                            maxLength={120}
                            className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm font-bold text-ink outline-none focus:border-ink"
                        />
                    </label>
                    <button
                        onClick={() => {
                            if (!description.trim()) {
                                toast.error("Describe the backdrop first.");
                                return;
                            }
                            describeBackground(description);
                            setPromptOpen(false);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11px] font-bold text-white"
                    >
                        <Wand2 className="h-3.5 w-3.5" /> Find closest sample
                    </button>
                    <p className="mt-2 text-[10px] leading-relaxed text-neutral-400">
                        This preview matches your description to the closest backdrop in the sample library.
                    </p>
                </div>
            )}

            {draft.backgroundId === "custom" && draft.customBackground?.src && (
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200 p-3">
                    <span className="h-14 w-14 flex-none overflow-hidden rounded-xl bg-paper">
                        <img src={draft.customBackground.src} alt="Your background" className="h-full w-full object-cover" />
                    </span>
                    <span className="min-w-0 flex-1 text-xs font-bold text-ink">Your uploaded photo is selected</span>
                    <button
                        onClick={() => update("backgroundId", "default")}
                        className="text-[11px] font-bold text-neutral-500 underline underline-offset-4"
                    >
                        Remove
                    </button>
                </div>
            )}

            <div className="mt-7 space-y-5">
                {BACKGROUND_GROUPS.map((group) => (
                    <div key={group.label}>
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">{group.label}</span>
                        <div className="mt-2 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                            {group.items.map((background) => {
                                const selected = draft.backgroundId === background.id;
                                return (
                                    <button
                                        key={background.id}
                                        onClick={() => update("backgroundId", background.id)}
                                        aria-pressed={selected}
                                        className="group text-left"
                                    >
                                        <span
                                            className={`relative block aspect-[4/3] overflow-hidden rounded-xl border-2 transition-colors ${
                                                selected ? "border-ink" : "border-transparent"
                                            }`}
                                        >
                                            <img
                                                src={background.src}
                                                alt={background.name}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            {selected && (
                                                <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-white text-ink shadow">
                                                    <Check className="h-3 w-3" />
                                                </span>
                                            )}
                                        </span>
                                        <span className="mt-1.5 block truncate text-[10px] font-bold text-neutral-600">
                                            {background.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsStep = ({ draft, update, credits }) => (
    <div>
        <StepHeading title="Video settings." copy="Length, format and how the product appears in the scene." />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-paper px-4 py-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                <Sparkles className="h-4 w-4" /> Estimated: {credits.toFixed(1)} credits
            </span>
            <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                No credits spent in preview
            </span>
        </div>

        <div className="mt-6">
            <button
                onClick={() => update("language", LANGUAGES[0])}
                className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 px-4 py-3.5 text-left transition-colors hover:border-ink"
            >
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-paper text-ink">
                    <Languages className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">Script language</span>
                    <span className="block truncate text-sm font-bold text-ink">{draft.language}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none rotate-90 text-neutral-400" />
            </button>
            <div className="mt-2">
                <Segmented
                    options={LANGUAGES}
                    value={draft.language}
                    onChange={(value) => update("language", value)}
                    format={(value) => value.split(" (")[0]}
                />
            </div>
        </div>

        <div className="mt-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Product placement</span>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PLACEMENTS.map(({ id, label, desc, icon: Icon }) => {
                    const selected = draft.placement === id;
                    return (
                        <button
                            key={id}
                            onClick={() => update("placement", id)}
                            aria-pressed={selected}
                            className={`rounded-2xl border p-3 text-left transition-colors ${
                                selected ? "border-ink bg-paper" : "border-neutral-200 hover:border-neutral-400"
                            }`}
                        >
                            <Icon className={`h-4 w-4 ${selected ? "text-ink" : "text-neutral-400"}`} />
                            <span className="mt-2 block text-xs font-bold text-ink">{label}</span>
                            <span className="mt-0.5 block text-[10px] leading-snug text-neutral-500">{desc}</span>
                        </button>
                    );
                })}
            </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Duration</span>
                <Segmented options={DURATIONS} value={draft.duration} onChange={(value) => update("duration", value)} />
            </div>
            <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Ratio</span>
                <Segmented options={RATIOS} value={draft.ratio} onChange={(value) => update("ratio", value)} />
            </div>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-neutral-400">
            Credit estimates are indicative and scale with length. Custom actors add 2 credits. Nothing is charged in
            this preview.
        </p>
    </div>
);

const PromptStep = ({
    draft,
    update,
    regeneratePrompt,
    setVoiceOpen,
}) => (
    <div>
        <StepHeading title="Creative prompt & voice." copy="This is the direction the render is built from. Edit anything." />

        <div className="mt-6 rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Creative prompt</span>
                <button
                    onClick={regeneratePrompt}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink transition-colors hover:text-neutral-500"
                >
                    <RotateCcw className="h-3.5 w-3.5" /> Regenerate
                </button>
            </div>
            <textarea
                rows={5}
                value={draft.prompt}
                onChange={(event) => update("prompt", event.target.value)}
                maxLength={900}
                className="mt-2 w-full resize-none rounded-xl bg-paper px-3 py-3 text-sm leading-relaxed text-ink outline-none focus:ring-1 focus:ring-ink"
            />
            <p className="mt-1 text-[10px] text-neutral-400">{draft.prompt.length}/900</p>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Duration</span>
                <Segmented options={DURATIONS} value={draft.duration} onChange={(value) => update("duration", value)} />
            </div>
            <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">Ratio</span>
                <Segmented options={RATIOS} value={draft.ratio} onChange={(value) => update("ratio", value)} />
            </div>
        </div>

        <div className="mt-6 rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-paper text-ink">
                    <Languages className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">Language & audio dubbing</span>
                    <span className="mt-0.5 block text-sm font-bold text-ink">{draft.language}</span>
                    <span className="block text-[11px] text-neutral-500">Dubbing and lip-sync included with the render.</span>
                </div>
            </div>
            <div className="mt-3">
                <Segmented
                    options={LANGUAGES}
                    value={draft.language}
                    onChange={(value) => update("language", value)}
                    format={(value) => value.split(" (")[0]}
                />
            </div>
        </div>

        <button
            onClick={() => setVoiceOpen(true)}
            className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-neutral-200 px-4 py-3.5 text-left transition-colors hover:border-ink"
        >
            <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-ink text-xs font-bold text-white">
                {voiceById(draft.voiceId).name.charAt(0)}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-ink">
                    {voiceById(draft.voiceId).name} · {voiceById(draft.voiceId).style}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                    {voiceById(draft.voiceId).gender} voice · {draft.language.split(" (")[0]}
                </span>
            </span>
            <span className="text-[11px] font-bold text-ink underline underline-offset-4">Change</span>
        </button>

        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
            <Video className="mt-0.5 h-4 w-4 flex-none text-ink" />
            <p className="text-xs leading-relaxed text-neutral-600">
                Generating here saves your direction as a draft. Rendering, credits and publishing switch on with a
                Purple Business account.
            </p>
        </div>
    </div>
);

const PreviewCard = ({ draft, actorSrc, actorName, backgroundSrc }) => {
    const scene = draft.scenes[0];
    const placement = placementById(draft.placement);

    return (
        <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[2rem] border border-neutral-200 bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                        <Play className="h-3.5 w-3.5" /> Live preview
                    </span>
                    <span className="rounded-full bg-paper px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                        Sample
                    </span>
                </div>

                <div
                    className={`relative mx-auto mt-4 w-full max-w-[248px] overflow-hidden rounded-[1.75rem] bg-ink ${ratioClass(draft.ratio)}`}
                >
                    {backgroundSrc ? (
                        <img src={backgroundSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    ) : actorSrc ? (
                        <img src={actorSrc} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-[3px]" />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-neutral-600 to-ink" />
                    )}
                    <LazyVideo
                        key={sampleVideoFor(draft.concept)}
                        src={sampleVideoFor(draft.concept)}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/5 to-black/85" />

                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span className="truncate rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
                            {draft.business.trim() || "Your business"}
                        </span>
                        <span className="rounded-full bg-black/40 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                            {draft.actorMode === "custom" ? "Your actor" : "AI actor"}
                        </span>
                    </div>

                    {actorSrc && (
                        <div className="absolute bottom-[4.6rem] left-3 h-24 w-[4.5rem] overflow-hidden rounded-xl ring-2 ring-white/70 shadow-lg">
                            <img src={actorSrc} alt={actorName} className="h-full w-full object-cover" />
                        </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                            {scene?.label || "Hook"} · {placement.label}
                        </span>
                        <p className="mt-2 font-display text-sm font-bold leading-snug text-white">
                            {scene?.script || "Your script appears here."}
                        </p>
                        <span className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-ink">
                            Learn more
                        </span>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {[conceptById(draft.concept).label, draft.duration, draft.ratio, actorName].map((chip) => (
                        <span
                            key={chip}
                            className="rounded-full border border-neutral-200 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-500"
                        >
                            {chip}
                        </span>
                    ))}
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">
                    Sample ad footage from Purple's library, standing in for your render. Your finished cut is produced
                    from the script and prompt on this page.
                </p>
            </div>
        </aside>
    );
};

const GeneratingPanel = ({ generating }) => {
    const ad = generating.ad;
    const actorSrc =
        ad.actorMode === "custom" ? ad.customActor?.src : actorById(ad.actorId).src;
    const backgroundSrc =
        ad.backgroundId === "custom"
            ? ad.customBackground?.src
            : ad.backgroundId === "default"
                ? null
                : backgroundById(ad.backgroundId)?.src;
    const stepIndex = Math.min(GENERATION_STEPS.length - 1, Math.floor(generating.progress / 20));

    return (
        <div data-testid="va-generating" className="mx-auto max-w-2xl py-4 sm:py-8">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
                <div className="w-full max-w-[180px] flex-none">
                    <div className={`relative overflow-hidden rounded-[1.5rem] bg-ink ${ratioClass(ad.ratio)}`}>
                        {backgroundSrc ? (
                            <img src={backgroundSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        ) : actorSrc ? (
                            <img
                                src={actorSrc}
                                alt=""
                                className="absolute inset-0 h-full w-full scale-110 object-cover blur-[3px]"
                            />
                        ) : null}
                        <LazyVideo
                            key={sampleVideoFor(ad.concept)}
                            src={sampleVideoFor(ad.concept)}
                            className="absolute inset-0 h-full w-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
                        <span className="absolute inset-x-3 bottom-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                            {ad.business}
                        </span>
                    </div>
                </div>

                <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                        <Sparkles className="h-3.5 w-3.5" /> {generating.remix ? "Remixing" : "Generating"}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
                        {generating.remix ? "Spinning a new cut." : "Putting your ad together."}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-500">
                        {ad.business} · {conceptById(ad.concept).label} · {ad.duration} · {ad.ratio}
                    </p>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-paper">
                        <div
                            className="h-full rounded-full bg-ink transition-all duration-300"
                            style={{ width: `${generating.progress}%` }}
                        />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                        <span>{GENERATION_STEPS[stepIndex]}</span>
                        <span>{generating.progress}%</span>
                    </div>

                    <ul className="mt-5 space-y-2">
                        {GENERATION_STEPS.map((label, index) => {
                            const done = index < stepIndex || generating.progress >= 100;
                            const active = index === stepIndex && generating.progress < 100;
                            return (
                                <li
                                    key={label}
                                    className={`flex items-center gap-2.5 text-xs ${
                                        done ? "text-ink" : active ? "font-bold text-ink" : "text-neutral-400"
                                    }`}
                                >
                                    <span
                                        className={`grid h-5 w-5 flex-none place-items-center rounded-full border ${
                                            done
                                                ? "border-ink bg-ink text-white"
                                                : active
                                                    ? "border-ink text-ink"
                                                    : "border-neutral-200 text-neutral-300"
                                        }`}
                                    >
                                        {done ? <Check className="h-3 w-3" /> : <span className="h-1 w-1 rounded-full bg-current" />}
                                    </span>
                                    {label}
                                </li>
                            );
                        })}
                    </ul>

                    <p className="mt-5 text-[11px] leading-relaxed text-neutral-400">
                        Simulated preview. The footage shown is a sample stand-in, and no credits are spent or
                        published.
                    </p>
                </div>
            </div>
        </div>
    );
};

const SuccessPanel = ({ ad, draft, actorSrc, backgroundSrc, onEdit, onRemix, onAgain }) => (
    <div data-testid="va-success" className="mx-auto max-w-2xl py-4 text-center sm:py-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ink">
            <CheckCircle2 className="h-8 w-8 text-white" />
        </span>
        {ad.remixOf && (
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                <Shuffle className="h-3 w-3" /> Remix {ad.remixCount || 1}
            </span>
        )}
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            Saved to your drafts.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-500">
            Your {ad.duration} {ad.ratio} {ad.mode === "human" ? "human-actor" : "AI-actor"} ad for {ad.business} is
            drafted. Rendering isn’t switched on in this preview, so nothing has been charged or published.
        </p>

        <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-neutral-200 p-5 text-left sm:grid-cols-2">
            <SummaryRow label="Creation flow" value={ad.mode === "human" ? "Human creation" : "AI creation"} />
            <SummaryRow label="Concept" value={conceptById(ad.concept).label} />
            <SummaryRow label="Actor" value={ad.actorName} />
            <SummaryRow label="Background" value={ad.backgroundName} />
            <SummaryRow label="Voice & language" value={`${voiceById(ad.voiceId).name} · ${ad.language.split(" (")[0]}`} />
            <SummaryRow label="Format" value={`${ad.ratio} · ${ad.duration}`} />
            <SummaryRow label="Product placement" value={placementById(ad.placement).label} />
            <SummaryRow label="Estimated credits" value={`${Number(ad.credits || creditsFor(ad.duration, ad.actorMode)).toFixed(1)}`} />
        </div>

        <div className="mx-auto mt-6 max-w-[240px]">
            <div className={`relative overflow-hidden rounded-[1.5rem] bg-ink ${ratioClass(ad.ratio)}`}>
                {backgroundSrc ? (
                    <img src={backgroundSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
                ) : actorSrc ? (
                    <img src={actorSrc} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-[3px]" />
                ) : null}
                <LazyVideo
                    key={sampleVideoFor(ad.concept)}
                    src={sampleVideoFor(ad.concept)}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/85" />
                <div className="absolute inset-x-3 top-3 flex justify-between gap-2">
                    <span className="truncate rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
                        {ad.business}
                    </span>
                    <span className="rounded-full bg-black/40 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white">
                        Draft
                    </span>
                </div>
                {actorSrc && (
                    <div className="absolute bottom-16 left-3 h-20 w-16 overflow-hidden rounded-xl ring-2 ring-white/70">
                        <img src={actorSrc} alt={ad.actorName} className="h-full w-full object-cover" />
                    </div>
                )}
                <p className="absolute inset-x-3 bottom-3 font-display text-xs font-bold leading-snug text-white">
                    {ad.scenes?.[0]?.script || draft.scenes?.[0]?.script}
                </p>
            </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button
                data-testid="va-remix"
                onClick={onRemix}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 sm:w-auto"
            >
                <Shuffle className="h-4 w-4" /> Remix this ad
            </button>
            <button
                onClick={onEdit}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-ink sm:w-auto"
            >
                <Wand2 className="h-4 w-4" /> Edit this ad
            </button>
            <button
                onClick={onAgain}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-ink sm:w-auto"
            >
                Make another video ad
            </button>
        </div>
        <p className="mt-3 text-[11px] text-neutral-400">
            Remix keeps your brief and spins a fresh concept, actor and voice into a new draft.
        </p>
        <a
            href="#saved"
            className="mt-5 inline-block text-xs font-bold uppercase tracking-[0.14em] text-neutral-400 underline underline-offset-4 transition-colors hover:text-ink"
        >
            See saved drafts
        </a>
    </div>
);

const SummaryRow = ({ label, value }) => (
    <div className="rounded-2xl bg-paper p-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">{label}</span>
        <p className="mt-1.5 text-sm font-bold leading-snug text-ink">{value || "—"}</p>
    </div>
);

const SavedCard = ({ ad, onOpen, onDelete }) => {
    const src =
        ad.backgroundId === "custom"
            ? ad.customBackground?.src
            : ad.backgroundId === "default"
                ? null
                : backgroundById(ad.backgroundId)?.src;

    return (
        <article
            data-testid={`va-saved-${ad.id}`}
            className="flex flex-col overflow-hidden rounded-[1.5rem] border border-neutral-200 bg-white transition-colors hover:border-neutral-400"
        >
            <div className="relative flex h-28 items-center justify-center bg-ink">
                {src && <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />}
                <LazyVideo
                    key={sampleVideoFor(ad.concept)}
                    src={sampleVideoFor(ad.concept)}
                    className="absolute inset-0 h-full w-full object-cover opacity-60"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
                    <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                </span>
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink">
                    {ad.remixOf ? "Remix · " : ""}
                    {ad.mode === "human" ? "Human" : "AI"} · {conceptById(ad.concept).label}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {ad.ratio} · {ad.duration}
                </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
                <p className="font-display text-base font-bold leading-snug text-ink">
                    {ad.scenes?.[0]?.script || "Untitled video ad"}
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
                    {ad.business} · {ad.actorName} · {formatDate(ad.createdAt)}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <button
                        onClick={onOpen}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-ink transition-colors hover:text-neutral-500"
                    >
                        Open draft <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                        onClick={onDelete}
                        aria-label={`Delete ${ad.business} draft`}
                        className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-paper hover:text-ink"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </article>
    );
};

const VoiceSheet = ({ selected, onSelect, onClose }) => {
    useEffect(() => {
        const onKey = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label="Select voice"
            onClick={onClose}
        >
            <div
                className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white p-5 sm:rounded-[2rem]"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mx-auto h-1 w-10 rounded-full bg-neutral-200 sm:hidden" />
                <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                        <h3 className="font-display text-xl font-bold text-ink">Select voice</h3>
                        <p className="mt-1 text-xs text-neutral-500">Tap a voice to select. Preview to listen.</p>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Close voice picker"
                        className="grid h-9 w-9 place-items-center rounded-full border border-neutral-200 text-ink"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {VOICES.map((voice) => {
                        const active = selected === voice.id;
                        return (
                            <button
                                key={voice.id}
                                onClick={() => onSelect(voice.id)}
                                aria-pressed={active}
                                className={`rounded-2xl border p-4 text-left transition-colors ${
                                    active ? "border-ink bg-paper" : "border-neutral-200 hover:border-neutral-400"
                                }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <span
                                        className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ${
                                            active ? "bg-ink text-white" : "bg-paper text-ink"
                                        }`}
                                    >
                                        {voice.name.charAt(0)}
                                    </span>
                                    {active && (
                                        <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-white">
                                            <Check className="h-3 w-3" />
                                        </span>
                                    )}
                                </div>
                                <p className="mt-3 text-sm font-bold leading-snug text-ink">
                                    {voice.name} – {voice.style}
                                </p>
                                <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-neutral-400">{voice.gender}</p>
                                <span
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        toast("Voice samples aren’t available in this preview yet.");
                                    }}
                                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold text-ink ring-1 ring-neutral-200"
                                >
                                    <Play className="h-3 w-3 fill-ink" /> Preview
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
