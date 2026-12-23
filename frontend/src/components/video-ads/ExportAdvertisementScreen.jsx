import { useState } from "react";
import { Check, Play } from "lucide-react";
import { LazyVideo } from "../site/shared";
import StudioScreen, { PRIMARY_BUTTON, SECONDARY_BUTTON } from "./StudioScreen";

const SAMPLE_VIDEOS = {
    testimonial: "/assets/site/videos/ad-4.mp4",
    offer: "/assets/site/videos/ad-1.mp4",
    problem: "/assets/site/videos/ad-5.mp4",
    founder: "/assets/site/videos/ad-2.mp4",
};

const previewVideoFor = (ad) => SAMPLE_VIDEOS[ad?.concept] || "/assets/site/videos/ad-3.mp4";

const OPTIONS = [
    {
        id: "free",
        title: "Free Export",
        recommended: false,
        subtitle: "Free — Always available",
        lines: ["720p Standard Resolution", "Includes subtle Purple watermark"],
    },
    {
        id: "pro",
        title: "Professional Export",
        recommended: true,
        subtitle: "Studio-grade quality on paid plan",
        lines: ["1080p / 4K Ultra HD", "Watermark-free commercial export", "1-click Meta & TikTok publishing"],
    },
];

export default function ExportAdvertisementScreen({ ad, hdUnlocked = false, onBack, onUpgrade, onDownload }) {
    const [quality, setQuality] = useState("free");
    const selectedPro = quality === "pro";

    const handlePrimary = () => {
        if (!hdUnlocked) {
            onUpgrade();
            return;
        }
        onDownload(selectedPro ? "pro" : "free");
    };

    const primaryLabel = !hdUnlocked
        ? "Upgrade to Export in HD"
        : selectedPro
            ? "Download in HD (1080p)"
            : "Download Free (720p)";

    const showSecondaryFree = hdUnlocked ? selectedPro : true;

    return (
        <StudioScreen
            testId="va-export-screen"
            title="Export Advertisement"
            backTestId="va-export-back"
            onBack={onBack}
            footer={
                <div className="space-y-2.5">
                    <button
                        type="button"
                        data-testid="va-export-primary"
                        onClick={handlePrimary}
                        className={PRIMARY_BUTTON}
                    >
                        {primaryLabel}
                    </button>
                    {showSecondaryFree ? (
                        <button
                            type="button"
                            data-testid="va-export-download-free"
                            onClick={() => onDownload("free")}
                            className={SECONDARY_BUTTON}
                        >
                            Download Free (720p)
                        </button>
                    ) : null}
                </div>
            }
        >
            <div className="relative mx-auto mt-1 w-[186px] overflow-hidden rounded-[22px] border-[5px] border-[#111318] bg-ink shadow-[0_18px_40px_rgba(15,23,42,0.18)]">
                <div className="relative aspect-[9/15] w-full overflow-hidden">
                    <LazyVideo
                        key={previewVideoFor(ad)}
                        src={previewVideoFor(ad)}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/70" />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-black/55 px-2 py-1 text-[8px] font-bold tracking-[0.02em] text-white backdrop-blur-sm">
                        720p Standard Preview
                    </span>
                    <span className="absolute right-2.5 top-2.5 grid h-4 w-4 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-md">
                        <Play className="ml-0.5 h-5 w-5 fill-[#111318] text-[#111318]" />
                    </span>
                    <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-3 py-1.5">
                        <span className="truncate text-[9px] font-bold text-white">
                            {ad?.business ? ad.business : "Purple ad"}
                        </span>
                        <span className="flex-none rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold text-white">
                            Purple
                        </span>
                    </div>
                </div>
            </div>
            <p className="mt-2 text-center text-[10px] text-neutral-400">Preview uses the studio sample clip.</p>

            <div className="mt-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-[#111318]">Choose Export Quality</h2>
                <span className="text-[11px] font-semibold text-[#6B7280]">2 options</span>
            </div>

            <div className="mt-2.5 space-y-2.5" role="radiogroup" aria-label="Export quality">
                {OPTIONS.map((option) => {
                    const active = quality === option.id;
                    const locked = option.id === "pro" && !hdUnlocked;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            data-testid={`va-export-option-${option.id}`}
                            onClick={() => setQuality(option.id)}
                            className={`flex w-full items-start gap-3 rounded-[14px] border p-3.5 text-left transition-colors ${
                                active ? "border-[#111318] bg-[#FAFAFB]" : "border-[#E5E7EB] bg-white hover:border-[#C4B5FD]"
                            }`}
                        >
                            <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-2">
                                    <span className="font-display text-[14px] font-bold text-[#111318]">
                                        {option.title}
                                    </span>
                                    {option.recommended ? (
                                        <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[9px] font-bold text-[#374151]">
                                            Recommended
                                        </span>
                                    ) : null}
                                </span>
                                <span className="mt-0.5 block text-[11.5px] font-semibold text-[#1F2937]">
                                    {option.subtitle}
                                    {locked ? " · Upgrade to unlock" : ""}
                                </span>
                                <span className="mt-2 block space-y-1">
                                    {option.lines.map((line) => (
                                        <span key={line} className="block text-[11.5px] leading-snug text-[#6B7280]">
                                            {line}
                                        </span>
                                    ))}
                                </span>
                            </span>
                            {active ? (
                                <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#6D28D9] text-white">
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                            ) : (
                                <span className="mt-0.5 h-5 w-5 flex-none rounded-full border-2 border-[#D1D5DB] bg-white" />
                            )}
                        </button>
                    );
                })}
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-neutral-400">
                Sample preview. Downloads use the studio stand-in clip; real renders switch on with a live account.
            </p>
        </StudioScreen>
    );
}
