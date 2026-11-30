import StepFooter from "./StepFooter";

export default function ModuleStepShell({
  title,
  subtitle,
  onBack,
  onNext,
  isLastStep = false,
  nextText,
  children,
}) {
  return (
    <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
      <div>
        <div className="text-center mb-6">
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
            {subtitle}
          </p>
        </div>
        {children}
      </div>

      <StepFooter
        onBack={onBack}
        onNext={onNext}
        isLastStep={isLastStep}
        nextText={nextText}
      />
    </div>
  );
}
