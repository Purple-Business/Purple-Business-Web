import { cn } from "@/lib/utils";
import { CUSTOMER_AI_METRICS, CUSTOMER_AI_TEST_IDS } from "../customerAiData";

export default function CustomerAiMetricsStrip({ metrics = CUSTOMER_AI_METRICS }) {
  return (
    <section
      aria-label="Customer metrics summary"
      data-testid={CUSTOMER_AI_TEST_IDS.metricsStrip}
      className="rounded-[22px] bg-white p-3 shadow-[0_8px_28px_rgba(37,35,49,0.06)] sm:p-4"
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            data-testid={`customer-ai-metric-${metric.id}`}
            className={cn(
              "rounded-[14px] px-4 py-3 transition-colors",
              metric.bgClass || "bg-[#F7F7F8]"
            )}
          >
            <p className="text-[12px] font-medium leading-snug text-[#5C606B] sm:text-[12.5px]">
              {metric.label}
            </p>
            <p className="mt-1 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#0B0812] sm:text-[24px]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
