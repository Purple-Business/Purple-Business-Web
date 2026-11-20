import React, { useState } from "react";
import { Check } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { techComfortOptions, digitalPlatformOptions } from "../questionnaireData";

export default function TechnologyModule({ data, setData, onBack, onComplete }) {
    const [step, setStep] = useState(1);
    const totalSteps = 2;

    const handlePrev = () => {
        if (step > 1) {
            setStep(prev => prev - 1);
        } else {
            onBack();
        }
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="7. Technology"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Tech Comfort */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How comfortable are you using digital tools to manage your business?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the option that best describes your team's familiarity with modern software.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {techComfortOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.comfortLevel === item.id}
                                    onClick={() => setData(prev => ({ ...prev, comfortLevel: item.id }))}
                                />
                            ))}
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 2: Use Platforms */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Do you currently use any digital platforms to manage sales, customers or marketing?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Indicate whether you operate active software systems for commerce, CRM, or outreach.
                            </p>
                        </div>

                        <div className="space-y-4 pb-6">
                            {digitalPlatformOptions.map((item) => {
                                const isSelected = data.usePlatforms === item.id;
                                const ItemIcon = item.icon;

                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => setData(prev => ({ ...prev, usePlatforms: item.id }))}
                                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                                            isSelected
                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                        }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-3.5">
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                                    isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                                }`}>
                                                    <ItemIcon className="w-5 h-5 stroke-[2]" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h4 className={`text-base font-bold ${isSelected ? "text-purple-950" : "text-ink"}`}>
                                                            {item.title}
                                                        </h4>
                                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                                            item.badgeColor === "purple"
                                                                ? "bg-purple-100 text-purple-700"
                                                                : "bg-neutral-100 text-neutral-700"
                                                        }`}>
                                                            {item.badge}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-neutral-500 mt-1 max-w-md leading-relaxed">
                                                        {item.subtitle}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                                isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                            }`}>
                                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                            </div>
                                        </div>

                                        {item.includes && (
                                            <div className="mt-4 pt-3 border-t border-neutral-100/80 flex flex-wrap items-center gap-2">
                                                <span className="text-[10px] font-bold text-neutral-400 tracking-wider">
                                                    INCLUDES:
                                                </span>
                                                {item.includes.map((tool, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-neutral-100 text-neutral-700 border border-neutral-200/60"
                                                    >
                                                        {tool}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={true}
                    />
                </div>
            )}
        </div>
    );
}
