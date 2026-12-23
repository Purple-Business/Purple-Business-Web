import { useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import StudioScreen, { PURPLE_BUTTON, TEXT_LINK } from "./StudioScreen";

const FEATURES = [
    "Higher monthly generation limits",
    "Advanced scene-by-scene ad remixing",
    "HD 1080p & 4K watermark-free exports",
    "Multiple ad formats (Motion, UGC, 3D)",
    "Saved brand preferences & brand kits",
    "Campaign management",
];

const PLANS = [
    {
        id: "trial",
        name: "7-Day Free Trial",
        badge: "Professional",
        copy: "Standard exports with a Purple watermark during the trial. Then ₹1,999/mo.",
        purpleTitle: false,
    },
    {
        id: "pro",
        name: "Purple Pro",
        copy: "₹1,999/mo + 200 credits per month\nImmediate access. Cancel anytime.",
        purpleTitle: true,
    },
    {
        id: "starter",
        name: "Starter",
        copy: "₹999/mo + 60 credits per month\nCore creation tools. Cancel anytime.",
        purpleTitle: false,
    },
];

export default function PurplePlansScreen({ onBack, onStart }) {
    const [selected, setSelected] = useState("trial");
    const startedPlan = PLANS.find((plan) => plan.id === selected) || PLANS[0];

    return (
        <StudioScreen
            testId="va-plans-screen"
            title="Purple Plans"
            backTestId="va-plans-back"
            onBack={onBack}
            footer={
                <div className="space-y-2.5 text-center">
                    <button
                        type="button"
                        data-testid="va-plans-start"
                        onClick={() => onStart(selected)}
                        className={PURPLE_BUTTON}
                    >
                        {selected === "trial"
                            ? "Start 7-Day Free Trial"
                            : selected === "pro"
                                ? "Continue with Purple Pro"
                                : "Continue with Starter"}
                    </button>
                    <p className="text-[11px] text-[#6B7280]">Cancel anytime in settings. No hidden fees.</p>
                    <button
                        type="button"
                        data-testid="va-plans-restore"
                        onClick={() => toast("Restore purchases is sample data in this preview.")}
                        className={TEXT_LINK}
                    >
                        Restore Purchases
                    </button>
                </div>
            }
        >
            <h1 className="mt-2 font-display text-[21px] font-bold leading-[1.2] tracking-[-0.025em] text-[#111318]">
                Scale your brand with studio-grade AI ads
            </h1>

            <ul className="mt-4 space-y-2.5 rounded-[16px] border border-[#E5E7EB] bg-white p-4">
                {FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#374151]">
                        <span className="mt-0.5 grid h-[18px] w-[18px] flex-none place-items-center rounded-full bg-[#D1FAE5] text-[#059669]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                        </span>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Purple plans">
                {PLANS.map((plan) => {
                    const active = selected === plan.id;
                    return (
                        <button
                            key={plan.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            data-testid={`va-plans-option-${plan.id}`}
                            onClick={() => setSelected(plan.id)}
                            className={`flex w-full items-start gap-3 rounded-[14px] border p-3.5 text-left transition-colors ${
                                active
                                    ? "border-[#7C3AED] bg-[#F5F3FF]"
                                    : "border-[#E5E7EB] bg-white hover:border-[#C4B5FD]"
                            }`}
                        >
                            <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={`font-display text-[14px] font-bold ${
                                            plan.purpleTitle ? "text-[#6D28D9]" : "text-[#111318]"
                                        }`}
                                    >
                                        {plan.name}
                                    </span>
                                    {plan.badge ? (
                                        <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-[#374151] ring-1 ring-[#E5E7EB]">
                                            {plan.badge}
                                        </span>
                                    ) : null}
                                </span>
                                {plan.copy.split("\n").map((line, index) => (
                                    <span
                                        key={line}
                                        className={`block ${
                                            index === 0 ? "mt-1 text-[11.5px] font-semibold text-[#1F2937]" : "mt-0.5 text-[11px] text-[#6B7280]"
                                        }`}
                                    >
                                        {line}
                                    </span>
                                ))}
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
            <span className="sr-only" data-testid="va-plans-selected">
                {startedPlan.name}
            </span>
        </StudioScreen>
    );
}
