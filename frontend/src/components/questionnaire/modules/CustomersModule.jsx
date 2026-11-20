import React, { useState } from "react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { buyerTypes, ageGroupOptions, chooseReasons, retentionOptions } from "../questionnaireData";

export default function CustomersModule({ data, setData, onBack, onComplete }) {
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

    const toggleReason = (id) => {
        setData(prev => {
            const exists = prev.reasons.includes(id);
            if (exists) {
                return { ...prev, reasons: prev.reasons.filter(r => r !== id) };
            } else {
                return { ...prev, reasons: [...prev.reasons, id] };
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="2. Customers"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Buyer Types */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Who buys from you the most?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the group that represents the core of your orders.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {buyerTypes.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.buyerType === item.id}
                                    onClick={() => setData(prev => ({ ...prev, buyerType: item.id }))}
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

            {/* Step 2: Age Groups */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                What age group do most of your customers belong to?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Define the geographic reach of your customer base.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {ageGroupOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.ageGroup === item.id}
                                    onClick={() => setData(prev => ({ ...prev, ageGroup: item.id }))}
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

            {/* Step 3: Why choose you (Multi) */}
            {step === 3 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Why do customers choose you over competitors?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select all that apply to highlight your edge.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pb-6">
                            {chooseReasons.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="grid"
                                    isSelected={data.reasons.includes(item.id)}
                                    onClick={() => toggleReason(item.id)}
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

            {/* Step 4: Retention */}
            {step === 4 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Do most customers return to your business?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the retention pattern that best reflects your customer lifecycle.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {retentionOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.retentionPattern === item.id}
                                    onClick={() => setData(prev => ({ ...prev, retentionPattern: item.id }))}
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
