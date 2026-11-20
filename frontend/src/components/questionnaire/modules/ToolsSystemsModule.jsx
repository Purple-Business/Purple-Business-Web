import React from "react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { toolsOptions } from "../questionnaireData";

export default function ToolsSystemsModule({ data, setData, onBack, onComplete }) {
    const toggleTool = (id) => {
        setData(prev => {
            const exists = prev.selectedTools.includes(id);
            if (exists) {
                return { ...prev, selectedTools: prev.selectedTools.filter(t => t !== id) };
            } else {
                return { ...prev, selectedTools: [...prev.selectedTools, id] };
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="8. Tools & Systems"
                step={1}
                totalSteps={1}
                onBack={onBack}
            />

            <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                <div>
                    <div className="text-center mb-6">
                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                            Which apps or platforms do you currently use for your business?
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                            Select all apps, tools, and platforms that form your daily operational stack.
                        </p>
                    </div>

                    <div className="space-y-3 pb-6">
                        {toolsOptions.map((item) => (
                            <OptionCard
                                key={item.id}
                                item={item}
                                layout="list"
                                isSelected={data.selectedTools.includes(item.id)}
                                onClick={() => toggleTool(item.id)}
                            />
                        ))}
                    </div>
                </div>

                <StepFooter
                    onBack={onBack}
                    onNext={onComplete}
                    isLastStep={true}
                    nextText="Complete & Save"
                />
            </div>
        </div>
    );
}
