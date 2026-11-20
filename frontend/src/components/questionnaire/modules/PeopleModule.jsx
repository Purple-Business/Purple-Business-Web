import React, { useState } from "react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { teamSizeOptions, helpAreaOptions } from "../questionnaireData";

export default function PeopleModule({ data, setData, onBack, onComplete }) {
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

    const toggleHelpArea = (id) => {
        setData(prev => {
            const exists = prev.helpAreas.includes(id);
            if (exists) {
                return { ...prev, helpAreas: prev.helpAreas.filter(a => a !== id) };
            } else {
                return { ...prev, helpAreas: [...prev.helpAreas, id] };
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="9. People"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Team Size */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How many people work in your business, including yourself?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select your current headcount to help us tailor operational benchmarks and workflow delegation.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {teamSizeOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.teamSize === item.id}
                                    onClick={() => setData(prev => ({ ...prev, teamSize: item.id }))}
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

            {/* Step 2: Help Areas (Multi) */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Where do you need the most help?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the primary operational or marketing areas where external expertise will drive the greatest impact.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {helpAreaOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.helpAreas.includes(item.id)}
                                    onClick={() => toggleHelpArea(item.id)}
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
