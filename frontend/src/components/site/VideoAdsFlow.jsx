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
    Globe,
    Hand,
    Image as ImageIcon,
    ImagePlus,
    Languages,
    Mic,
    Package,
    Pencil,
    Play,
    Plus,
    RotateCcw,
    Shapes,
    Shirt,
    Shuffle,
    Sparkles,
    Trash2,
    Type,
    Upload,
    UserRound,
    Video,
    Wand2,
    X,
} from "lucide-react";
import { toast } from "sonner";
import { LazyVideo } from "./shared";
import UpgradeToKeepCreatingScreen from "../video-ads/UpgradeToKeepCreatingScreen";
import PurplePlansScreen from "../video-ads/PurplePlansScreen";
import TrialActiveScreen from "../video-ads/TrialActiveScreen";
import CreditTopUpsScreen from "../video-ads/CreditTopUpsScreen";
import ExportAdvertisementScreen from "../video-ads/ExportAdvertisementScreen";
import RemixDialog from "../video-ads/RemixDialog";
import AdEditorScreen from "../video-ads/AdEditorScreen";
import {
    MAX_BUSINESS_IMAGES,
    extractBusinessFromWebsite,
    readBusinessSnapshot,
    writeBusinessSnapshot,
} from "../video-ads/businessContext";
import { readImageFile } from "../video-ads/imageUpload";
import { sceneTimes } from "../video-ads/studioTiming";
import {
    COST_NEW_AD,
    COST_REMIX,
    addTopUp,
    applyPlan,
    hdExportsUnlocked,
    readWallet,
    spendCredits,
    writeWallet,
} from "../video-ads/studioWallet";

const STORAGE_KEY = "purple-business-video-ads";

const STEPS = [
    { id: "brief", label: "Your business" },
    { id: "concept", label: "Concept" },
    { id: "actor", label: "Actor" },
    { id: "background", label: "Background" },
    { id: "settings", label: "Video settings" },
    { id: "prompt", label: "Prompt & voice" },
];

// Graphic Creation skips the actor step. Human Creation keeps it.
const stepsFor = (mode) => STEPS.filter((step) => step.id !== "actor" || mode !== "graphic");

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
    "logo-reveal": "/assets/site/videos/ad-4.mp4",
    typography: "/assets/site/videos/ad-4.mp4",
    "motion-graphics": "/assets/site/videos/ad-1.mp4",
    "product-showcase": "/assets/site/videos/ad-3.mp4",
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

const CONCEPTS = {
    human: [
        { id: "testimonial", label: "Testimonial", blurb: "A customer tells it straight to camera." },
        { id: "offer", label: "Offer spotlight", blurb: "Lead with the thing you want people to act on." },
        { id: "problem", label: "Problem to solution", blurb: "Name the everyday problem, then show the fix." },
        { id: "founder", label: "Founder story", blurb: "A short, human intro to why you started." },
    ],
    graphic: [
        { id: "logo-reveal", label: "Logo reveal", blurb: "Your logo takes the lead, then the offer lands." },
        { id: "typography", label: "Typography", blurb: "Big, bold words carry the offer." },
        { id: "motion-graphics", label: "Motion graphics", blurb: "Animated shapes and icons explain what you do." },
        { id: "product-showcase", label: "Product showcase", blurb: "Product images with captions and offer cards." },
    ],
};

const conceptsFor = (mode) => CONCEPTS[mode === "graphic" ? "graphic" : "human"];
const conceptById = (id) =>
    [...CONCEPTS.human, ...CONCEPTS.graphic].find((concept) => concept.id === id) || CONCEPTS.human[0];
const categoryLabel = (mode) => (mode === "graphic" ? "Graphic creation" : "Human creation");
const categoryShort = (mode) => (mode === "graphic" ? "Graphic" : "Human");

