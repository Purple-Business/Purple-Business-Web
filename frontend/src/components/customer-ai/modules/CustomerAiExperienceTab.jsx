import { CUSTOMER_AI_TEST_IDS } from "../customerAiData";
import CustomerAiTimelineCard from "../shared/CustomerAiTimelineCard";
import CustomerAiHighlightCard from "../shared/CustomerAiHighlightCard";

export default function CustomerAiExperienceTab({ stages, onStepAction }) {
  return (
    <div
      role="tabpanel"
      aria-label="Customer Experience"
      data-testid={CUSTOMER_AI_TEST_IDS.experienceTab}
      className="space-y-8"
    >
      {stages.map((stage) => (
        <section
          key={stage.id}
          data-testid={`customer-ai-${stage.id}`}
          aria-label={`${stage.stageLabel}: ${stage.title}`}
        >
          <div className="mb-3">
            <p className="text-[12.5px] font-semibold text-[#6B7080]">
              {stage.stageLabel}
            </p>
            <h2 className="font-display text-[20px] font-bold leading-tight tracking-[-0.015em] text-[#0B0812] sm:text-[22px]">
              {stage.title}
            </h2>
          </div>

          <div className="mb-4 overflow-hidden rounded-[20px] border border-[#ECECF2] bg-white shadow-[0_4px_16px_rgba(37,35,49,0.05)]">
            <img
              src={stage.imageSrc}
              alt={stage.imageAlt}
              className="block h-auto w-full object-cover select-none"
            />
          </div>

          <div>
            {stage.steps.map((step, index) => (
              <CustomerAiTimelineCard
                key={step.id}
                step={step}
                isLastInStage={index === stage.steps.length - 1}
                onAction={(selectedStep) => onStepAction(stage, selectedStep)}
              />
            ))}
          </div>

          {Array.isArray(stage.highlights) && stage.highlights.length > 0 && (
            <div className="mt-2 space-y-3">
              {stage.highlights.map((highlight) => (
                <CustomerAiHighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
