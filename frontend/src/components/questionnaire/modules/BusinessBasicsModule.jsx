import React, { useState } from "react";
import { Store } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { businessTypes, stageOptions, presenceOptions } from "../questionnaireData";

export default function BusinessBasicsModule({ data, setData, onBack, onComplete }) {
    const [step, setStep] = useState(1);
    const totalSteps = 4;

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
                title="1. Business Basics"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Business Type */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                What type of business do you own?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the category that best describes your operations
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pb-6">
                            {businessTypes.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="grid"
                                    isSelected={data.businessType === item.id}
                                    onClick={() => setData(prev => ({ ...prev, businessType: item.id }))}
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

            {/* Step 2: Stage */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How long have you been running it?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Choose the stage that matches your business journey
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {stageOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.stage === item.id}
                                    onClick={() => setData(prev => ({ ...prev, stage: item.id }))}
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

            {/* Step 3: Description */}
            {step === 3 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Tell us briefly about your business.
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                What products or services do you offer? Keep it brief and focused.
                            </p>
                        </div>

                        <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold text-neutral-700">
                                <img
                                    src={`${process.env.PUBLIC_URL}/assets/questionnaire/icons/business-basics.svg`}
                                    alt=""
                                    className="w-5 h-5 rounded-md object-contain"
                                />
                                <span>Business Offerings & Summary</span>
                            </div>
                            <textarea
                                rows={4}
                                maxLength={140}
                                value={data.description}
                                onChange={(e) => setData(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="e.g., We serve fresh handcrafted sushi, poke bowls, and Japanese artisanal teas for dine-in, takeout, and corporate catering."
                                className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
                            />
                            <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px] text-neutral-400">
                                <span>Keep it to 1–2 sentences. This helps tailor your business insights.</span>
                                <span className="font-medium text-neutral-500">{data.description.length}/140</span>
                            </div>
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 4: Presence */}
            {step === 4 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Where does your business operate?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Choose your primary sales presence and fulfillment channels
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {presenceOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.presence === item.id}
                                    onClick={() => setData(prev => ({ ...prev, presence: item.id }))}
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
