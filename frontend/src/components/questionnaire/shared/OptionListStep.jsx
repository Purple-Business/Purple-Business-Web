import ModuleStepShell from "./ModuleStepShell";
import OptionCard from "./OptionCard";

export default function OptionListStep({
  title,
  subtitle,
  options,
  layout = "list",
  selectedValue,
  selectedValues,
  onSelect,
  onBack,
  onNext,
  isLastStep = false,
  nextText,
}) {
  const isMulti = Array.isArray(selectedValues);

  return (
    <ModuleStepShell
      title={title}
      subtitle={subtitle}
      onBack={onBack}
      onNext={onNext}
      isLastStep={isLastStep}
      nextText={nextText}
    >
      <div className={layout === "grid" ? "grid grid-cols-2 gap-3 pb-6" : "space-y-3 pb-6"}>
        {options.map((item) => (
          <OptionCard
            key={item.id}
            item={item}
            layout={layout}
            isSelected={isMulti ? selectedValues.includes(item.id) : selectedValue === item.id}
            onClick={() => onSelect(item.id)}
          />
        ))}
      </div>
    </ModuleStepShell>
  );
}
