import { useEffect, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { SearchAnalyticsModals } from "./SearchAnalyticsModals";
import { DEFAULT_GA4, DEFAULT_SEARCH_CONSOLE } from "./data";

export default function SearchAnalyticsSection({ searchConsoleData, ga4Data }) {
  const gsc = {
    ...DEFAULT_SEARCH_CONSOLE,
    ...(searchConsoleData || {}),
    bars: searchConsoleData?.bars || DEFAULT_SEARCH_CONSOLE.bars,
    queries: searchConsoleData?.queries || DEFAULT_SEARCH_CONSOLE.queries,
  };
  const ga4 = {
    ...DEFAULT_GA4,
    ...(ga4Data || {}),
  };

  const [activeModal, setActiveModal] = useState(null);
  const [copiedStream, setCopiedStream] = useState(false);

  useEffect(() => {
    if (!copiedStream) return undefined;
    const timer = window.setTimeout(() => setCopiedStream(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedStream]);

  const handleCopyStreamId = async () => {
    if (await copyText(ga4.streamId)) {
      setCopiedStream(true);
    }
  };

  return (
    <>
      <section
        aria-label="Google Search Console and Google Analytics 4"
        data-testid="search-analytics-section"
        className="w-full tracking-normal text-[#131B2E]"
      >
        <div
          data-testid="gsc-card"
          className="w-full rounded-[12px] border border-[#E1E1E1] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-5 md:rounded-[16px] md:p-6 lg:p-7"
        >
          <div className="flex items-start justify-between gap-3 sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/assets/app/business/analytics/icon-gsc.svg"
                alt="Google Search Console"
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 select-none sm:h-9 sm:w-9"
              />
              <div className="min-w-0">
                <h2 className="text-[16px] font-bold leading-tight text-[#131B2E] sm:text-[18px] lg:text-[19px]">
                  Google Search Console
                </h2>
                <p className="mt-0.5 text-[12.5px] font-medium text-[#484556] sm:text-[13.5px]">
                  {gsc.siteLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveModal("gsc")}
              data-testid="gsc-status-btn"
              className="shrink-0 cursor-pointer rounded-full border border-[#E2E7FF] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#5323E6] transition-colors hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] sm:px-3 sm:text-[12px]"
            >
              {gsc.connected ? "Live Sync" : "Sample Data"}
            </button>
          </div>

          <div
            data-testid="gsc-impressions-box"
            className="mt-4 flex items-center justify-between gap-4 rounded-[12px] border border-[#DEDEDE] bg-white px-4 py-3.5 sm:px-5 sm:py-4"
          >
            <div>
              <p className="text-[12.5px] font-medium text-[#484556] sm:text-[13.5px]">
                Organic Impressions ({gsc.periodLabel})
              </p>
              <p
                data-testid="gsc-impressions-value"
                className="mt-1 text-[24px] font-bold leading-none tabular-nums text-[#131B2E] sm:text-[26px] lg:text-[28px]"
              >
                {Number(gsc.impressions).toLocaleString("en-US")}
              </p>
            </div>

            <div
              data-testid="gsc-mini-chart"
              role="img"
              aria-label="Organic impressions trend across six intervals"
              className="flex h-10 shrink-0 items-end gap-1 sm:h-11 sm:gap-1.5"
            >
              {gsc.bars.map((bar, idx) => (
                <span
                  key={idx}
                  data-testid="gsc-mini-bar"
                  className="w-3 rounded-t-[4px] bg-[#5323E6] sm:w-3.5"
                  style={{ height: `${bar.height}px`, opacity: bar.opacity }}
                />
              ))}
            </div>
          </div>

          <div className="mt-4 md:mt-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#484556] sm:text-[11.5px]">
              TOP SEARCH QUERIES DRIVING FOOTFALLS
            </h3>

            <div className="mt-2.5 space-y-2 md:space-y-2.5">
              {gsc.queries.map((q) => {
                const isThree = q.rankIndex === 3;
                const isRankOne = q.rankTone === "green";

                return (
                  <div
                    key={q.rankIndex}
                    data-testid={`gsc-query-${q.rankIndex}`}
                    className="flex items-center justify-between gap-3 rounded-[8px] bg-[#FAF8FF] px-3 py-2.5 sm:px-4 sm:py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold sm:h-6 sm:w-6 sm:text-[11.5px] ${
                          isThree
                            ? "bg-[#E2E7FF] text-[#131B2E]"
                            : "bg-[#E6DEFF] text-[#1B0063]"
                        }`}
                      >
                        {q.rankIndex}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="break-words text-[13.5px] font-bold leading-[1.3] text-[#131B2E] sm:text-[14.5px] lg:text-[15.5px]">
                          {q.query}
                        </p>
                        <p
                          className={`mt-0.5 text-[11.5px] font-semibold leading-tight sm:text-[12.5px] ${
                            isRankOne ? "text-[#006C49]" : "text-[#5323E6]"
                          }`}
                        >
                          {q.rankText}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 whitespace-nowrap text-right text-[13.5px] font-bold tabular-nums text-[#131B2E] sm:text-[14.5px] lg:text-[15px]">
                      {Number(q.clicks).toLocaleString("en-US")} clicks
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          data-testid="ga4-card"
          className="mt-3.5 flex items-center justify-between gap-3 rounded-[12px] border border-[#E1E1E1] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-5 md:mt-4 md:rounded-[16px] lg:mt-5 lg:p-6"
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/assets/app/business/analytics/icon-ga4.svg"
              alt="Google Analytics 4"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 select-none sm:h-10 sm:w-10"
            />
            <div className="min-w-0">
              <h2 className="text-[16px] font-bold leading-tight text-[#131B2E] sm:text-[18px] lg:text-[19px]">
                Google Analytics 4
              </h2>
              <p
                data-testid="ga4-stream-id"
                className="mt-0.5 text-[12.5px] font-medium text-[#484556] sm:text-[13.5px]"
              >
                Stream: {ga4.streamId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveModal("ga4")}
            data-testid="ga4-status-badge"
            className="inline-flex h-[26px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E6DEFF] px-3 text-[11.5px] font-bold text-[#1B0063] transition-colors hover:bg-[#D7CBFF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1 sm:h-[28px] sm:px-3.5 sm:text-[12px]"
          >
            {ga4.connected ? "Connected" : "Not connected"}
          </button>
        </div>
      </section>

      <SearchAnalyticsModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        gsc={gsc}
        ga4={ga4}
        copiedStream={copiedStream}
        onCopyStreamId={handleCopyStreamId}
      />
    </>
  );
}