const EMPTY_DRAFT = {
    mode: "human",
    business: "",
    offer: "",
    city: "",
    website: "",
    businessContext: null,
    images: [],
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

// New ads reuse the business context saved from the last ad, the website reader, or onboarding.
const freshDraft = (mode = "human") => {
    const saved = readBusinessSnapshot();
    const graphic = mode === "graphic";
    return {
        ...EMPTY_DRAFT,
        ...saved,
        mode,
        concept: conceptsFor(mode)[0].id,
        scenes: [],
        scenesDirty: false,
        actorMode: "preset",
        actorId: graphic ? null : AI_ACTORS[0].id,
        customActor: null,
    };
};

// Keeps ads saved before Graphic Creation existed working: old "ai" ads become Human Creation.
const normalizeAdDraft = (ad) => ({
    ...EMPTY_DRAFT,
    ...ad,
    mode: ad.mode === "graphic" ? "graphic" : "human",
    scenes: (ad.scenes || []).map((scene) => ({ ...scene })),
    images: Array.isArray(ad.images) ? ad.images.map((image) => ({ ...image })) : [],
});
const actorById = (id) => AI_ACTORS.find((actor) => actor.id === id) || AI_ACTORS[0];
const voiceById = (id) => VOICES.find((voice) => voice.id === id) || VOICES[0];
const backgroundById = (id) => ALL_BACKGROUNDS.find((background) => background.id === id);
const placementById = (id) => PLACEMENTS.find((placement) => placement.id === id) || PLACEMENTS[1];

const lowerFirst = (value) => (value ? value.charAt(0).toLowerCase() + value.slice(1) : value);

const shorten = (value, max = 72) => {
    const clean = (value || "").replace(/\s+/g, " ").trim();
    return clean.length > max ? `${clean.slice(0, max - 1).trim()}…` : clean;
};

const quotedText = (text) => {
    const match = text.match(/["“]([^"”]{2,})["”]/);
    return match ? match[1].trim() : null;
};

const toValue = (text) => {
    const match = text.match(/\bto\s+["“]?([^"”]{3,})["”]?\s*$/i);
    return match ? match[1].trim().replace(/[.]$/, "") : null;
};

// Words used to read a remix or edit prompt and pick only the parts it asks to change.
const BG_INTENT = /\b(background|backdrop|setting|location|behind)\b/i;
const TEXT_INTENT = /\b(text|line|caption|script|copy|headline|wording|say|says|write|tagline|title)\b/i;
const TONE_INTENT =
    /\b(tone|voice|mood|calm|calmer|energetic|suspense|dramatic|professional|warm|emotional|supportive|friendly|serious|playful|pace|pacing|slower|faster)\b/i;
const ACTOR_INTENT = /\b(actor|face|person|model|presenter|speaker|character)\b/i;
const CONCEPT_INTENT = /\b(concept|structure|story|storyline|angle|idea|fresh|new take)\b/i;

const VOICE_MATCH = [
    { pattern: /calm|conversational|soft|relax/i, id: "aaditya-calm" },
    { pattern: /deep|suspense|dramatic|intense|cinematic/i, id: "aaditya-deep" },
    { pattern: /professional|formal|corporate/i, id: "aakash-professional" },
    { pattern: /support|helpful|friendly|guide/i, id: "aakash-supportive" },
    { pattern: /helpline|slow|patient|gentle/i, id: "aaliyah-helpline" },
    { pattern: /warm|emotional|heart|family/i, id: "adarsh-warm" },
];

const creditsFor = () => COST_NEW_AD;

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

const buildGraphicScenes = (conceptId, draft) => {
    const business = draft.business.trim() || "Your business";
    const offer = draft.offer.trim() || "An offer worth a look";
    const ctx = draft.businessContext || {};
    const description = shorten(ctx.description || offer, 84);
    const audience = shorten(ctx.audience || "local customers", 56);
    const place = draft.city.trim() || draft.website || "";
    const productName = draft.images?.[0]?.name?.replace(/\s*\(sample\)\s*/i, "") || "the product";
    const stamp = Date.now();
    const line = (i, label, script) => ({ id: `g${stamp}-${i}`, label, script });
    const endCard = place ? `${business} · ${place}` : `${business} · Visit today`;

    switch (conceptId) {
        case "typography":
            return [
                line(1, "Hook", offer),
                line(2, "Brand", business),
                line(3, "Detail", description),
                line(4, "Proof", `Made for ${audience}`),
                line(5, "Close", endCard),
            ];
        case "motion-graphics":
            return [
                line(1, "Hook", `${business} makes it simple.`),
                line(2, "Step 1", offer),
                line(3, "Step 2", description),
                line(4, "Step 3", `Built for ${audience}`),
                line(5, "Close", endCard),
            ];
        case "product-showcase":
            return [
                line(1, "Reveal", `${business} — ${offer}`),
                line(2, "Product", shorten(description, 64)),
                line(3, "Feature", `See ${productName} up close`),
                line(4, "Offer card", offer),
                line(5, "End card", endCard),
            ];
        case "logo-reveal":
        default:
            return [
                line(1, "Logo reveal", business),
                line(2, "Tagline", shorten(ctx.description ? ctx.description.split(/[.,]/)[0] : offer, 56)),
                line(3, "Offer", offer),
                line(4, "Trust line", `For ${audience}`),
                line(5, "End card", endCard),
            ];
    }
};

const generateScenes = (mode, conceptId, draft) =>
    mode === "graphic" ? buildGraphicScenes(conceptId, draft) : buildScenes(conceptId, draft);

const buildPrompt = (draft) => {
    const graphic = draft.mode === "graphic";
    const business = draft.business.trim() || "your business";
    const offer = draft.offer.trim() || "your offer";
    const ctx = draft.businessContext;
    const contextLine = ctx
        ? [
              ctx.category ? `Category: ${ctx.category}.` : "",
              ctx.description ? `Business summary: ${ctx.description}` : "",
              ctx.audience ? `Target audience: ${ctx.audience}.` : "",
              ctx.tone ? `Brand tone: ${ctx.tone}.` : "",
              Array.isArray(ctx.colors) && ctx.colors.length
                  ? `Brand colours: ${ctx.colors.map((color) => color.hex).join(", ")}.`
                  : "",
          ]
              .filter(Boolean)
              .join(" ")
        : "";
    const websiteLine = draft.website ? `Website: ${draft.website}.` : "";
    const imagesLine = draft.images?.length
        ? ` Use ${draft.images.length} business image${draft.images.length === 1 ? "" : "s"} in the scenes.`
        : "";

    if (graphic) {
        const concept = conceptById(draft.concept);
        const copy = (draft.scenes || [])
            .map((scene) => `“${scene.script}”`)
            .join(" → ");
        const coloursLine =
            Array.isArray(ctx?.colors) && ctx.colors.length
                ? ` Build the palette from the brand colours ${ctx.colors.map((color) => color.hex).join(", ")}.`
                : "";
        return `A ${draft.duration} ${draft.ratio} graphic-led video ad for ${business} in the “${concept.label}” style. On-screen copy: ${copy || offer}. Use the logo, kinetic typography and motion graphics only — no live actor.${coloursLine}${imagesLine} ${contextLine} ${websiteLine} Text language: ${draft.language}. Keep the type bold, the layout clean and readable on a phone.`;
    }

    const actor = draft.actorMode === "custom" ? draft.customActor?.name || "your actor" : actorById(draft.actorId).name;
    const background =
        draft.backgroundId === "default"
            ? "the actor's default background"
            : draft.backgroundId === "custom"
                ? draft.customBackground?.name || "your uploaded backdrop"
                : backgroundById(draft.backgroundId)?.name || "a studio backdrop";

    return `A ${draft.duration} ${draft.ratio} ${conceptById(draft.concept).label.toLowerCase()} video ad for ${business}, fronted by ${actor}. Open on a strong hook, then cut naturally while the actor speaks. Highlight “${offer}” with the product placement set to ${placementById(draft.placement).label.toLowerCase()}. Backdrop: ${background}. Use ${draft.language} voiceover, ${voiceById(draft.voiceId).name} (${voiceById(draft.voiceId).style}), short on-screen captions, and end on a clear call to action.${imagesLine} ${contextLine} ${websiteLine} Keep the edit high-contrast and readable on a phone.`;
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
    const [wallet, setWallet] = useState(readWallet);
    const [studioScreen, setStudioScreen] = useState(null);
    const [exportAd, setExportAd] = useState(null);
    const [plansReturn, setPlansReturn] = useState("upgrade");
    const [remixTarget, setRemixTarget] = useState(null);
    const [remixPrompt, setRemixPrompt] = useState("");
    const [editingAd, setEditingAd] = useState(null);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        } catch (error) {
            console.error("Could not save video ads.", error);
        }
    }, [saved]);

    useEffect(() => {
        writeWallet(wallet);
    }, [wallet]);

    useEffect(() => {
        if (!generating) return undefined;
        if (generating.progress >= 100) {
            const id = setTimeout(() => {
                setSaved((current) => [generating.ad, ...current]);
                setCreated(generating.ad);
                setGenerating(null);
                toast.success(
                    generating.kind === "remix"
                        ? "Remix saved to your drafts."
                        : generating.kind === "edit"
                            ? "Edit saved to your drafts."
                            : "Draft saved in this browser."
                );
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

    const actorSrc =
        draft.mode === "graphic"
            ? null
            : draft.actorMode === "custom"
                ? draft.customActor?.src
                : actorById(draft.actorId).src;
    const actorName =
        draft.mode === "graphic"
            ? ""
            : draft.actorMode === "custom"
                ? draft.customActor?.name || "Your actor"
                : actorById(draft.actorId).name;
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
                ? draft.mode === "graphic"
                    ? "Clean graphic background"
                    : "Actor's default background"
                : backgroundById(draft.backgroundId)?.name || "Studio backdrop";

    const times = sceneTimes(draft.duration);
    const credits = creditsFor(draft.duration, draft.actorMode);
    const steps = stepsFor(draft.mode);
    const stepId = steps[step]?.id || "brief";
    const progress = Math.round(((step + 1) / steps.length) * 100);

    const startFlow = (mode) => {
        setDraft(freshDraft(mode));
        setStarted(true);
        setCreated(null);
        setGenerating(null);
        setStep(0);
        setEditingScene(null);
        setRemixTarget(null);
        setEditingAd(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const resetAll = () => {
        setDraft(freshDraft("human"));
        setStarted(false);
        setCreated(null);
        setGenerating(null);
        setStep(0);
        setRemixTarget(null);
        setRemixPrompt("");
        setEditingAd(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goNext = () => {
        if (stepId === "brief" && draft.scenes.length === 0) {
            setDraft((current) => ({
                ...current,
                scenes: generateScenes(current.mode, current.concept, current),
            }));
        }
        if (stepId === "settings") {
            setDraft((current) => (current.prompt.trim() ? current : { ...current, prompt: buildPrompt(current) }));
        }
        setStep((current) => Math.min(current + 1, steps.length - 1));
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
        const list = conceptsFor(draft.mode);
        const index = list.findIndex((concept) => concept.id === draft.concept);
        const next = list[(index + direction + list.length) % list.length];
        setDraft((current) => ({
            ...current,
            concept: next.id,
            scenes: generateScenes(current.mode, next.id, current),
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
            scenes: generateScenes(current.mode, current.concept, current),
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

    const rememberBusiness = (source = draft) => {
        try {
            writeBusinessSnapshot(source);
        } catch (error) {
            console.error("Could not save business context.", error);
        }
    };

    const fetchBusinessFromWebsite = () => {
        const result = extractBusinessFromWebsite(draft.website);
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        const data = result.data;
        setDraft((current) => {
            const existing = new Set((current.images || []).map((image) => image.src));
            const newImages = (data.images || []).filter((image) => !existing.has(image.src));
            const next = {
                ...current,
                website: data.website,
                business: current.business.trim() ? current.business : data.business,
                city: current.city.trim() ? current.city : data.city || "",
                offer: current.offer.trim() ? current.offer : data.offer || "",
                businessContext: data.businessContext,
                images: [...(current.images || []), ...newImages].slice(0, MAX_BUSINESS_IMAGES),
            };
            rememberBusiness(next);
            return next;
        });
        toast.success(`Business details added from ${result.website} (sample data).`);
    };

    const updateContext = (key, value) => {
        setDraft((current) => {
            if (!current.businessContext) return current;
            const next = {
                ...current,
                businessContext: { ...current.businessContext, [key]: value, source: "manual" },
            };
            rememberBusiness(next);
            return next;
        });
    };

    const addImages = async (event) => {
        const files = Array.from(event.target.files || []);
        event.target.value = "";
        if (!files.length) return;
        const room = MAX_BUSINESS_IMAGES - (draft.images?.length || 0);
        if (room <= 0) {
            toast.error(`You can add up to ${MAX_BUSINESS_IMAGES} images.`);
            return;
        }
        const added = [];
        for (const file of files.slice(0, room)) {
            try {
                const src = await readImageFile(file, 900);
                added.push({ id: `img-${Date.now()}-${added.length}`, src, name: file.name, source: "upload" });
            } catch (error) {
                toast.error(error.message);
            }
        }
        if (!added.length) return;
        setDraft((current) => {
            const next = { ...current, images: [...(current.images || []), ...added].slice(0, MAX_BUSINESS_IMAGES) };
            rememberBusiness(next);
            return next;
        });
        toast.success(`${added.length} ${added.length === 1 ? "image" : "images"} added.`);
    };

    const removeImage = (id) => {
        setDraft((current) => {
            const next = { ...current, images: (current.images || []).filter((image) => image.id !== id) };
            rememberBusiness(next);
            return next;
        });
    };

    const canContinue = useMemo(() => {
        if (stepId === "brief") return Boolean(draft.business.trim() && draft.offer.trim());
        if (stepId === "concept") return draft.scenes.length > 0 && draft.scenes.every((scene) => scene.script.trim());
        if (stepId === "actor") return draft.actorMode === "custom" ? Boolean(draft.customActor?.src) : Boolean(draft.actorId);
        if (stepId === "background") return Boolean(draft.backgroundId);
        if (stepId === "settings") return true;
        return Boolean(draft.prompt.trim());
    }, [draft, stepId]);

    const startGeneration = (ad, kind = "new") => {
        setVoiceOpen(false);
        setCreated(null);
        setGenerating({ ad, kind, remix: kind !== "new", progress: 0 });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const createAd = () => {
        if (!draft.prompt.trim()) {
            toast.error("Add a creative prompt before generating.");
            return;
        }
        if (wallet.credits < COST_NEW_AD) {
            setStudioScreen("upgrade");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        setWallet((current) => spendCredits(current, COST_NEW_AD));
        rememberBusiness(draft);
        startGeneration(
            {
                ...draft,
                id: `${Date.now()}`,
                status: "Draft",
                credits,
                actorName,
                backgroundName: draft.mode === "graphic" ? backgroundName : backgroundName,
                createdAt: new Date().toISOString(),
                remixOf: null,
                remixMode: null,
                remixRequest: "",
                remixChanges: [],
            },
            "new"
        );
    };

    // Reads a remix or edit prompt and changes only the parts it names. Used by the remix dialog and the editor.
    const planSelectiveRemix = (ad, rawPrompt, options = {}) => {
        const text = (rawPrompt || "").trim();
        const next = {
            ...ad,
            scenes: (ad.scenes || []).map((scene) => ({ ...scene })),
            images: (ad.images || []).map((image) => ({ ...image })),
        };
        if (!text) return { ad: next, changes: [] };
        const graphic = next.mode === "graphic";
        const scopedScene = options.sceneId ? next.scenes.find((scene) => scene.id === options.sceneId) : null;
        const changes = [];
        let handled = false;

        if (BG_INTENT.test(text)) {
            let pick = matchBackground(text);
            const currentId = scopedScene ? scopedScene.backgroundId || ad.backgroundId : next.backgroundId;
            const namesPlace =
                /(cafe|gallery|rooftop|charminar|banana|grove|lobby|terrace|garden|outdoor|indoor|street|temple|market)/i.test(
                    text
                );
            if (/(change|swap|different|new|another)/i.test(text) && !namesPlace) {
                const currentIndex = ALL_BACKGROUNDS.findIndex((item) => item.id === currentId);
                pick = ALL_BACKGROUNDS[(currentIndex + 1 + ALL_BACKGROUNDS.length) % ALL_BACKGROUNDS.length];
            }
            if (scopedScene) {
                scopedScene.backgroundId = pick.id;
                scopedScene.backgroundName = pick.name;
                changes.push({ label: `Background (${options.startLabel || "this part"})`, value: pick.name });
            } else {
                next.backgroundId = pick.id;
                next.backgroundPrompt = text;
                next.customBackground = null;
                changes.push({ label: "Background", value: pick.name });
            }
            handled = true;
        }

        if (TEXT_INTENT.test(text)) {
            const replacement = quotedText(text) || toValue(text);
            const target = scopedScene || next.scenes[next.scenes.length - 1];
            if (replacement && target) {
                const line = `“${shorten(replacement.replace(/[.”]+$/, ""), 88)}.”`;
                target.script = line;
                changes.push({ label: scopedScene ? `Text (${options.startLabel || "this part"})` : "Close line", value: line });
            } else {
                changes.push({ label: "Text", value: shorten(text, 52) });
            }
            handled = true;
        }

        if (TONE_INTENT.test(text)) {
            if (graphic) {
                next.toneNote = shorten(text, 80);
                changes.push({ label: "Tone", value: "Graphic pacing and mood updated" });
            } else {
                const voiceMatch = VOICE_MATCH.find((item) => item.pattern.test(text));
                let voice = voiceMatch ? VOICES.find((item) => item.id === voiceMatch.id) : null;
                if (!voice || voice.id === next.voiceId) {
                    const currentIndex = VOICES.findIndex((item) => item.id === next.voiceId);
                    voice = VOICES[(currentIndex + 1 + VOICES.length) % VOICES.length];
                }
                next.voiceId = voice.id;
                changes.push({ label: "Voice", value: `${voice.name} · ${voice.style}` });
            }
            handled = true;
        }

        if (ACTOR_INTENT.test(text) && !graphic) {
            if (/custom|my own|upload|from my team|real face/i.test(text) && next.customActor?.src) {
                next.actorMode = "custom";
                next.actorId = null;
                next.actorName = next.customActor.name || "Your actor";
                changes.push({ label: "Actor", value: "Your custom actor" });
            } else {
                const currentIndex = AI_ACTORS.findIndex((actor) => actor.id === next.actorId);
                const actor = AI_ACTORS[(currentIndex + 1 + AI_ACTORS.length) % AI_ACTORS.length];
                next.actorMode = "preset";
                next.actorId = actor.id;
                next.actorName = actor.name;
                next.customActor = null;
                changes.push({ label: "Actor", value: actor.name });
            }
            handled = true;
        }

        if (CONCEPT_INTENT.test(text) && !scopedScene) {
            const list = conceptsFor(next.mode);
            const currentIndex = list.findIndex((concept) => concept.id === next.concept);
            const concept = list[(currentIndex + 1 + list.length) % list.length];
            next.concept = concept.id;
            next.scenes = generateScenes(next.mode, concept.id, next);
            next.scenesDirty = false;
            changes.push({ label: "Concept", value: concept.label });
            handled = true;
        }

        let language = null;
        if (/\bhinglish\b/i.test(text)) language = LANGUAGES[0];
        else if (/\benglish\b/i.test(text)) language = LANGUAGES[1];
        else if (/\bhindi\b/i.test(text)) language = LANGUAGES[2];
        else if (/\btamil\b/i.test(text)) language = LANGUAGES[3];
        else if (/\btelugu\b/i.test(text)) language = LANGUAGES[4];
        if (language && language !== next.language) {
            next.language = language;
            changes.push({ label: "Language", value: language.split(" (")[0] });
            handled = true;
        }

        let duration = null;
        if (/\bshort(er)?\b|\b10 ?s(ec)?\b|\b15 ?s(ec)?\b/i.test(text)) duration = "15s";
        else if (/\blong(er)?\b|\b60 ?s(ec)?\b/i.test(text)) duration = "60s";
        else if (/\b30 ?s(ec)?\b/i.test(text)) duration = "30s";
        if (duration && duration !== next.duration) {
            next.duration = duration;
            changes.push({ label: "Duration", value: duration });
            handled = true;
        }

        if (!handled) {
            changes.push({ label: "Direction", value: shorten(text, 52) });
        }

        return { ad: next, changes };
    };

    const describeRemixChanges = (ad, promptText) =>
        (promptText || "").trim() ? planSelectiveRemix(ad, promptText).changes : [];

    const openRemix = (ad) => {
        if (wallet.credits < COST_REMIX) {
            setStudioScreen("upgrade");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        setRemixPrompt("");
        setRemixTarget(normalizeAdDraft(ad));
    };

    const applyRemix = (ad, promptText = "") => {
        if (wallet.credits < COST_REMIX) {
            setRemixTarget(null);
            setStudioScreen("upgrade");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        setWallet((current) => spendCredits(current, COST_REMIX));
        setRemixTarget(null);
        const text = promptText.trim();
        const graphic = ad.mode === "graphic";
        let nextAd;

        if (!text) {
            const list = conceptsFor(ad.mode);
            const conceptIndex = list.findIndex((concept) => concept.id === ad.concept);
            const nextConcept = list[(conceptIndex + 1 + list.length) % list.length];
            const keepCustomActor = !graphic && ad.actorMode === "custom";
            const nextVoice =
                VOICES[(VOICES.findIndex((voice) => voice.id === ad.voiceId) + 1 + VOICES.length) % VOICES.length];
            const nextActor = graphic
                ? null
                : AI_ACTORS[(AI_ACTORS.findIndex((actor) => actor.id === ad.actorId) + 1 + AI_ACTORS.length) % AI_ACTORS.length];
            const base = {
                ...EMPTY_DRAFT,
                ...ad,
                id: `${Date.now()}`,
                mode: ad.mode === "graphic" ? "graphic" : "human",
                concept: nextConcept.id,
                actorMode: graphic || !keepCustomActor ? "preset" : "custom",
                actorId: graphic ? null : keepCustomActor ? null : nextActor.id,
                customActor: keepCustomActor ? ad.customActor : null,
                voiceId: nextVoice.id,
                scenesDirty: false,
                status: "Draft",
                createdAt: new Date().toISOString(),
                remixOf: ad.id,
                remixCount: (ad.remixCount || 0) + 1,
                remixMode: "full",
                remixRequest: "",
            };
            base.actorName = graphic ? "" : keepCustomActor ? ad.actorName : nextActor.name;
            base.scenes = generateScenes(base.mode, nextConcept.id, base);
            base.prompt = buildPrompt(base);
            base.remixChanges = [
                { label: "Concept", value: nextConcept.label },
                ...(graphic
                    ? []
                    : [
                          { label: "Actor", value: keepCustomActor ? ad.actorName : nextActor.name },
                          { label: "Voice", value: `${nextVoice.name} · ${nextVoice.style}` },
                      ]),
            ];
            nextAd = base;
        } else {
            const plan = planSelectiveRemix(ad, text);
            nextAd = {
                ...plan.ad,
                id: `${Date.now()}`,
                status: "Draft",
                createdAt: new Date().toISOString(),
                remixOf: ad.id,
                remixCount: (ad.remixCount || 0) + 1,
                remixMode: "selective",
                remixRequest: text,
                remixChanges: plan.changes,
            };
            nextAd.prompt = `${buildPrompt(nextAd)} Requested change: ${text}`;
        }

        nextAd.credits = creditsFor();
        setDraft(normalizeAdDraft(nextAd));
        setStarted(true);
        setEditingScene(null);
        setStep(stepsFor(nextAd.mode).length - 1);
        startGeneration(nextAd, "remix");
    };

    const openEditor = (ad) => {
        setEditingAd(normalizeAdDraft(ad));
        setRemixTarget(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const applyEditorEdit = ({
        ad,
        sceneId,
        prompt: editPrompt,
        script,
        scriptChanged,
        image,
        startLabel,
        endLabel,
        sceneLabel,
    }) => {
        if (wallet.credits < COST_REMIX) {
            setEditingAd(null);
            setStudioScreen("upgrade");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        setWallet((current) => spendCredits(current, COST_REMIX));
        const text = (editPrompt || "").trim();
        const scenes = (ad.scenes || []).map((scene) =>
            scene.id === sceneId
                ? { ...scene, ...(scriptChanged ? { script: script.trim() } : {}), ...(image ? { image } : {}) }
                : scene
        );
        const base = { ...ad, scenes };
        const plan = text ? planSelectiveRemix(base, text, { sceneId, startLabel }) : { ad: base, changes: [] };
        const changes = [
            ...(scriptChanged ? [{ label: `Text (${startLabel}–${endLabel})`, value: shorten(script.trim(), 52) }] : []),
            ...(image ? [{ label: `Image (${startLabel}–${endLabel})`, value: image.name || "New image" }] : []),
            ...plan.changes,
        ];
        if (text && !changes.length) {
            changes.push({ label: `Direction (${startLabel}–${endLabel})`, value: shorten(text, 52) });
        }
        const edited = {
            ...plan.ad,
            id: `${Date.now()}`,
            status: "Draft",
            createdAt: new Date().toISOString(),
            remixOf: ad.remixMode === "edit" && ad.remixOf ? ad.remixOf : ad.id,
            remixCount: (ad.remixCount || 0) + 1,
            remixMode: "edit",
            remixRequest: text,
            remixChanges: changes,
            editRange: `${startLabel}–${endLabel}`,
            credits: creditsFor(),
        };
        edited.prompt = `${buildPrompt(edited)}${text ? ` Edit in ${startLabel}–${endLabel} (${sceneLabel}): ${text}` : ""}`;
        setEditingAd(null);
        setDraft(normalizeAdDraft(edited));
        setStarted(true);
        setEditingScene(null);
        setStep(stepsFor(edited.mode).length - 1);
        startGeneration(edited, "edit");
    };

    const openSaved = (ad) => {
        const next = normalizeAdDraft(ad);
        setDraft(next);
        setStarted(true);
        setCreated(null);
        setGenerating(null);
        setStep(stepsFor(next.mode).length - 1);
        setEditingScene(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteSaved = (ad) => {
        if (!window.confirm("Delete this saved ad draft? This cannot be undone.")) return;
        setSaved((current) => current.filter((item) => item.id !== ad.id));
        if (created?.id === ad.id) setCreated(null);
        toast.success("Draft deleted.");
    };

    const openUpgrade = () => {
        setStudioScreen("upgrade");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const openPlans = (from = "upgrade") => {
        setPlansReturn(from);
        setStudioScreen("plans");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const openExport = (ad) => {
        setExportAd(ad);
        setStudioScreen("export");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const closeStudioScreen = () => {
        setStudioScreen(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const downloadAd = (quality) => {
        if (!exportAd) return;
        const slug =
            (exportAd.business || "purple-ad")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "") || "purple-ad";
        const link = document.createElement("a");
        link.href = sampleVideoFor(exportAd.concept);
        link.download = `${slug}-ad-${quality === "pro" ? "hd-1080p" : "720p-watermark"}.mp4`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        toast.success(
            quality === "pro" ? "HD download started." : "Download started (720p, Purple watermark)."
        );
    };

    if (studioScreen === "upgrade") {
        return (
            <UpgradeToKeepCreatingScreen
                credits={wallet.credits}
                onBack={closeStudioScreen}
                onStartTrial={() => openPlans("upgrade")}
                onBuyTopUp={() => {
                    setStudioScreen("topups");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
            />
        );
    }

    if (studioScreen === "plans") {
        return (
            <PurplePlansScreen
                onBack={() => {
                    setStudioScreen(plansReturn);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onStart={(planId) => {
                    setWallet((current) => applyPlan(current, planId));
                    setStudioScreen("trial");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
            />
        );
    }

    if (studioScreen === "trial") {
        return (
            <TrialActiveScreen
                planId={wallet.plan === "free" ? "trial" : wallet.plan}
                onReturn={closeStudioScreen}
                onViewBilling={() => toast("Billing details are sample data in this preview.")}
            />
        );
    }

    if (studioScreen === "topups") {
        return (
            <CreditTopUpsScreen
                credits={wallet.credits}
                onBack={() => {
                    setStudioScreen("upgrade");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onExploreProfessional={() => openPlans("topups")}
                onPurchase={(pack) => {
                    setWallet((current) => addTopUp(current, pack));
                    toast.success(`${pack.credits} credits added.`);
                    closeStudioScreen();
                }}
            />
        );
    }

    if (studioScreen === "export") {
        return (
            <ExportAdvertisementScreen
                ad={exportAd}
                hdUnlocked={hdExportsUnlocked(wallet)}
                onBack={closeStudioScreen}
                onUpgrade={() => openPlans("export")}
                onDownload={downloadAd}
            />
        );
    }

    if (editingAd) {
        return (
            <AdEditorScreen
                ad={editingAd}
                credits={wallet.credits}
                videoSrc={sampleVideoFor(editingAd.concept)}
                onBack={() => {
                    setEditingAd(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onApply={applyEditorEdit}
            />
        );
    }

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
        fetchBusinessFromWebsite,
        updateContext,
        addImages,
        removeImage,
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
                            Two creation types — Human Creation with an actor, or Graphic Creation with motion graphics,
                            logo and typography. Same simple steps either way.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
                        <span className="inline-flex items-center gap-2">
                            <Clapperboard className="h-4 w-4" /> {saved.length} saved
                        </span>
                        <button
                            type="button"
                            data-testid="va-credits-pill"
                            onClick={openUpgrade}
                            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 normal-case tracking-normal text-ink transition-colors hover:border-ink"
                        >
                            <Sparkles className="h-4 w-4" /> {wallet.credits} {wallet.credits === 1 ? "Credit" : "Credits"}
                        </button>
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
                            onRemix={() => openRemix(created)}
                            onEdit={() => openEditor(created)}
                            onAgain={resetAll}
                            onExport={() => openExport(created)}
                        />
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
                            <div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                        {categoryLabel(draft.mode)} · Step {step + 1} of {steps.length}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                                        {progress}% complete
                                    </span>
                                </div>
                                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper">
                                    <div className="h-full rounded-full bg-ink transition-all" style={{ width: `${progress}%` }} />
                                </div>

                                <div className="mt-7">
                                    {stepId === "brief" && <BriefStep {...stageProps} />}
                                    {stepId === "concept" && <ConceptStep {...stageProps} />}
                                    {stepId === "actor" && <ActorStep {...stageProps} />}
                                    {stepId === "background" && <BackgroundStep {...stageProps} />}
                                    {stepId === "settings" && <SettingsStep {...stageProps} />}
                                    {stepId === "prompt" && <PromptStep {...stageProps} />}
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
                                        {step < steps.length - 1 ? (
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
                                    Drafts saved in this browser. Nothing is published from here.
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
                                    onEdit={() => openEditor(ad)}
                                    onDelete={() => deleteSaved(ad)}
                                    onExport={() => openExport(ad)}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {remixTarget && (
                <RemixDialog
                    ad={remixTarget}
                    videoSrc={sampleVideoFor(remixTarget.concept)}
                    prompt={remixPrompt}
                    onPromptChange={setRemixPrompt}
                    changes={describeRemixChanges(remixTarget, remixPrompt)}
                    credits={wallet.credits}
                    onClose={() => setRemixTarget(null)}
                    onApply={() => applyRemix(remixTarget, remixPrompt)}
                />
            )}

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

const CREATION_CARDS = [
    {
        id: "human",
        title: "Human Creation",
        tag: "Actor-led",
        copy: "Ad formats built around an actor — a preset AI actor or a custom actor you upload.",
        points: ["AI actors", "Custom actor", "Talking ads"],
        video: "/assets/site/videos/ad-2.mp4",
        icon: UserRound,
        cta: "Start with Human Creation",
    },
    {
        id: "graphic",
        title: "Graphic Creation",
        tag: "Graphic-led",
        copy: "Motion graphics, logo-based ads, typography and other graphic-led creatives.",
        points: ["Motion graphics", "Logo ads", "Typography"],
        video: "/assets/site/videos/ad-4.mp4",
        icon: Shapes,
        cta: "Start with Graphic Creation",
    },
];

const ChoiceScreen = ({ onChoose }) => (
    <div className="pb-2">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Choose your creation type.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500">
            Pick the kind of ad you want to make. Each card shows a sample of the output. To switch type, use Start
            over.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {CREATION_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                    <button
                        key={card.id}
                        type="button"
                        data-testid={`va-choose-${card.id}`}
                        onClick={() => onChoose(card.id)}
                        className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white text-left transition-colors hover:border-ink"
                    >
                        <span className="relative block aspect-[4/3] overflow-hidden bg-ink">
                            <LazyVideo
                                src={card.video}
                                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/35" />
                            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                                <Play className="h-3 w-3 fill-ink" /> Sample output
                            </span>
                            <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                                {card.tag}
                            </span>
                            <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                                <span className="min-w-0">
                                    <span className="block font-display text-xl font-bold text-white">{card.title}</span>
                                    <span className="mt-0.5 block text-[11px] text-white/75">9:16 sample video ad</span>
                                </span>
                                <span className="grid h-10 w-10 flex-none place-items-center rounded-2xl bg-white text-ink">
                                    <Icon className="h-5 w-5" />
                                </span>
                            </span>
                        </span>
                        <span className="flex flex-1 flex-col p-5">
                            <span className="text-sm leading-relaxed text-neutral-600">{card.copy}</span>
                            <span className="mt-4 flex flex-wrap gap-1.5">
                                {card.points.map((point) => (
                                    <span
                                        key={point}
                                        className="rounded-full bg-paper px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-neutral-500"
                                    >
                                        {point}
                                    </span>
                                ))}
                            </span>
                            <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-bold text-white transition-colors group-hover:bg-neutral-700">
                                {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </span>
                    </button>
                );
            })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
            <Sparkles className="mt-0.5 h-4 w-4 flex-none text-ink" />
            <p className="text-xs leading-relaxed text-neutral-600">
                This is a preview builder. Rendering isn’t switched on here — your work is saved as a draft in this
                browser. Generating a new ad costs 3 credits and a remix or edit costs 1 credit from your studio wallet.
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

const contextInputClass =
    "mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-bold text-ink outline-none transition-colors placeholder:font-semibold placeholder:text-neutral-300 focus:border-ink";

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

const BriefStep = ({ draft, update, fetchBusinessFromWebsite, updateContext, addImages, removeImage }) => {
    const graphic = draft.mode === "graphic";
    const context = draft.businessContext;
    const colors = Array.isArray(context?.colors) ? context.colors : [];
    const images = Array.isArray(draft.images) ? draft.images : [];

    return (
        <div>
            <StepHeading
                title="Start with your business."
                copy="Enter your website and Purple fills the context for you, or add the details yourself. The script, on-screen text and end card are written around this."
            />

            <div className="mt-6 rounded-2xl border border-neutral-200 p-4">
                <Field
                    label="Business website (optional)"
                    hint="Enter your domain, like purplebusiness.in. Purple reads your business, offerings, brand and images from it."
                >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                        <input
                            data-testid="va-website-input"
                            value={draft.website}
                            onChange={(event) => update("website", event.target.value)}
                            placeholder="e.g. purplebusiness.in"
                            maxLength={120}
                            inputMode="url"
                            className={`${inputClass} flex-1`}
                        />
                        <button
                            type="button"
                            data-testid="va-website-fetch"
                            disabled={!draft.website.trim()}
                            onClick={fetchBusinessFromWebsite}
                            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3.5 text-xs font-bold text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40 sm:mt-2"
                        >
                            <Wand2 className="h-4 w-4" /> Auto-fill from website
                        </button>
                    </div>
                </Field>
                <p className="mt-2 flex items-start gap-2 text-[10px] leading-relaxed text-neutral-400">
                    <Globe className="mt-0.5 h-3.5 w-3.5 flex-none" />
                    Preview: website reading uses sample data. Connect the live reader to fetch real pages.
                </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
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

            {context && (
                <section data-testid="va-context-card" className="mt-5 rounded-2xl bg-paper p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                            <CheckCircle2 className="h-3.5 w-3.5 text-ink" /> Business context
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-500">
                            {context.source === "website" ? "From website · sample" : "Added by you"}
                        </span>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
                        Purple uses this for this ad and future ad generations. Edit anything that is not right.
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <label className="block">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                Category
                            </span>
                            <input
                                data-testid="va-context-category"
                                value={context.category || ""}
                                onChange={(event) => updateContext("category", event.target.value)}
                                placeholder="e.g. Japanese restaurant"
                                maxLength={60}
                                className={contextInputClass}
                            />
                        </label>
                        <label className="block">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                Brand tone
                            </span>
                            <input
                                data-testid="va-context-tone"
                                value={context.tone || ""}
                                onChange={(event) => updateContext("tone", event.target.value)}
                                placeholder="e.g. Warm and playful"
                                maxLength={80}
                                className={contextInputClass}
                            />
                        </label>
                        <label className="block sm:col-span-2">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                Business description
                            </span>
                            <textarea
                                data-testid="va-context-description"
                                rows={2}
                                value={context.description || ""}
                                onChange={(event) => updateContext("description", event.target.value)}
                                placeholder="What the business does and what it offers"
                                maxLength={240}
                                className={`${contextInputClass} resize-none leading-relaxed`}
                            />
                        </label>
                        <label className="block sm:col-span-2">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                Target audience
                            </span>
                            <input
                                data-testid="va-context-audience"
                                value={context.audience || ""}
                                onChange={(event) => updateContext("audience", event.target.value)}
                                placeholder="e.g. Families in Indiranagar"
                                maxLength={120}
                                className={contextInputClass}
                            />
                        </label>
                    </div>
                    {colors.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                                Brand colours
                            </span>
                            {colors.map((color) => (
                                <span
                                    key={`${color.hex}-${color.name}`}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[10px] font-bold text-neutral-600"
                                >
                                    <span
                                        className="h-3 w-3 rounded-full border border-neutral-200"
                                        style={{ backgroundColor: color.hex }}
                                    />
                                    {color.name || color.hex}
                                </span>
                            ))}
                        </div>
                    )}
                </section>
            )}

            <section className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400">
                        Images <span className="font-semibold normal-case tracking-normal">(optional)</span>
                    </span>
                    <span className="text-[10px] text-neutral-400">
                        {images.length}/{MAX_BUSINESS_IMAGES} · product photos, logo, shop front
                    </span>
                </div>
                <div data-testid="va-images-list" className="mt-2 grid grid-cols-4 gap-2">
                    {images.map((image) => (
                        <span
                            key={image.id}
                            className="relative block aspect-square overflow-hidden rounded-xl border border-neutral-200 bg-paper"
                        >
                            <img src={image.src} alt={image.name} className="h-full w-full object-cover" />
                            <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-white">
                                {image.source === "website" ? "From website" : "Yours"}
                            </span>
                            <button
                                type="button"
                                data-testid={`va-image-remove-${image.id}`}
                                onClick={() => removeImage(image.id)}
                                aria-label={`Remove ${image.name}`}
                                className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-white/95 text-ink shadow-sm transition-colors hover:bg-white"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </span>
                    ))}
                    {images.length < MAX_BUSINESS_IMAGES && (
                        <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-neutral-300 bg-paper text-center transition-colors hover:border-ink">
                            <ImagePlus className="h-4 w-4 text-ink" />
                            <span className="text-[9px] font-bold text-ink">Add images</span>
                            <input
                                data-testid="va-images-upload"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="hidden"
                                onChange={addImages}
                            />
                        </label>
                    )}
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-neutral-400">
                    Add photos of your product, shop or team. Website images arrive here automatically when you
                    auto-fill.
                </p>
            </section>

            <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-xl bg-white text-ink">
                    {graphic ? <Shapes className="h-4 w-4" /> : <UserRound className="h-4 w-4" />}
                </span>
                <p className="text-xs leading-relaxed text-neutral-600">
                    {graphic
                        ? "Graphic creation: no actor needed. You will pick a graphic style next, then write the on-screen copy."
                        : "Human creation: you will pick a preset AI actor or upload your own actor in the Actor step."}
                </p>
            </div>
        </div>
    );
};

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
    const graphic = draft.mode === "graphic";
    const list = conceptsFor(draft.mode);
    const concept = conceptById(draft.concept);
    const index = list.findIndex((item) => item.id === draft.concept);

    return (
        <div>
            <StepHeading
                title={graphic ? "Select a graphic concept." : "Select a concept."}
                copy={
                    graphic
                        ? "Pick the graphic format, then edit any line of on-screen copy. Scenes keep the style you choose next."
                        : "Pick the structure, then edit any line. Scenes carry the actor and backdrop you choose next."
                }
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
                        Concept {index + 1} of {list.length}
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
                    {graphic ? `Concept ${index + 1} on-screen copy` : `Concept ${index + 1} script`}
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
                                            {!graphic && (
                                                <span className="h-11 w-9 overflow-hidden rounded-lg bg-paper">
                                                    {actorSrc ? (
                                                        <img src={actorSrc} alt="" className="h-full w-full object-cover" />
                                                    ) : (
                                                        <span className="grid h-full w-full place-items-center text-neutral-400">
                                                            <UserRound className="h-4 w-4" />
                                                        </span>
                                                    )}
                                                </span>
                                            )}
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
                                                <p className="text-sm leading-relaxed text-neutral-600">
                                                    {graphic ? scene.script : `“${scene.script}”`}
                                                </p>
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
                copy="Use a preset AI actor, or switch to a custom actor and upload your own photo."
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
                Preset actors are synthetic. Prefer a real face? Switch to Custom actor and upload your own photo.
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
            <StepHeading
                title={draft.mode === "graphic" ? "Pick a visual style." : "Select a background."}
                copy={
                    draft.mode === "graphic"
                        ? "Choose the backdrop mood for your graphic ad. Your logo, colours and images sit over it."
                        : "Set the backdrop for every scene. You can change it per concept later."
                }
            />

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
                    <span className="block font-display text-sm font-bold text-ink">
                        {draft.mode === "graphic" ? "Clean graphic background" : "Actor's default background"}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500">
                        {draft.mode === "graphic"
                            ? "Let Purple build the backdrop from your brand colours."
                            : "Keep the actor's built-in background — no extra composition needed."}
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
        <StepHeading
            title="Video settings."
            copy={
                draft.mode === "graphic"
                    ? "Length, format and the language of your on-screen text."
                    : "Length, format and how the product appears in the scene."
            }
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-paper px-4 py-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                <Sparkles className="h-4 w-4" /> Cost: {credits} credits per new ad
            </span>
            <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                Paid from your wallet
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
                    <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                        {draft.mode === "graphic" ? "Text language" : "Script language"}
                    </span>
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

        {draft.mode !== "graphic" && (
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
        )}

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
            A new ad costs 3 credits and a remix costs 1 credit. Credits come from your studio wallet and are spent
            when you generate.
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
        <StepHeading
            title={draft.mode === "graphic" ? "Creative prompt." : "Creative prompt & voice."}
            copy={
                draft.mode === "graphic"
                    ? "This is the direction the graphic render is built from. Edit anything."
                    : "This is the direction the render is built from. Edit anything."
            }
        />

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

        {draft.mode !== "graphic" && (
            <>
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
            </>
        )}

        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-paper p-4">
            <Video className="mt-0.5 h-4 w-4 flex-none text-ink" />
            <p className="text-xs leading-relaxed text-neutral-600">
                Generating here saves your direction as a draft and spends 3 credits from your studio wallet.
                Publishing switches on with a Purple Business account.
            </p>
        </div>
    </div>
);

const PreviewCard = ({ draft, actorSrc, actorName, backgroundSrc }) => {
    const scene = draft.scenes[0];
    const placement = placementById(draft.placement);
    const graphic = draft.mode === "graphic";
    const images = Array.isArray(draft.images) ? draft.images : [];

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
                            {graphic ? "Graphic" : draft.actorMode === "custom" ? "Your actor" : "AI actor"}
                        </span>
                    </div>

                    {!graphic && actorSrc && (
                        <div className="absolute bottom-[4.6rem] left-3 h-24 w-[4.5rem] overflow-hidden rounded-xl ring-2 ring-white/70 shadow-lg">
                            <img src={actorSrc} alt={actorName} className="h-full w-full object-cover" />
                        </div>
                    )}
                    {graphic && images.length > 0 && (
                        <div className="absolute right-2.5 top-11 flex flex-col gap-1.5">
                            {images.slice(0, 3).map((image) => (
                                <span
                                    key={image.id}
                                    className="block h-11 w-11 overflow-hidden rounded-lg bg-paper ring-2 ring-white/70 shadow"
                                >
                                    <img src={image.src} alt="" className="h-full w-full object-cover" />
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                            {scene?.label || "Hook"} · {graphic ? "Graphic" : placement.label}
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
                    {[conceptById(draft.concept).label, draft.duration, draft.ratio, graphic ? "Graphic-led" : actorName].map((chip) => (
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
    const graphic = ad.mode === "graphic";
    const editing = generating.kind === "edit";
    const actorSrc = graphic
        ? null
        : ad.actorMode === "custom"
            ? ad.customActor?.src
            : actorById(ad.actorId).src;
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
                        <Sparkles className="h-3.5 w-3.5" /> {editing ? "Applying edit" : generating.remix ? "Remixing" : "Generating"}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
                        {editing ? "Applying your edit." : generating.remix ? "Spinning a new cut." : "Putting your ad together."}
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
                        Simulated preview. The footage shown is a sample stand-in, and nothing is published.
                    </p>
                </div>
            </div>
        </div>
    );
};

const SuccessPanel = ({ ad, draft, actorSrc, backgroundSrc, onEdit, onRemix, onAgain, onExport }) => {
    const graphic = ad.mode === "graphic";
    const edited = ad.remixMode === "edit";
    const changes = Array.isArray(ad.remixChanges) ? ad.remixChanges : [];
    return (
    <div data-testid="va-success" className="mx-auto max-w-2xl py-4 text-center sm:py-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ink">
            <CheckCircle2 className="h-8 w-8 text-white" />
        </span>
        {ad.remixOf && (
            <span
                data-testid="va-remix-badge"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500"
            >
                {edited ? <Wand2 className="h-3 w-3" /> : <Shuffle className="h-3 w-3" />}{" "}
                {edited
                    ? `Edited${ad.editRange ? ` · ${ad.editRange}` : ""}`
                    : `${ad.remixMode === "selective" ? "Selective remix" : "Remix"} ${ad.remixCount || 1}`}
            </span>
        )}
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            Saved to your drafts.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-500">
            Your {ad.duration} {ad.ratio} {graphic ? "graphic-led" : "actor-led"} ad for {ad.business} is drafted.
            Rendering and publishing are not switched on in this preview yet.
        </p>

        {changes.length > 0 && (
            <div
                data-testid="va-remix-changes"
                className="mx-auto mt-5 max-w-xl rounded-[1.5rem] border border-neutral-200 bg-paper/60 p-4 text-left"
            >
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                    {edited ? "Changes applied" : "What changed"}
                </span>
                <ul className="mt-2 space-y-1.5">
                    {changes.map((change, changeIndex) => (
                        <li
                            key={`${change.label}-${changeIndex}`}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                        >
                            <Check className="mt-0.5 h-3.5 w-3.5 flex-none" strokeWidth={3} />
                            <span>
                                <strong>{change.label}:</strong> {change.value}
                            </span>
                        </li>
                    ))}
                </ul>
                {ad.remixRequest && (
                    <p className="mt-2 text-[11px] italic leading-relaxed text-neutral-500">“{ad.remixRequest}”</p>
                )}
            </div>
        )}

        <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-neutral-200 p-5 text-left sm:grid-cols-2">
            <SummaryRow label="Creation type" value={categoryLabel(ad.mode)} />
            <SummaryRow label="Concept" value={conceptById(ad.concept).label} />
            {!graphic && <SummaryRow label="Actor" value={ad.actorName} />}
            <SummaryRow label="Background" value={ad.backgroundName} />
            {!graphic && (
                <SummaryRow
                    label="Voice & language"
                    value={`${voiceById(ad.voiceId).name} · ${ad.language.split(" (")[0]}`}
                />
            )}
            <SummaryRow label="Format" value={`${ad.ratio} · ${ad.duration}`} />
            {!graphic && <SummaryRow label="Product placement" value={placementById(ad.placement).label} />}
            {ad.images?.length > 0 && <SummaryRow label="Images" value={`${ad.images.length} attached`} />}
            <SummaryRow label="Credits spent" value={`${Number(ad.credits || creditsFor())}`} />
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
                {!graphic && actorSrc && (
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
                data-testid="va-export-ad"
                onClick={onExport}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 sm:w-auto"
            >
                <ArrowDown className="h-4 w-4" /> Export advertisement
            </button>
            <button
                data-testid="va-remix"
                onClick={onRemix}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-ink sm:w-auto"
            >
                <Shuffle className="h-4 w-4" /> Remix this ad
            </button>
            <button
                data-testid="va-edit-ad"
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
        <p className="mt-3 text-[11px] leading-relaxed text-neutral-400">
            Remix changes only what you ask for — leave the box empty for a fresh concept, actor and voice. Edit opens a
            simple editor to change one part of the video, a line or an image.
        </p>
        <a
            href="#saved"
            className="mt-5 inline-block text-xs font-bold uppercase tracking-[0.14em] text-neutral-400 underline underline-offset-4 transition-colors hover:text-ink"
        >
            See saved drafts
        </a>
    </div>
    );
};

const SummaryRow = ({ label, value }) => (
    <div className="rounded-2xl bg-paper p-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">{label}</span>
        <p className="mt-1.5 text-sm font-bold leading-snug text-ink">{value || "—"}</p>
    </div>
);

const SavedCard = ({ ad, onOpen, onEdit, onDelete, onExport }) => {
    const graphic = ad.mode === "graphic";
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
                    {ad.remixOf ? (ad.remixMode === "edit" ? "Edited · " : "Remix · ") : ""}
                    {categoryShort(ad.mode)} · {conceptById(ad.concept).label}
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
                    {ad.business} · {graphic ? "Graphic-led" : ad.actorName} · {formatDate(ad.createdAt)}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onOpen}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink transition-colors hover:text-neutral-500"
                        >
                            Open draft <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={onEdit}
                            data-testid={`va-saved-edit-${ad.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink transition-colors hover:text-neutral-500"
                        >
                            <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                            onClick={onExport}
                            data-testid={`va-saved-export-${ad.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] transition-colors hover:text-[#4C1D95]"
                        >
                            <ArrowDown className="h-3.5 w-3.5" /> Export
                        </button>
                    </div>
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
