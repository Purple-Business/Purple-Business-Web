import React, { useState } from "react";
import { Bot } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { operationsTimeOptions, automationSuggestions } from "../questionnaireData";

export default function OperationsModule({ data, setData, onBack, onComplete }) {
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
                title="6. Operations"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Time Consumer */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Which part of running your business takes up most of your time?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the operational area that consumes the largest share of your daily hours.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {operationsTimeOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.timeConsumer === item.id}
                                    onClick={() => setData(prev => ({ ...prev, timeConsumer: item.id }))}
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

            {/* Step 2: Automation Task */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                What is one task you wish you could automate or make easier?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Describe the repetitive chore or friction point you want solved with automated workflows.
                            </p>
                        </div>

                        {/* Automation Input Card */}
                        <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
                            <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
                                <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                                    <Bot className="w-3.5 h-3.5" />
                                </div>
                                <span>Automation Opportunity</span>
                            </div>
                            <div className="p-3 rounded-xl bg-purple-50/20 border border-purple-100/80">
                                <textarea
                                    rows={4}
                                    maxLength={200}
                                    value={data.automationTask}
                                    onChange={(e) => setData(prev => ({ ...prev, automationTask: e.target.value }))}
                                    placeholder="e.g., Automatically sending WhatsApp order confirmations and syncing daily inventory with vendor restocking alerts..."
                                    className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
                                />
                            </div>
                            <div className="flex items-center justify-between pt-1 text-[11px] text-neutral-400">
                                <span>Keep it to 1–2 sentences. Our AI maps this to playbooks.</span>
                                <span className="font-medium text-neutral-500">{data.automationTask.length}/200</span>
                            </div>
                        </div>

                        {/* Quick Suggestions Chips */}
                        <div className="pt-6 pb-2">
                            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2.5">
                                Tap Quick Suggestions
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {automationSuggestions.map((sug, idx) => {
                                    const SugIcon = sug.icon;
                                    const isCurrent = data.automationTask === sug.text;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setData(prev => ({ ...prev, automationTask: sug.text }))}
                                            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                                                isCurrent
                                                    ? "border-purple-600 bg-purple-100/70 text-purple-950 font-semibold shadow-xs"
                                                    : "border-neutral-200 hover:border-purple-300 bg-purple-50/40 text-neutral-700 hover:bg-purple-50"
                                            }`}
                                        >
                                            <SugIcon className="w-3.5 h-3.5 text-purple-600" />
                                            <span>{sug.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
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
