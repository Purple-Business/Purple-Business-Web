import { Check } from "lucide-react";
import StudioScreen, { PRIMARY_BUTTON } from "./StudioScreen";

const BENEFITS = [
    "HD 1080p & 4K watermark-free downloads",
    "Higher monthly generation limits",
    "Advanced scene-by-scene remixing",
    "Saved brand kits & campaign management",
];

export default function UpgradeToKeepCreatingScreen({ credits = 0, onBack, onStartTrial, onBuyTopUp }) {
    return (
        <StudioScreen
            testId="va-upgrade-screen"
            backTestId="va-upgrade-back"
            onBack={onBack}
            right={
                <span
                    data-testid="va-upgrade-credits-left"
                    className="whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[10px] font-semibold text-[#374151]"
                >
                    {credits} Credits Left
                </span>
            }
            footer={
                <div className="space-y-3">
                    <button
                        type="button"
                        data-testid="va-upgrade-start-trial"
                        onClick={onStartTrial}
                        className={PRIMARY_BUTTON}
                    >
                        Start a 7-Day Free Trial
                    </button>
                    <div className="rounded-[12px] border border-[#E5E7EB] px-4 py-3 text-center text-[12px] leading-relaxed text-[#6B7280]">
                        Need just a few more?{" "}
                        <button
                            type="button"
                            data-testid="va-upgrade-buy-topup"
                            onClick={onBuyTopUp}
                            className="font-bold text-[#6D28D9] underline underline-offset-2 hover:text-[#4C1D95]"
                        >
                            Buy a Credit Top-Up Pack
                        </button>
                    </div>
                </div>
            }
        >
            <div className="pt-5 text-center">
                <h1 className="font-display text-[24px] font-bold leading-tight tracking-[-0.025em] text-[#111318]">
                    Upgrade to Keep Creating!
                </h1>
                <p className="mx-auto mt-2.5 max-w-[310px] text-[13px] leading-relaxed text-[#6B7280]">
                    Your drafts and generated ads are safely saved. Upgrade to keep creating and unlock studio-grade
                    exports.
                </p>
            </div>

            <section
                aria-label="Purple Pro benefits"
                className="mt-7 rounded-[16px] border border-[#ECEAFB] bg-[#FAFAFF] p-4"
            >
                <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-[15px] font-bold text-[#111318]">Purple Pro Benefits</h2>
                    <span className="rounded-full bg-[#D1FAE5] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-[#047857]">
                        Studio
                    </span>
                </div>
                <ul className="mt-4 space-y-3.5">
                    {BENEFITS.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-[13px] leading-snug text-[#1F2937]">
                            <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#D1FAE5] text-[#059669]">
                                <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                            <span>{benefit}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </StudioScreen>
    );
}
