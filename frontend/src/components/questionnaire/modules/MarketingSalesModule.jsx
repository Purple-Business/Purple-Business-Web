import React, { useState } from "react";
import { Check } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { adPerformanceOptions, paidAdsOptions, discoveryOptions } from "../questionnaireData";

export default function MarketingSalesModule({ data, setData, onBack, onComplete }) {
    const [step, setStep] = useState(1);
    const totalSteps = 3;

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

    const toggleDiscoveryChannel = (id) => {
        setData(prev => {
            const exists = prev.discoveryChannels.includes(id);
            if (exists) {
                return { ...prev, discoveryChannels: prev.discoveryChannels.filter(c => c !== id) };
            } else {
                return { ...prev, discoveryChannels: [...prev.discoveryChannels, id] };
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="4. Marketing & Sales"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Advertising Performance */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How did your advertising perform?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the outcome that best reflects your past campaign return on investment.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {adPerformanceOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.adPerformance === item.id}
                                    onClick={() => setData(prev => ({ ...prev, adPerformance: item.id }))}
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

            {/* Step 2: Tried Paid Ads */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Have you tried paid advertising before?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select whether you have run ads on social media, Google, print, or local channels.
                            </p>
                        </div>

                        <div className="space-y-4 pb-6">
                            {paidAdsOptions.map((item) => {
                                const isSelected = data.triedPaidAds === item.id;
                                const ItemIcon = item.icon;
                                const TagIcon = item.tagIcon;

                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => setData(prev => ({ ...prev, triedPaidAds: item.id }))}
                                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                                            isSelected
                                                ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                                : "border-neutral-200 hover:border-neutral-300 bg-white"
                                        }`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mt-0.5 ${
                                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                                            }`}>
                                                <ItemIcon className="w-5 h-5 stroke-[2]" />
                                            </div>
                                            <div className="space-y-1.5">
                                                <h4 className={`text-base font-bold ${isSelected ? "text-purple-950" : "text-ink"}`}>
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                                                    {item.subtitle}
                                                </p>
                                                <div className="flex items-center gap-1.5 pt-1">
                                                    <TagIcon className={`w-3.5 h-3.5 ${isSelected ? "text-purple-600" : "text-neutral-400"}`} />
                                                    <span className={`text-[11px] font-medium ${isSelected ? "text-purple-700" : "text-neutral-500"}`}>
                                                        {item.tag}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                            isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                        }`}>
                                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 3: Discovery Channels (Multi) */}
            {step === 3 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How do customers usually discover your business?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select all channels that drive customer traffic and awareness.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pb-6">
                            {discoveryOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="grid"
                                    isSelected={data.discoveryChannels.includes(item.id)}
                                    onClick={() => toggleDiscoveryChannel(item.id)}
                                />
                            ))}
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
