import {
  ArrowLeft,
  ChartNoAxesColumnIncreasing,
  Image as ImageIcon,
  IndianRupee,
  MoreVertical,
  Target,
  Users,
} from "lucide-react";

const CAMPAIGN_PARTS = [
  {
    step: 1,
    title: "Goal",
    description: "What do you want to achieve?",
    Icon: Target,
    iconColor: "text-[#EE4444]",
    iconBg: "bg-[#FDF0F0]",
  },
  {
    step: 2,
    title: "Audience",
    description: "Who do you want to see your ad?",
    Icon: Users,
    iconColor: "text-[#5856D6]",
    iconBg: "bg-[#EEF0FF]",
  },
  {
    step: 3,
    title: "Ad",
    description: "What do you want to show?",
    Icon: ImageIcon,
    iconColor: "text-[#8B3DFF]",
    iconBg: "bg-[#F4EEFF]",
  },
  {
    step: 4,
    title: "Budget",
    description: "How much do you want to spend?",
    Icon: IndianRupee,
    iconColor: "text-white",
    iconBg: "bg-[#ECFDF3]",
    badgeBg: "bg-[#12B76A]",
  },
  {
    step: 5,
    title: "Results",
    description: "Check how your ad is performing.",
    Icon: ChartNoAxesColumnIncreasing,
    iconColor: "text-[#0284C7]",
    iconBg: "bg-[#EFF8FF]",
  },
];

const PAGINATION_COUNT = 4;
const ACTIVE_PAGINATION_INDEX = 1;

/**
 * Displays a single campaign part card with a tinted icon container, bold title, and muted description.
 */
function CampaignPartCard({ item }) {
  const { Icon, title, description, iconColor, iconBg, badgeBg } = item;

  return (
    <div
      data-testid={`campaign-part-card-${item.step}`}
      className="flex w-full items-center gap-3.5 rounded-[16px] border border-[#F0F1F5] bg-white px-3.5 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] min-[360px]:px-4 min-[360px]:py-3.5"
    >
      <div
        aria-hidden="true"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] ${iconBg}`}
      >
        {badgeBg ? (
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full ${badgeBg}`}
          >
            <Icon className={`h-3.5 w-3.5 ${iconColor}`} strokeWidth={2.6} />
          </span>
        ) : (
          <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={2.2} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="font-display text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-[#111827] min-[360px]:text-[15px]">
          {title}
        </h2>
        <p className="mt-0.5 text-[12px] font-semibold leading-snug text-[#8E95A2] min-[360px]:text-[12.5px]">
          {description}
        </p>
      </div>
    </div>
  );
}

/**
 * Renders one timeline row so each purple numbered indicator stays vertically centered with its card.
 */
function TimelineStepRow({ item, isFirst, isLast }) {
  return (
    <li className="flex items-stretch gap-3 min-[360px]:gap-3.5">
      <div
        aria-hidden="true"
        className="relative flex w-7 shrink-0 items-center justify-center"
      >
        {!isFirst && (
          <span className="absolute top-0 bottom-1/2 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#E3E6ED]" />
        )}
        {!isLast && (
          <span className="absolute top-1/2 bottom-[-14px] left-1/2 w-[1.5px] -translate-x-1/2 bg-[#E3E6ED]" />
        )}
        {isLast && (
          <span className="absolute top-1/2 left-1/2 h-[68px] w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#E3E6ED] via-[#E3E6ED] to-transparent" />
        )}

        <span
          data-testid={`campaign-step-indicator-${item.step}`}
          className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#6846E8] font-display text-[12px] font-bold text-white shadow-[0_2px_6px_rgba(104,70,232,0.28)]"
        >
          {item.step}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <CampaignPartCard item={item} />
      </div>
    </li>
  );
}

/**
 * Onboarding screen introducing the five core parts of an advertising campaign.
 */
export default function CampaignPartsScreen({ onBack, onContinue }) {
  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    }
  };

  const handleContinue = () => {
    if (typeof onContinue === "function") {
      onContinue();
    }
  };

  return (
    <main className="flex min-h-[100dvh] w-full items-stretch justify-center bg-[#F8F9FB] sm:items-center sm:bg-[#F1F2F6] sm:px-4 sm:py-6">
      <section
        aria-labelledby="campaign-parts-heading"
        data-testid="campaign-parts-screen"
        className="flex min-h-[100dvh] w-full flex-col bg-[#F8F9FB] sm:min-h-[780px] sm:max-w-[430px] sm:rounded-[28px] sm:shadow-[0_24px_80px_rgba(27,20,45,0.10)]"
      >
        <header className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
          <button
            type="button"
            onClick={handleBack}
            data-testid="campaign-parts-back"
            aria-label="Go back"
            className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-[#111827] transition-colors hover:bg-black/5 active:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>

          <p className="font-display text-[15px] font-bold tracking-[-0.015em] text-[#111827] min-[360px]:text-[16px]">
            2. Parts of a Campaign
          </p>

          <span
            aria-hidden="true"
            data-testid="campaign-parts-menu-icon"
            className="flex h-11 w-9 items-center justify-end text-[#111827]"
          >
            <MoreVertical className="h-5 w-5" strokeWidth={2.1} />
          </span>
        </header>

        <div className="flex flex-1 flex-col px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] min-[360px]:px-5 sm:pb-6">
          <div className="text-center">
            <h1
              id="campaign-parts-heading"
              className="font-display text-[23px] font-bold leading-[1.18] tracking-[-0.025em] text-[#0F172A] min-[360px]:text-[26px]"
            >
              Every campaign has
              <br />5 simple parts
            </h1>
            <p className="mt-2 text-[13px] font-semibold text-[#8E95A2] min-[360px]:text-[13.5px]">
              Let&apos;s build it step by step.
            </p>
          </div>

          <ol
            aria-label="Five parts of a campaign"
            className="mt-6 space-y-3.5"
          >
            {CAMPAIGN_PARTS.map((item, index) => (
              <TimelineStepRow
                key={item.step}
                item={item}
                isFirst={index === 0}
                isLast={index === CAMPAIGN_PARTS.length - 1}
              />
            ))}
          </ol>

          <div className="mt-auto pt-10 sm:pt-12">
            <div
              role="img"
              aria-label={`Onboarding step ${ACTIVE_PAGINATION_INDEX + 1} of ${PAGINATION_COUNT}`}
              data-testid="campaign-parts-pagination"
              className="mb-4 flex items-center justify-center gap-1.5"
            >
              {Array.from({ length: PAGINATION_COUNT }, (_, index) => {
                const isActive = index === ACTIVE_PAGINATION_INDEX;
                return (
                  <span
                    key={index}
                    data-testid={`campaign-parts-dot-${index + 1}`}
                    data-active={isActive ? "true" : "false"}
                    className={
                      isActive
                        ? "h-1.5 w-5 rounded-full bg-[#6846E8]"
                        : "h-1.5 w-1.5 rounded-full bg-[#CFD4DE]"
                    }
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleContinue}
              data-testid="campaign-parts-continue"
              className="flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-[#111318] px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-white transition-colors hover:bg-[#1E222B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] focus-visible:ring-offset-2"
            >
              Continue
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
