import React from "react";
import { ArrowRight, Check } from "lucide-react";

export default function StepFooter({ onBack, onNext, isLastStep = false, nextText }) {
    return (
        <div className="pt-4 pb-2 border-t border-neutral-100 flex items-center justify-between">
            <button
                type="button"
                onClick={onBack}
                className="w-[98px] h-[36px] rounded-[8px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold text-sm transition-colors flex items-center justify-center opacity-100"
                style={{ width: "98px", height: "36px", borderRadius: "8px", opacity: 1 }}
            >
                Back
            </button>
            <button
                type="button"
                onClick={onNext}
                className="min-w-[98px] px-6 h-[36px] rounded-[8px] bg-neutral-900 hover:bg-black text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-sm opacity-100"
                style={{ height: "36px", borderRadius: "8px", opacity: 1 }}
            >
                {isLastStep ? (
                    <>
                        <span>{nextText || "Complete & Save"}</span>
                        <Check className="w-4 h-4 stroke-[3]" />
                    </>
                ) : (
                    <>
                        <span>{nextText || "Next"}</span>
                        <ArrowRight className="w-4 h-4" />
                    </>
                )}
            </button>
        </div>
    );
}
