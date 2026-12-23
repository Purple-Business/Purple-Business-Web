import StepHeader from "../shared/StepHeader";
import OptionListStep from "../shared/OptionListStep";
import { toggleSelection } from "../shared/moduleHelpers";
import { toolsOptions } from "../questionnaireData";

export default function ToolsSystemsModule({ data, setData, onBack, onComplete }) {
  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="8. Tools & Systems" step={1} totalSteps={1} onBack={onBack} />

      <OptionListStep
        title="Which apps or platforms do you currently use for your business?"
        subtitle="Select all apps, tools, and platforms that form your daily operational stack."
        options={toolsOptions}
        selectedValues={data.selectedTools}
        onSelect={(id) => toggleSelection(setData, "selectedTools", id)}
        onBack={onBack}
        onNext={onComplete}
        isLastStep
        nextText="Complete & Save"
      />
    </div>
  );
}
