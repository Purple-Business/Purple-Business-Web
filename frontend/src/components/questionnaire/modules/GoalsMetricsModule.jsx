import StepHeader from "../shared/StepHeader";
import OptionListStep from "../shared/OptionListStep";
import { useStepNavigation } from "../shared/moduleHelpers";
import { businessChallengeOptions, businessGoalOptions } from "../questionnaireData";

export default function GoalsMetricsModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(2, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="5. Goals & Metrics" step={step} totalSteps={2} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="What is your biggest business goal right now?"
          subtitle="Select your main strategic priority to align your growth roadmap."
          options={businessGoalOptions}
          selectedValue={data.mainGoal}
          onSelect={(id) => setData((prev) => ({ ...prev, mainGoal: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <OptionListStep
          title="What is the biggest challenge holding your business back?"
          subtitle="Identify the critical friction point slowing your current momentum."
          options={businessChallengeOptions}
          selectedValue={data.mainChallenge}
          onSelect={(id) => setData((prev) => ({ ...prev, mainChallenge: id }))}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
