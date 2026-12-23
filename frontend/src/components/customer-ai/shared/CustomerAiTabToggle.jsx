import { cn } from "@/lib/utils";
import { CUSTOMER_AI_TABS, CUSTOMER_AI_TEST_IDS } from "../customerAiData";

const TAB_TEST_ID_MAP = {
  experience: CUSTOMER_AI_TEST_IDS.tabExperience,
  about: CUSTOMER_AI_TEST_IDS.tabAbout,
};

export default function CustomerAiTabToggle({ activeTab, onChangeTab }) {
  return (
    <div
      role="tablist"
      aria-label="Customer AI views"
      data-testid={CUSTOMER_AI_TEST_IDS.tabToggle}
      className="grid w-full grid-cols-2 rounded-full bg-[#ECEEF2] p-1"
    >
      {CUSTOMER_AI_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-testid={TAB_TEST_ID_MAP[tab.id] || `customer-ai-tab-${tab.id}`}
            data-active={isActive ? "true" : "false"}
            onClick={() => onChangeTab(tab.id)}
            className={cn(
              "h-[40px] cursor-pointer rounded-full px-3 text-[13px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF] sm:text-[13.5px]",
              isActive
                ? "bg-white text-[#0B0812] shadow-[0_2px_8px_rgba(20,20,30,0.08)]"
                : "text-[#6D7280] hover:text-[#20212A]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
