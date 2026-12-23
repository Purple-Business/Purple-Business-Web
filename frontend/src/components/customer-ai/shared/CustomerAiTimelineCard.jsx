import { Pencil, Star } from "lucide-react";
import { CUSTOMER_AI_BRAND_LOGOS } from "../customerAiData";

function ChannelPlatformIcon({ type }) {
  if (type === "instagram") {
    return (
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </span>
    );
  }

  if (type === "facebook") {
    return (
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#1877F2] text-white"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      </span>
    );
  }

  if (type === "meta") {
    return (
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF4FF]"
      >
        <img
          src={CUSTOMER_AI_BRAND_LOGOS.metaEmblemSrc}
          alt=""
          className="h-4 w-4 object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#F4F5F7]"
    >
      <img
        src={CUSTOMER_AI_BRAND_LOGOS.googleIconSrc}
        alt=""
        className="h-4 w-4 object-contain"
      />
    </span>
  );
}

export default function CustomerAiTimelineCard({
  step,
  isLastInStage = false,
  onAction,
}) {
  const scorePct = step.score
    ? Math.max(0, Math.min(100, (step.score.value / step.score.max) * 100))
    : 0;
  const isImprove = step.actionType === "improve";

  return (
    <div
      data-testid={`customer-ai-step-${step.id}`}
      className="relative flex gap-3.5"
    >
      <div className="flex w-7 shrink-0 flex-col items-center">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8FF] text-[11px] font-bold text-[#5D38FF]">
          {step.number}
        </span>
        {!isLastInStage && (
          <div aria-hidden="true" className="mt-1.5 w-[2px] flex-1 bg-[#E5E2F4]" />
        )}
      </div>

      <article className="mb-4 flex-1 rounded-[18px] border border-[#ECECF2] bg-white p-4 shadow-[0_2px_10px_rgba(25,25,40,0.03)]">
        <p className="text-[11.5px] font-medium text-[#7C808E]">
          {step.timeLabel}
        </p>
        <h4 className="mt-0.5 text-[15px] font-bold leading-snug text-[#0B0812]">
          {step.title}
        </h4>
        <p className="mt-1 text-[13px] leading-relaxed text-[#5C606B]">
          {step.description}
        </p>

        {Array.isArray(step.channels) && step.channels.length > 0 && (
          <div className="mt-3 space-y-2">
            {step.channels.map((channel) => (
              <div
                key={channel.id}
                data-testid={`customer-ai-channel-${channel.type}`}
                className="flex items-center gap-2.5 rounded-[12px] border border-[#EFEFF3] bg-[#FAFAFC] px-3 py-2.5"
              >
                <ChannelPlatformIcon type={channel.type} />
                <span className="truncate text-[13px] font-semibold text-[#181922]">
                  {channel.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {step.googleRating && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-[12px] border border-[#EFEFF3] bg-[#FAFAFC] px-3 py-2.5">
            <img
              src={CUSTOMER_AI_BRAND_LOGOS.googleIconSrc}
              alt="Google"
              className="h-5 w-5 shrink-0 object-contain"
            />
            <div className="flex items-center gap-1.5 text-[13px]">
              <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
              <span className="font-bold text-[#0B0812]">
                {step.googleRating.rating}
              </span>
              <span className="text-[#6B7080]">
                ({step.googleRating.reviewCount})
              </span>
            </div>
          </div>
        )}

        {step.note && (
          <p
            data-testid={`customer-ai-step-note-${step.id}`}
            className="mt-3 rounded-[10px] bg-[#F5F2FF] px-3 py-2 text-[12px] font-medium text-[#4626C9]"
          >
            Saved note: {step.note}
          </p>
        )}

        {isImprove ? (
          <div className="mt-3.5 flex items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-2.5">
              <div className="h-2.5 flex-1 max-w-[96px] overflow-hidden rounded-full bg-[#ECEEF2]">
                <div
                  className="h-full rounded-full bg-[#EF4444]"
                  style={{ width: `${scorePct}%` }}
                />
              </div>
              {step.score && (
                <span className="text-[12.5px] font-bold text-[#0B0812]">
                  {step.score.value}/{step.score.max}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onAction(step)}
              data-testid={`customer-ai-step-action-${step.id}`}
              className="h-[34px] cursor-pointer rounded-[10px] bg-[#1F1F24] px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF]"
            >
              {step.actionLabel || "Improve"}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAction(step)}
            data-testid={`customer-ai-step-action-${step.id}`}
            className="mt-3.5 flex h-[38px] w-full cursor-pointer items-center gap-2 rounded-[10px] border border-[#E5E7EE] bg-white px-3.5 text-[13px] font-semibold text-[#11131A] transition-colors hover:bg-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF]"
          >
            <Pencil className="h-3.5 w-3.5 stroke-[2.2]" />
            <span>{step.actionLabel || "Modify"}</span>
          </button>
        )}
      </article>
    </div>
  );
}
