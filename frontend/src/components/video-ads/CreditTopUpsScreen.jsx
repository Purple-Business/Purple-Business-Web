import { useState } from "react";
import { Check } from "lucide-react";
import StudioScreen, { PRIMARY_BUTTON } from "./StudioScreen";
import { TOPUP_PACKS } from "./studioWallet";

export default function CreditTopUpsScreen({ credits = 0, onBack, onPurchase, onExploreProfessional }) {
    const [selected, setSelected] = useState(TOPUP_PACKS.find((pack) => pack.popular)?.id || TOPUP_PACKS[0].id);
    const pack = TOPUP_PACKS.find((item) => item.id === selected) || TOPUP_PACKS[0];

    return (
        <StudioScreen
            testId="va-topups-screen"
            title="Credit Top-Ups"
            backTestId="va-topups-back"
            onBack={onBack}
            right={
                <span
                    data-testid="va-topups-credits"
                    className="whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[10px] font-semibold text-[#374151]"
                >
                    {credits} Credits
                </span>
            }
            footer={
                <button
                    type="button"
                    data-testid="va-topups-purchase"
                    onClick={() => onPurchase(pack)}
                    className={PRIMARY_BUTTON}
                >
                    Purchase {pack.credits} Credits ({pack.priceLabel})
                </button>
            }
        >
            <p className="mt-1 text-[13px] leading-relaxed text-[#6B7280]">
                Pay as you go — credits never expire. Ideal for seasonal campaigns.
            </p>

            <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Credit top-up packs">
                {TOPUP_PACKS.map((item) => {
                    const active = selected === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            data-testid={`va-topups-pack-${item.id}`}
                            onClick={() => setSelected(item.id)}
                            className={`flex w-full items-center gap-3 rounded-[14px] border p-3.5 text-left transition-colors ${
                                active
                                    ? "border-[#7C3AED] bg-[#F5F3FF]"
                                    : "border-[#E5E7EB] bg-white hover:border-[#C4B5FD]"
                            }`}
                        >
                            {active ? (
                                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#6D28D9] text-white">
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                            ) : (
                                <span className="h-5 w-5 flex-none rounded-full border-2 border-[#D1D5DB] bg-white" />
                            )}
                            <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-2">
                                    <span className="text-[10.5px] font-semibold text-[#6B7280]">{item.name}</span>
                                    {item.popular ? (
                                        <span className="rounded-full bg-[#E0E7FF] px-2 py-0.5 text-[9px] font-bold text-[#4338CA]">
                                            Popular
                                        </span>
                                    ) : null}
                                </span>
                                <span className="mt-0.5 block font-display text-[17px] font-bold leading-tight text-[#111318]">
                                    {item.credits} Credits
                                </span>
                                <span className="mt-0.5 block text-[11px] text-[#6B7280]">{item.note}</span>
                            </span>
                            <span className="flex-none text-[13px] font-bold text-[#111318]">{item.priceLabel}</span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-4 rounded-[14px] border border-[#E5E7EB] bg-white px-4 py-3.5 text-[12px] leading-relaxed text-[#6B7280]">
                Need unlimited HD exports & brand kits?{" "}
                <button
                    type="button"
                    data-testid="va-topups-explore-pro"
                    onClick={onExploreProfessional}
                    className="font-bold text-[#6D28D9] underline underline-offset-2 hover:text-[#4C1D95]"
                >
                    Explore Professional →
                </button>
            </div>
        </StudioScreen>
    );
}
