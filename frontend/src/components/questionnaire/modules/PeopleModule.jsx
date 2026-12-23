import StepHeader from "../shared/StepHeader";
import OptionListStep from "../shared/OptionListStep";
import { toggleSelection, useStepNavigation } from "../shared/moduleHelpers";
import { helpAreaOptions, teamSizeOptions } from "../questionnaireData";

export default function PeopleModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(2, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="9. People" step={step} totalSteps={2} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="How many people work in your business, including yourself?"
          subtitle="Select your current headcount to help us tailor operational benchmarks and workflow delegation."
          options={teamSizeOptions}
          selectedValue={data.teamSize}
          onSelect={(id) => setData((prev) => ({ ...prev, teamSize: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <OptionListStep
          title="Where do you need the most help?"
          subtitle="Select the primary operational or marketing areas where external expertise will drive the greatest impact."
          options={helpAreaOptions}
          selectedValues={data.helpAreas}
          onSelect={(id) => toggleSelection(setData, "helpAreas", id)}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
