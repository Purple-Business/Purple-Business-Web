import { useEffect } from "react";
import { Check, Plus, Shuffle, Sparkles, Wand2, X } from "lucide-react";
import { LazyVideo } from "../site/shared";
import { PRIMARY_BUTTON } from "./StudioScreen";

const CHIPS = [
    { id: "background", label: "Change background", text: "Change the background to a sunny outdoor cafe" },
    { id: "text", label: "Change the text", text: "Change the closing line to “Visit us this weekend”" },
    { id: "tone", label: "Adjust the tone", text: "Make the tone calmer and more premium" },
    { id: "actor", label: "Swap the actor", text: "Use a different actor", actorOnly: true },
    { id: "concept", label: "Try a new concept", text: "Try a new concept" },
    { id: "image", label: "Feature a product image", text: "Feature the product image in the opening scene" },
];

export default function RemixDialog({
    ad,
    videoSrc,
    prompt,
    onPromptChange,
    changes = [],
    credits = 0,
    onClose,
    onApply,
}) {
    const graphic = ad?.mode === "graphic";
    const text = prompt.trim();
    const chips = CHIPS.filter((chip) => !chip.actorOnly || !graphic);

    useEffect(() => {
        const onKey = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    const toggleChip = (chipText) => {
        if (prompt.includes(chipText)) {
            onPromptChange(
                prompt
                    .replace(chipText, "")
                    .replace(/\s{2,}/g, " ")
                    .trim()
            );
            return;
        }
        onPromptChange(prompt.trim() ? `${prompt.trim()} ${chipText}` : chipText);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#111318]/50 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Remix this ad"
            data-testid="va-remix-dialog"
            onClick={onClose}
        >
            <div
                className="max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-t-[24px] bg-white p-5 sm:rounded-[24px]"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mx-auto h-1 w-10 rounded-full bg-neutral-200 sm:hidden" />
                <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
                            <Shuffle className="h-3.5 w-3.5" /> Remix
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#111318]">
                            What should change?
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                            Describe only the parts you want changed. Leave the box empty for a completely fresh take.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close remix"
                        className="grid h-9 w-9 flex-none place-items-center rounded-full border border-neutral-200 text-[#111318]"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-neutral-200 p-2.5">
                    <span className="relative block h-16 w-12 flex-none overflow-hidden rounded-xl bg-ink">
                        <LazyVideo src={videoSrc} className="absolute inset-0 h-full w-full object-cover opacity-90" />
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-[#111318]">
                            {ad?.business || "Your ad"}
                        </span>
                        <span className="mt-0.5 block truncate text-[11px] text-neutral-500">
                            {ad?.duration} · {ad?.ratio} · {graphic ? "Graphic-led" : ad?.actorName || "Actor-led"}
                        </span>
                    </span>
                    <span className="flex-none rounded-full bg-[#F5F3FF] px-2.5 py-1 text-[10px] font-bold text-[#6D28D9]">
                        1 credit
                    </span>
                </div>

                <label className="mt-4 block">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                        Changes you want (optional)
                    </span>
                    <textarea
                        data-testid="va-remix-prompt"
                        rows={3}
                        value={prompt}
                        onChange={(event) => onPromptChange(event.target.value)}
                        maxLength={240}
                        placeholder="e.g. Change the background to a sunny cafe, update the closing line, make the tone calmer"
                        className="mt-1.5 w-full resize-none rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-ink outline-none focus:border-ink"
                    />
                </label>

                <div className="mt-2 flex flex-wrap gap-1.5">
                    {chips.map((chip) => {
                        const active = prompt.includes(chip.text);
                        return (
                            <button
                                key={chip.id}
                                type="button"
                                data-testid={`va-remix-chip-${chip.id}`}
                                onClick={() => toggleChip(chip.text)}
                                aria-pressed={active}
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[10px] font-bold transition-colors ${
                                    active
                                        ? "border-[#6D28D9] bg-[#F5F3FF] text-[#6D28D9]"
                                        : "border-neutral-200 text-neutral-600 hover:border-ink hover:text-ink"
                                }`}
                            >
                                {active ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                {chip.label}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-4 rounded-2xl bg-paper p-3.5" data-testid="va-remix-preview">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                        <Sparkles className="h-3.5 w-3.5" /> {text ? "Planned changes" : "Full remix"}
                    </span>
                    {text && changes.length > 0 ? (
                        <ul className="mt-2 space-y-1.5">
                            {changes.map((change, index) => (
                                <li key={`${change.label}-${index}`} className="flex items-start gap-2 text-xs text-ink">
                                    <Check className="mt-0.5 h-3.5 w-3.5 flex-none" strokeWidth={3} />
                                    <span>
                                        <strong>{change.label}:</strong> {change.value}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                            No prompt: the whole ad gets a new{" "}
                            {graphic ? "concept and graphic style." : "concept, actor and voice."}
                        </p>
                    )}
                </div>

                <p className="mt-3 text-[11px] text-neutral-500">
                    You have {credits} {credits === 1 ? "credit" : "credits"}. A remix costs 1 credit.
                </p>

                <div className="mt-3 space-y-1">
                    <button
                        type="button"
                        data-testid="va-remix-apply"
                        onClick={onApply}
                        className={PRIMARY_BUTTON}
                    >
                        <Wand2 className="h-4 w-4" /> {text ? "Apply changes" : "Remix with a new look"} · 1 credit
                    </button>
                    <button
                        type="button"
                        data-testid="va-remix-cancel"
                        onClick={onClose}
                        className="w-full py-2.5 text-xs font-bold text-neutral-500 transition-colors hover:text-[#111318]"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
