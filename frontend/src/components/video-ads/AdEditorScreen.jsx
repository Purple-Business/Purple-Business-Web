import { useMemo, useRef, useState } from "react";
import { Clock, ImagePlus, Play, Scissors, Trash2, Upload, Wand2 } from "lucide-react";
import { toast } from "sonner";
import StudioScreen, { PRIMARY_BUTTON } from "./StudioScreen";
import { readImageFile } from "./imageUpload";
import { durationSeconds, formatSeconds, sceneTimes, timeToSeconds } from "./studioTiming";

const EDIT_CHIPS = [
    { id: "background", label: "Change background", text: "Change the background to a sunny outdoor cafe" },
    { id: "text", label: "Change the text", text: "Change the text in this part to “Visit us this weekend”" },
    { id: "tone", label: "Adjust the tone", text: "Make the tone calmer and more premium" },
    { id: "image", label: "Replace the image", text: "Replace the image in this part with a product close-up" },
];

const textareaClass =
    "mt-1.5 w-full resize-none rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-ink outline-none focus:border-ink";

export default function AdEditorScreen({ ad, credits = 0, videoSrc, onBack, onApply }) {
    const scenes = useMemo(
        () => (ad.scenes?.length ? ad.scenes : [{ id: "scene-1", label: "Full video", script: "" }]),
        [ad]
    );
    const times = useMemo(() => sceneTimes(ad.duration), [ad.duration]);
    const total = durationSeconds(ad.duration);
    const graphic = ad.mode === "graphic";

    const [selectedId, setSelectedId] = useState(scenes[0].id);
    const [scripts, setScripts] = useState(() =>
        Object.fromEntries(scenes.map((scene) => [scene.id, scene.script || ""]))
    );
    const [images, setImages] = useState({});
    const [prompt, setPrompt] = useState("");
    const videoRef = useRef(null);

    const index = Math.max(0, scenes.findIndex((scene) => scene.id === selectedId));
    const scene = scenes[index] || scenes[0];
    const startLabel = times[index] || "0:00";
    const endLabel = times[index + 1] || formatSeconds(total);
    const currentScript = scripts[scene.id] ?? scene.script ?? "";
    const scriptChanged = currentScript.trim() !== (scene.script || "").trim();
    const pickedImage = images[scene.id];
    const sceneImage = pickedImage || scene.image || null;
    const businessImages = Array.isArray(ad.images) ? ad.images : [];
    const text = prompt.trim();
    const canApply = Boolean(text || scriptChanged || pickedImage);

    const selectScene = (nextIndex) => {
        const target = scenes[nextIndex];
        if (!target) return;
        setSelectedId(target.id);
        const seconds = timeToSeconds(times[nextIndex] || "0:00");
        if (videoRef.current) {
            try {
                videoRef.current.currentTime = seconds;
            } catch {
                // The sample video may still be loading. Selection still changes.
            }
        }
    };

    const toggleChip = (chipText) => {
        if (prompt.includes(chipText)) {
            setPrompt(
                prompt
                    .replace(chipText, "")
                    .replace(/\s{2,}/g, " ")
                    .trim()
            );
            return;
        }
        setPrompt(prompt.trim() ? `${prompt.trim()} ${chipText}` : chipText);
    };

    const handleImage = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        try {
            const src = await readImageFile(file, 700);
            setImages((current) => ({ ...current, [scene.id]: { src, name: file.name, source: "upload" } }));
            toast.success("Image added to this part.");
        } catch (error) {
            toast.error(error.message);
        }
    };

    const apply = () => {
        if (!canApply) return;
        onApply({
            ad,
            sceneId: scene.id,
            prompt: text,
            script: currentScript,
            scriptChanged,
            image: pickedImage || null,
            startLabel,
            endLabel,
            sceneLabel: scene.label,
        });
    };

    return (
        <StudioScreen
            testId="va-editor-screen"
            title="Edit this ad"
            backTestId="va-editor-back"
            onBack={onBack}
            right={
                <span className="whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[10px] font-semibold text-[#374151]">
                    {credits} Credits
                </span>
            }
            footer={
                <div className="space-y-1">
                    <button
                        type="button"
                        data-testid="va-editor-apply"
                        disabled={!canApply}
                        onClick={apply}
                        className={`${PRIMARY_BUTTON} disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                        <Wand2 className="h-4 w-4" /> Apply edit to this part · 1 credit
                    </button>
                    <button
                        type="button"
                        data-testid="va-editor-cancel"
                        onClick={onBack}
                        className="w-full py-2.5 text-xs font-bold text-neutral-500 transition-colors hover:text-[#111318]"
                    >
                        Cancel
                    </button>
                </div>
            }
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h1 className="font-display text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#111318]">
                        Edit one part at a time.
                    </h1>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#6B7280]">
                        Pick a part of the timeline, then describe the change. Only that part of the ad changes.
                    </p>
                </div>
            </div>

            <div className="mt-4 flex justify-center">
                <div className="relative w-full max-w-[200px] overflow-hidden rounded-[1.25rem] bg-ink">
                    <div className="aspect-[9/16]">
                        <video
                            ref={videoRef}
                            controls
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                            data-testid="va-editor-video"
                        >
                            <source src={videoSrc.replace(".mp4", ".webm")} type="video/webm" />
                            <source src={videoSrc} type="video/mp4" />
                        </video>
                    </div>
                    <span className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-ink">
                        <Play className="h-2.5 w-2.5 fill-ink" /> Sample preview
                    </span>
                    {sceneImage && (
                        <span className="pointer-events-none absolute bottom-12 right-2 h-12 w-12 overflow-hidden rounded-lg ring-2 ring-white/80 shadow-lg">
                            <img src={sceneImage.src} alt="" className="h-full w-full object-cover" />
                        </span>
                    )}
                </div>
            </div>

            <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                        <Scissors className="h-3.5 w-3.5" /> Timeline
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                        <Clock className="h-3 w-3" /> {formatSeconds(total)} total
                    </span>
                </div>
                <div
                    className="mt-2 flex h-16 items-stretch gap-1"
                    role="group"
                    aria-label="Video timeline"
                    data-testid="va-editor-timeline"
                >
                    {scenes.map((item, itemIndex) => {
                        const start = timeToSeconds(times[itemIndex] || "0:00");
                        const end = timeToSeconds(times[itemIndex + 1] || formatSeconds(total));
                        const grow = Math.max(1, end - start);
                        const active = item.id === selectedId;
                        const edited =
                            (scripts[item.id] ?? item.script ?? "").trim() !== (item.script || "").trim() ||
                            Boolean(images[item.id]);
                        return (
                            <button
                                key={item.id}
                                type="button"
                                data-testid={`va-editor-scene-${itemIndex}`}
                                onClick={() => selectScene(itemIndex)}
                                aria-pressed={active}
                                style={{ flexGrow: grow, flexBasis: 0 }}
                                className={`min-w-0 rounded-xl border px-2 py-1.5 text-left transition-colors ${
                                    active
                                        ? "border-[#6D28D9] bg-[#F5F3FF] text-[#4C1D95]"
                                        : "border-[#E5E7EB] bg-white text-neutral-500 hover:border-neutral-400"
                                }`}
                            >
                                <span className="block truncate text-[9px] font-bold">{times[itemIndex] || "0:00"}</span>
                                <span className="mt-1 flex items-center gap-1">
                                    <span
                                        className={`h-1 flex-1 rounded-full ${active ? "bg-[#7C3AED]" : "bg-neutral-200"}`}
                                    />
                                    {edited && <span className="h-1.5 w-1.5 flex-none rounded-full bg-[#7C3AED]" />}
                                </span>
                                <span className="mt-1 block truncate text-[9px] font-bold">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
                    Editing <strong className="text-ink">{startLabel}–{endLabel}</strong> · {scene.label}
                </p>
            </div>

            <label className="mt-4 block">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                    What should change in this part?
                </span>
                <textarea
                    data-testid="va-editor-prompt"
                    rows={3}
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    maxLength={240}
                    placeholder="e.g. Change the background to a sunny cafe, update the text, make the tone calmer"
                    className={textareaClass}
                />
            </label>

            <div className="mt-2 flex flex-wrap gap-1.5">
                {EDIT_CHIPS.map((chip) => {
                    const active = prompt.includes(chip.text);
                    return (
                        <button
                            key={chip.id}
                            type="button"
                            data-testid={`va-editor-chip-${chip.id}`}
                            onClick={() => toggleChip(chip.text)}
                            aria-pressed={active}
                            className={`rounded-full border px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                                active
                                    ? "border-[#6D28D9] bg-[#F5F3FF] text-[#6D28D9]"
                                    : "border-neutral-200 text-neutral-600 hover:border-ink hover:text-ink"
                            }`}
                        >
                            {chip.label}
                        </button>
                    );
                })}
            </div>

            <label className="mt-4 block">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                    {graphic ? "On-screen text in this part" : "Script / on-screen text in this part"}
                </span>
                <textarea
                    data-testid="va-editor-script"
                    rows={2}
                    value={currentScript}
                    onChange={(event) => setScripts((current) => ({ ...current, [scene.id]: event.target.value }))}
                    maxLength={220}
                    className={textareaClass}
                />
            </label>

            <div className="mt-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                    Image for this part (optional)
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                    {sceneImage && (
                        <span className="relative block h-14 w-14 overflow-hidden rounded-xl border border-neutral-200 bg-paper">
                            <img src={sceneImage.src} alt={sceneImage.name || "Image for this part"} className="h-full w-full object-cover" />
                        </span>
                    )}
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-2 text-[11px] font-bold text-ink transition-colors hover:border-ink">
                        <Upload className="h-3.5 w-3.5" /> {sceneImage ? "Replace image" : "Add image"}
                        <input
                            data-testid="va-editor-image-upload"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={handleImage}
                        />
                    </label>
                    {pickedImage && (
                        <button
                            type="button"
                            data-testid="va-editor-image-remove"
                            onClick={() =>
                                setImages((current) => {
                                    const next = { ...current };
                                    delete next[scene.id];
                                    return next;
                                })
                            }
                            className="inline-flex items-center gap-1 rounded-full px-2 py-2 text-[11px] font-bold text-neutral-500 hover:text-ink"
                        >
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                    )}
                </div>
                {businessImages.length > 0 && (
                    <div className="mt-3">
                        <span className="text-[10px] font-bold text-neutral-400">Or use one of your business images</span>
                        <div className="mt-1.5 flex flex-wrap gap-2">
                            {businessImages.map((image, imageIndex) => {
                                const active = pickedImage?.id === image.id;
                                return (
                                    <button
                                        key={image.id}
                                        type="button"
                                        data-testid={`va-editor-use-image-${imageIndex}`}
                                        onClick={() =>
                                            setImages((current) => ({
                                                ...current,
                                                [scene.id]: active ? null : image,
                                            }))
                                        }
                                        aria-pressed={active}
                                        className={`block h-11 w-11 overflow-hidden rounded-lg border-2 transition-colors ${
                                            active ? "border-[#6D28D9]" : "border-transparent hover:border-neutral-300"
                                        }`}
                                    >
                                        <img src={image.src} alt={image.name || ""} className="h-full w-full object-cover" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
                <p className="mt-2 flex items-start gap-2 text-[10px] leading-relaxed text-neutral-400">
                    <ImagePlus className="mt-0.5 h-3.5 w-3.5 flex-none" />
                    Add a product photo or use one of the images saved with your business.
                </p>
            </div>

            <div className="mt-4 rounded-2xl bg-paper p-3.5 text-[11px] leading-relaxed text-neutral-500">
                Preview footage is a sample. Applying an edit uses 1 credit, the same as a remix, and updates only{" "}
                <strong className="text-ink">{startLabel}–{endLabel}</strong> of this ad.
            </div>
        </StudioScreen>
    );
}
