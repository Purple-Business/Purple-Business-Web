import React from "react";
import { ArrowLeft } from "lucide-react";

export default function StepHeader({ title, step, totalSteps, onBack }) {
    return (
        <>
            {/* Top Bar with Back and Title */}
            <div className="relative flex items-center justify-center pt-2 pb-4">
                <button
                    onClick={onBack}
                    className="absolute left-0 w-9 h-9 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-colors"
                    aria-label="Back"
                >
                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <div className="text-center">
                    <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">Questionnaire</p>
                    <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                        {title}
                    </h2>
                </div>
            </div>

            {/* Stepper indicator */}
            <div className="pt-2 pb-6 text-center">
                <p className="text-[12px] font-semibold text-neutral-500 mb-2.5">
                    Step {step} of {totalSteps}
                </p>
                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
                    {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
                        <div
                            key={s}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                s <= step ? "bg-neutral-900" : "bg-purple-100"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}
