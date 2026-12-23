import StepHeader from "../shared/StepHeader";
import OptionListStep from "../shared/OptionListStep";
import { useStepNavigation } from "../shared/moduleHelpers";
import { marketingBudgetOptions, monthlyProfitOptions } from "../questionnaireData";

export default function FinanceModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(2, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="10. Finance" step={step} totalSteps={2} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="Approximately how much profit does your business generate monthly?"
          subtitle="Select your average monthly net earnings to help us calibrate realistic ROI expectations and growth trajectories."
          options={monthlyProfitOptions}
          selectedValue={data.monthlyProfit}
          onSelect={(id) => setData((prev) => ({ ...prev, monthlyProfit: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <OptionListStep
          title="How much would you be comfortable spending on marketing each month?"
          subtitle="Set your targeted monthly allocation for paid campaigns, creative production, and outreach initiatives."
          options={marketingBudgetOptions}
          selectedValue={data.marketingBudget}
          onSelect={(id) => setData((prev) => ({ ...prev, marketingBudget: id }))}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
