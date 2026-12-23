const PAGINATION_COUNT = 5;
const ACTIVE_PAGINATION_INDEX = 3;

/**
 * Onboarding screen explaining how ads reach people through a four-stage funnel.
 */
export default function HowAdsReachPeopleScreen({ onGetStarted }) {
  const handleGetStarted = () => {
    if (typeof onGetStarted === "function") {
      onGetStarted();
    }
  };

  return (
    <main className="flex min-h-[100dvh] w-full justify-center bg-white">
      <section
        aria-labelledby="how-ads-reach-people-heading"
        data-testid="how-ads-reach-people-screen"
        className="flex min-h-[100dvh] w-full max-w-[430px] flex-col bg-white px-5 pt-[max(2rem,calc(env(safe-area-inset-top)+1.5rem))] pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex flex-1 flex-col items-center">
          <h1
            id="how-ads-reach-people-heading"
            className="text-center font-display text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#141724] min-[360px]:text-[30px] sm:text-[32px]"
          >
            How Ads
            <br />
            Reach People
          </h1>

          <div className="mt-7 flex w-full justify-center sm:mt-8">
            <img
              src={`${process.env.PUBLIC_URL}/assets/app/onboarding/campaign-funnel.png`}
              alt="A simple funnel showing five people moving through four stages: People see your ad (Impression), They click it (Click), They visit your site (Visit), and They take action (Conversion)"
              width={1197}
              height={1314}
              data-testid="campaign-funnel-illustration"
              className="h-auto w-full max-w-[270px] object-contain select-none min-[360px]:max-w-[295px]"
            />
          </div>
        </div>

        <div className="mt-auto pt-12 sm:pt-16">
          <div
            role="img"
            aria-label={`Onboarding step ${ACTIVE_PAGINATION_INDEX + 1} of ${PAGINATION_COUNT}`}
            data-testid="how-ads-pagination"
            className="mb-4 flex items-center justify-center gap-2"
          >
            {Array.from({ length: PAGINATION_COUNT }, (_, index) => {
              const isActive = index === ACTIVE_PAGINATION_INDEX;
              return (
                <span
                  key={index}
                  data-testid={`how-ads-dot-${index + 1}`}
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
            data-testid="how-ads-get-started"
            className="flex min-h-[54px] w-full items-center justify-center rounded-[14px] bg-black px-5 py-3.5 font-display text-[16px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#1A1A1A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Get Started
          </button>
        </div>
      </section>
    </main>
  );
}
