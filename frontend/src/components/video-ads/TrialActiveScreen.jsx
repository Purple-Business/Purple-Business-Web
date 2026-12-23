import { Check } from "lucide-react";
import StudioScreen, { PRIMARY_BUTTON } from "./StudioScreen";
import { PLAN_DETAILS } from "./studioWallet";

export default function TrialActiveScreen({ planId = "trial", onReturn, onViewBilling }) {
    const plan = PLAN_DETAILS[planId] || PLAN_DETAILS.trial;
    const isTrial = plan.id === "trial";
    const rows = [
        { label: "Plan", value: plan.planLabel, badge: "Active" },
        { label: "Credits", value: plan.creditsLine },
        { label: "Exports", value: plan.exportsLine },
    ];

    return (
        <StudioScreen
            testId="va-trial-active-screen"
            backTestId="va-trial-back"
            onBack={onReturn}
            footer={
                <div className="space-y-2.5 text-center">
                    <button
                        type="button"
                        data-testid="va-trial-return"
                        onClick={onReturn}
                        className={PRIMARY_BUTTON}
                    >
                        Return to Workspace
                    </button>
                    <button
                        type="button"
                        data-testid="va-trial-billing"
                        onClick={onViewBilling}
                        className="w-full py-2 text-[12px] font-semibold text-[#6B7280] transition-colors hover:text-[#111318]"
                    >
                        View Billing Details
                    </button>
                </div>
            }
        >
            <div className="flex flex-1 flex-col justify-center pb-4 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#EDE9FE]">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#111318] text-white">
                        <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                </span>
                <h1 className="mt-5 font-display text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#111318]">
                    {isTrial ? "Your free trial is active!" : `Your ${plan.name} plan is active!`}
                </h1>
                <p className="mx-auto mt-2.5 max-w-[280px] text-[13px] leading-relaxed text-[#6B7280]">
                    Your previous advertisements, remixes, and brand assets are all saved and ready.
                </p>

                <section aria-label="Plan summary" className="mt-7 rounded-[16px] border border-[#E5E7EB] bg-white p-4 text-left">
                    {rows.map((row, index) => (
                        <div
                            key={row.label}
                            className={`flex items-start justify-between gap-3 py-3.5 ${
                                index === 0 ? "pt-1" : "border-t border-[#F1F2F6]"
                            } ${index === rows.length - 1 ? "pb-1" : ""}`}
                        >
                            <div className="min-w-0">
                                <span className="block text-[10px] font-semibold text-[#6B7280]">{row.label}</span>
                                <span className="mt-1 block text-[13px] font-bold leading-snug text-[#111318]">
                                    {row.value}
                                </span>
                            </div>
                            {row.badge ? (
                                <span
                                    data-testid="va-trial-active-badge"
                                    className="mt-3 flex-none rounded-full bg-[#A7F3D0] px-2.5 py-1 text-[9px] font-bold text-[#047857]"
                                >
                                    {row.badge}
                                </span>
                            ) : null}
                        </div>
                    ))}
                </section>
            </div>
        </StudioScreen>
    );
}
