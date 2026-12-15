import {
  ChartNoAxesColumnIncreasing,
  IndianRupee,
  Target,
  Users,
} from "lucide-react";

const PARTY_CARDS = [
  {
    id: "goal",
    title: "You choose the goal",
    description: "What do you want from your party?",
    Icon: Target,
    iconColor: "text-[#EE4444]",
    iconBg: "bg-[#FDF0F0]",
  },
  {
    id: "audience",
    title: "You invite the right people",
    description: "We show your ad to the right audience.",
    Icon: Users,
    iconColor: "text-[#5856D6]",
    iconBg: "bg-[#EEF0FF]",
  },
  {
    id: "budget",
    title: "You set the budget",
    description: "Decide how much you want to spend.",
    Icon: IndianRupee,
    iconColor: "text-white",
    iconBg: "bg-[#ECFDF3]",
    badgeBg: "bg-[#12B76A]",
  },
  {
    id: "results",
    title: "You measure the results",
    description: "See how many came & what happened.",
    Icon: ChartNoAxesColumnIncreasing,
    iconColor: "text-[#0284C7]",
    iconBg: "bg-[#EFF8FF]",
  },
];

const PAGINATION_COUNT = 5;
const ACTIVE_PAGINATION_INDEX = 3;

/**
 * Displays a single party analogy card with a tinted icon badge, bold title, and muted description.
 */
function PartyInfoCard({ item }) {
  const { id, title, description, Icon, iconColor, iconBg, badgeBg } = item;

  return (
    <li
      data-testid={`party-card-${id}`}
      className="flex w-full items-center gap-3.5 rounded-[14px] border border-[#F0F1F5] bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] min-[360px]:px-4 min-[360px]:py-3"
    >
      <div
        aria-hidden="true"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] min-[360px]:h-11 min-[360px]:w-11 min-[360px]:rounded-[12px] ${iconBg}`}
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
        <h2 className="font-display text-[14px] font-bold leading-snug tracking-[-0.01em] text-[#111827] min-[360px]:text-[14.5px]">
          {title}
        </h2>
        <p className="mt-0.5 text-[11.5px] font-semibold leading-snug text-[#8E95A2] min-[360px]:text-[12px]">
          {description}
        </p>
      </div>
    </li>
  );
}

/**
 * Onboarding screen explaining an ad campaign through a party-planning analogy.
 */
export default function CampaignPartyScreen({ onGetStarted }) {
  const handleGetStarted = () => {
    if (typeof onGetStarted === "function") {
      onGetStarted();
    }
  };

  return (
    <main className="flex min-h-[100dvh] w-full justify-center bg-white">
      <section
        aria-labelledby="campaign-party-heading"
        data-testid="campaign-party-screen"
        className="flex min-h-[100dvh] w-full max-w-[430px] flex-col bg-white px-4 pt-[max(1.5rem,calc(env(safe-area-inset-top)+1rem))] pb-[max(1.25rem,env(safe-area-inset-bottom))] min-[360px]:px-5"
      >
        <div className="text-center">
          <h1
            id="campaign-party-heading"
            className="font-display text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#141724] min-[360px]:text-[26px] sm:text-[28px]"
          >
            Think of it like
            <br />
            throwing a party 🎉
          </h1>
          <p className="mt-1.5 text-[13px] font-semibold text-[#8E95A2] min-[360px]:text-[13.5px]">
            A campaign is your big plan to reach people.
          </p>
        </div>

        <div className="mt-4 flex w-full justify-center">
          <img
            src={`${process.env.PUBLIC_URL}/assets/app/onboarding/party-celebration.png`}
            alt="Three smiling guests celebrating at a party beneath colorful bunting flags and floating balloons"
            width={1672}
            height={941}
            data-testid="party-celebration-illustration"
            className="h-auto w-full rounded-[16px] object-contain select-none"
          />
        </div>

        <ul
          aria-label="Campaign party analogy steps"
          className="mt-4 space-y-2.5"
        >
          {PARTY_CARDS.map((item) => (
            <PartyInfoCard key={item.id} item={item} />
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div
            role="img"
            aria-label={`Onboarding step ${ACTIVE_PAGINATION_INDEX + 1} of ${PAGINATION_COUNT}`}
            data-testid="campaign-party-pagination"
            className="mb-3.5 flex items-center justify-center gap-2"
          >
            {Array.from({ length: PAGINATION_COUNT }, (_, index) => {
              const isActive = index === ACTIVE_PAGINATION_INDEX;
              return (
                <span
                  key={index}
                  data-testid={`campaign-party-dot-${index + 1}`}
                  data-active={isActive ? "true" : "false"}
                  className={
                    isActive
                      ? "h-2 w-2 rounded-full bg-[#2563EB]"
                      : "h-2 w-2 rounded-full bg-[#D1D5DB]"
                  }
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleGetStarted}
            data-testid="campaign-party-get-started"
            className="flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-black px-5 py-3.5 font-display text-[15.5px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#1A1A1A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Get Started
          </button>
        </div>
      </section>
    </main>
  );
}
