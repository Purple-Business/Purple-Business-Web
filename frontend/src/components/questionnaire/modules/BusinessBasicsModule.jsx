import StepHeader from "../shared/StepHeader";
import ModuleStepShell from "../shared/ModuleStepShell";
import OptionListStep from "../shared/OptionListStep";
import { useStepNavigation } from "../shared/moduleHelpers";
import { businessTypes, presenceOptions, stageOptions } from "../questionnaireData";

export default function BusinessBasicsModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(4, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="1. Business Basics" step={step} totalSteps={4} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="What type of business do you own?"
          subtitle="Select the category that best describes your operations"
          options={businessTypes}
          layout="grid"
          selectedValue={data.businessType}
          onSelect={(id) => setData((prev) => ({ ...prev, businessType: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <OptionListStep
          title="How long have you been running it?"
          subtitle="Choose the stage that matches your business journey"
          options={stageOptions}
          selectedValue={data.stage}
          onSelect={(id) => setData((prev) => ({ ...prev, stage: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 3 && (
        <ModuleStepShell
          title="Tell us briefly about your business."
          subtitle="What products or services do you offer? Keep it brief and focused."
          onBack={handlePrev}
          onNext={handleNext}
        >
          <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-700">
              <img
                src={`${process.env.PUBLIC_URL}/assets/app/questionnaire/icons/business-basics.svg`}
                alt=""
                className="w-5 h-5 rounded-md object-contain"
              />
              <span>Business Offerings &amp; Summary</span>
            </div>
            <textarea
              rows={4}
              maxLength={140}
              value={data.description}
              onChange={(e) => setData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="e.g., We serve fresh handcrafted sushi, poke bowls, and Japanese artisanal teas for dine-in, takeout, and corporate catering."
              className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
            />
            <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px] text-neutral-400">
              <span>Keep it to 1–2 sentences. This helps tailor your business insights.</span>
              <span className="font-medium text-neutral-500">{data.description.length}/140</span>
            </div>
          </div>
        </ModuleStepShell>
      )}

      {step === 4 && (
        <OptionListStep
          title="Where does your business operate?"
          subtitle="Choose your primary sales presence and fulfillment channels"
          options={presenceOptions}
          selectedValue={data.presence}
          onSelect={(id) => setData((prev) => ({ ...prev, presence: id }))}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
