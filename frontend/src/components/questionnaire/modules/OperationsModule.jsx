import { Bot } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import ModuleStepShell from "../shared/ModuleStepShell";
import OptionListStep from "../shared/OptionListStep";
import { useStepNavigation } from "../shared/moduleHelpers";
import { automationSuggestions, operationsTimeOptions } from "../questionnaireData";

export default function OperationsModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(2, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="6. Operations" step={step} totalSteps={2} onBack={handlePrev} />

      {step === 1 && (
        <OptionListStep
          title="Which part of running your business takes up most of your time?"
          subtitle="Select the operational area that consumes the largest share of your daily hours."
          options={operationsTimeOptions}
          selectedValue={data.timeConsumer}
          onSelect={(id) => setData((prev) => ({ ...prev, timeConsumer: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 2 && (
        <ModuleStepShell
          title="What is one task you wish you could automate or make easier?"
          subtitle="Describe the repetitive chore or friction point you want solved with automated workflows."
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        >
          <div className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
              <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <span>Automation Opportunity</span>
            </div>
            <div className="p-3 rounded-xl bg-purple-50/20 border border-purple-100/80">
              <textarea
                rows={4}
                maxLength={200}
                value={data.automationTask}
                onChange={(e) => setData((prev) => ({ ...prev, automationTask: e.target.value }))}
                placeholder="e.g., Automatically sending WhatsApp order confirmations and syncing daily inventory with vendor restocking alerts..."
                className="w-full text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 outline-none resize-none leading-relaxed bg-transparent"
              />
            </div>
            <div className="flex items-center justify-between pt-1 text-[11px] text-neutral-400">
              <span>Keep it to 1–2 sentences. Our AI maps this to playbooks.</span>
              <span className="font-medium text-neutral-500">{data.automationTask.length}/200</span>
            </div>
          </div>

          <div className="pt-6 pb-2">
            <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2.5">
              Tap Quick Suggestions
            </p>
            <div className="flex flex-wrap gap-2">
              {automationSuggestions.map((sug, idx) => {
                const SugIcon = sug.icon;
                const isCurrent = data.automationTask === sug.text;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setData((prev) => ({ ...prev, automationTask: sug.text }))}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      isCurrent
                        ? "border-purple-600 bg-purple-100/70 text-purple-950 font-semibold shadow-xs"
                        : "border-neutral-200 hover:border-purple-300 bg-purple-50/40 text-neutral-700 hover:bg-purple-50"
                    }`}
                  >
                    <SugIcon className="w-3.5 h-3.5 text-purple-600" />
                    <span>{sug.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ModuleStepShell>
      )}
    </div>
  );
}
