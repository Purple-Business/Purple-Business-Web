import { Check } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import ModuleStepShell from "../shared/ModuleStepShell";
import OptionListStep from "../shared/OptionListStep";
import { toggleSelection, useStepNavigation } from "../shared/moduleHelpers";
import { adPerformanceOptions, discoveryOptions, paidAdsOptions } from "../questionnaireData";

export default function MarketingSalesModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(3, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="4. Marketing & Sales" step={step} totalSteps={3} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="How did your advertising perform?"
          subtitle="Select the outcome that best reflects your past campaign return on investment."
          options={adPerformanceOptions}
          selectedValue={data.adPerformance}
          onSelect={(id) => setData((prev) => ({ ...prev, adPerformance: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <ModuleStepShell
          title="Have you tried paid advertising before?"
          subtitle="Select whether you have run ads on social media, Google, print, or local channels."
          onBack={handlePrev}
          onNext={handleNext}
        >
          <div className="space-y-4 pb-6">
            {paidAdsOptions.map((item) => {
              const isSelected = data.triedPaidAds === item.id;
              const ItemIcon = item.icon;
              const TagIcon = item.tagIcon;

              return (
                <div
                  key={item.id}
                  onClick={() => setData((prev) => ({ ...prev, triedPaidAds: item.id }))}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                      : "border-neutral-200 hover:border-neutral-300 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mt-0.5 ${
                        isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                      }`}
                    >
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

                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              );
            })}
          </div>
        </ModuleStepShell>
      )}

      {step === 3 && (
        <OptionListStep
          title="How do customers usually discover your business?"
          subtitle="Select all channels that drive customer traffic and awareness."
          options={discoveryOptions}
          layout="grid"
          selectedValues={data.discoveryChannels}
          onSelect={(id) => toggleSelection(setData, "discoveryChannels", id)}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
