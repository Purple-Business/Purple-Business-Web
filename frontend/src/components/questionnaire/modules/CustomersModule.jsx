import StepHeader from "../shared/StepHeader";
import OptionListStep from "../shared/OptionListStep";
import { toggleSelection, useStepNavigation } from "../shared/moduleHelpers";
import { ageGroupOptions, buyerTypes, chooseReasons, retentionOptions } from "../questionnaireData";

export default function CustomersModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(4, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="2. Customers" step={step} totalSteps={4} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="Who buys from you the most?"
          subtitle="Select the group that represents the core of your orders."
          options={buyerTypes}
          selectedValue={data.buyerType}
          onSelect={(id) => setData((prev) => ({ ...prev, buyerType: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <OptionListStep
          title="What age group do most of your customers belong to?"
          subtitle="Define the geographic reach of your customer base."
          options={ageGroupOptions}
          selectedValue={data.ageGroup}
          onSelect={(id) => setData((prev) => ({ ...prev, ageGroup: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 3 && (
        <OptionListStep
          title="Why do customers choose you over competitors?"
          subtitle="Select all that apply to highlight your edge."
          options={chooseReasons}
          layout="grid"
          selectedValues={data.reasons}
          onSelect={(id) => toggleSelection(setData, "reasons", id)}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 4 && (
        <OptionListStep
          title="Do most customers return to your business?"
          subtitle="Select the retention pattern that best reflects your customer lifecycle."
          options={retentionOptions}
          selectedValue={data.retentionPattern}
          onSelect={(id) => setData((prev) => ({ ...prev, retentionPattern: id }))}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
