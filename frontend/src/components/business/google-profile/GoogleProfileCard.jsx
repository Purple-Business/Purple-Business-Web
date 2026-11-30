import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { readStorageJson, writeStorageJson } from "@/lib/storage";
import { GoogleProfileSparkle, GoogleProfileStars } from "./GoogleProfileIcons";
import { GoogleProfileModals } from "./GoogleProfileModals";
import {
  AI_STORAGE_KEY,
  DEFAULT_AI_SETTINGS,
  OPTIMIZATION_CHECKLIST,
} from "./data";

function readSavedAiSettings() {
  const parsed = readStorageJson(AI_STORAGE_KEY, DEFAULT_AI_SETTINGS);
  return {
    autoReply: Boolean(parsed?.autoReply),
    autoUpdate: Boolean(parsed?.autoUpdate),
  };
}

function AiToggleRow({ label, checked, onCheckedChange }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <GoogleProfileSparkle />
        <span className="text-[13.5px] font-medium leading-[1.35] text-[#24212E] lg:text-[14px]">
          {label}
        </span>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-label={label}
        className="h-6 w-11 shrink-0 border-0 shadow-none data-[state=unchecked]:bg-[#C8C8C8] data-[state=checked]:bg-[#6849E3] [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-sm [&>span]:data-[state=checked]:translate-x-5"
      />
    </div>
  );
}

export default function GoogleProfileCard() {
  const [aiSettings, setAiSettings] = useState(readSavedAiSettings);
  const [activeModal, setActiveModal] = useState(null);
  const [checkedTasks, setCheckedTasks] = useState([]);
  const [previewDraftIds, setPreviewDraftIds] = useState([]);

  useEffect(() => {
    writeStorageJson(AI_STORAGE_KEY, aiSettings);
  }, [aiSettings]);

  const handleToggleAi = (key, value) => {
    setAiSettings((prev) => ({ ...prev, [key]: value }));
  };

  const toggleItem = (setter, id) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bonusPoints = OPTIMIZATION_CHECKLIST.reduce(
    (sum, item) => (checkedTasks.includes(item.id) ? sum + item.points : sum),
    0
  );
  const optimizationScore = Math.min(100, 21 + bonusPoints);

  return (
    <>
      <section
        aria-label="Google Business Profile"
        className="w-full rounded-[20px] border border-[#E2E2E2] bg-white p-3.5 tracking-normal text-[#20212A] sm:p-5 md:rounded-[24px] md:p-6 lg:p-8"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch md:gap-7 lg:gap-10">
          <div className="flex flex-col md:col-span-6 lg:col-span-7">
            <div className="relative w-full md:hidden">
              <img
                src="/assets/app/business/google-profile/gbp-listing-header.svg"
                alt="Google Business Profile — Kairo Sushi (Live)"
                className="block h-auto w-full select-none"
              />
              <button
                type="button"
                onClick={() => setActiveModal("listing")}
                aria-label="View on Google (demo listing preview)"
                title="Preview Google listing details"
                className="absolute left-[14.8%] top-[55%] h-[45%] w-[28%] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6]"
              />
            </div>

            <div className="hidden items-center justify-between gap-2 md:flex lg:gap-4">
              <div className="flex min-w-0 items-center gap-2.5 lg:gap-3.5">
                <img
                  src="/assets/app/business/google-profile/gbp-google-icon.svg"
                  alt="Google"
                  width={44}
                  height={44}
                  className="h-9 w-9 shrink-0 rounded-[11px] select-none lg:h-12 lg:w-12 lg:rounded-[14px]"
                />
                <div className="min-w-0">
                  <h2 className="text-[14.5px] font-bold leading-snug text-[#161616] lg:text-[18px]">
                    Google business profile
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal("listing")}
                    className="mt-0.5 cursor-pointer text-[12.5px] font-semibold text-[#5323E6] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-2 lg:text-[13.5px]"
                  >
                    View on Google
                  </button>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[11px] bg-[#E8F8ED] px-2.5 py-1.5 text-[12px] font-bold text-[#279B58] lg:rounded-[13px] lg:px-3.5 lg:py-2 lg:text-[13px]">
                <span className="h-2 w-2 rounded-full bg-[#279B58]" />
                Live
              </span>
            </div>

            <div className="mt-3 aspect-[351/158] w-full overflow-hidden rounded-[12px] bg-[#EDE8E2] md:mt-4 md:rounded-[14px] lg:mt-5">
              <img
                src="/assets/app/business/google-profile/gbp-photo-gallery.svg"
                alt="Kairo Sushi storefront and freshly prepared sushi box"
                className="block h-full w-full select-none object-cover"
              />
            </div>

            <div className="relative mt-3.5 w-full md:hidden">
              <img
                src="/assets/app/business/google-profile/gbp-business-details.svg"
                alt="Kairo Sushi, Restaurant, ₹200–400, Open — 3rd Floor, Food Court, GSM Mall, ICRISAT Colony, Hyderabad, 500049"
                className="block h-auto w-full select-none"
              />
              <button
                type="button"
                onClick={() => setActiveModal("hours")}
                aria-label="See hours and schedule"
                title="See hours and schedule"
                className="absolute right-0 top-0 h-[28%] w-[41%] cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6]"
              />
            </div>

            <div className="mt-4 hidden md:block lg:mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[19px] font-bold leading-tight text-[#20212A] lg:text-[21px]">
                  Kairo Sushi
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal("hours")}
                  className="shrink-0 cursor-pointer text-[13px] font-semibold text-[#5323E6] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-2 lg:text-[13.5px]"
                >
                  See hours and schedule
                </button>
              </div>
              <p className="mt-1.5 text-[13.5px] font-medium text-[#5C6375] lg:text-[14px]">
                Restaurant · ₹200–400 · Open
              </p>
              <p className="mt-1 text-[13.5px] font-normal leading-[1.45] text-[#62697D] lg:text-[14px]">
                3rd Floor, Food Court, GSM Mall, ICRISAT Colony, Hyderabad, 500049
              </p>
            </div>

            <div className="mt-4 md:mt-auto md:pt-5 lg:pt-6">
              <div className="rounded-[12px] border border-[#E2E2E2] bg-white px-3 pb-4 pt-3.5 md:rounded-[14px] md:px-4 md:pb-5 md:pt-4 lg:px-5 lg:pb-5 lg:pt-4">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#484556] lg:text-[11px]">
                  PROFILE OPTIMIZATION
                </p>
                <p className="mt-2.5 text-[25px] font-bold leading-none tabular-nums text-[#131B2E] lg:text-[28px]">
                  {optimizationScore}%
                </p>
                <div
                  className="mt-3.5 h-[6px] w-full overflow-hidden rounded-full bg-[#EAEDFF] lg:h-[7px]"
                  role="progressbar"
                  aria-valuenow={optimizationScore}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Profile optimization progress"
                >
                  <div
                    className="h-full rounded-full bg-[#E62B2B] transition-all duration-300"
                    style={{ width: `${optimizationScore}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal("optimize")}
                  className="mt-4 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#6849E3] text-[15px] font-bold text-white transition-colors hover:bg-[#5939D4] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6849E3] focus-visible:ring-offset-2 lg:h-[48px] lg:text-[15.5px]"
                >
                  Optimize Google Profile
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:col-span-6 lg:col-span-5">
            <div>
              <h3 className="text-[19px] font-bold leading-tight text-[#20212A] lg:text-[21px]">
                Reviews
              </h3>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-[12px] border border-[#E2E2E2] bg-white px-3.5 py-3 md:mt-4 md:rounded-[14px] md:px-3 lg:px-4 lg:py-3.5">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#484556]">
                    RATING
                  </p>
                  <p className="mt-1 whitespace-nowrap text-[12px] font-semibold text-[#5323E6] md:text-[11.5px] lg:text-[12.5px]">
                    0.2↑ from last week
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
                  <span className="text-[24px] font-bold leading-none tabular-nums text-[#131B2E] md:text-[21px] lg:text-[26px]">
                    4.8
                  </span>
                  <GoogleProfileStars />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 lg:mt-5">
                <div>
                  <p className="text-[12.5px] font-medium text-[#5C6375] lg:text-[13.5px]">
                    Total reviews
                  </p>
                  <p className="mt-2 text-[22px] font-bold leading-none tabular-nums text-[#20212A] lg:text-[24px]">
                    47
                  </p>
                </div>
                <div>
                  <p className="max-w-[96px] text-[12.5px] font-medium leading-[1.35] text-[#5C6375] md:max-w-none lg:text-[13.5px]">
                    Unanswered reviews
                  </p>
                  <p className="mt-1.5 text-[22px] font-bold leading-none tabular-nums text-[#20212A] md:mt-2 lg:text-[24px]">
                    4
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal("reviews")}
                className="mt-3.5 inline-flex h-[36px] cursor-pointer items-center justify-center rounded-[12px] border border-[#D5D5D5] bg-white px-4 text-[13px] font-semibold text-[#454545] transition-colors hover:bg-[#F7F7F9] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6849E3] focus-visible:ring-offset-2 lg:mt-4 lg:h-[40px] lg:px-5 lg:text-[13.5px]"
              >
                View 47 reviews
              </button>
            </div>

            <div className="mt-6 md:mt-auto md:pt-5 lg:pt-6">
              <div className="rounded-[16px] border border-[#E0D8FE] bg-[#F1EDFF] px-4 py-4 md:p-5 lg:p-6">
                <h4 className="max-w-[260px] text-[15.5px] font-bold leading-[1.35] text-[#24212E] lg:max-w-[320px] lg:text-[17px]">
                  Grow your Google Profile with Purple Business AI
                </h4>

                <div className="mt-4 space-y-4 lg:mt-5 lg:space-y-4">
                  <AiToggleRow
                    label="AI Auto-reply to reviews within 24 hours"
                    checked={aiSettings.autoReply}
                    onCheckedChange={(checked) => handleToggleAi("autoReply", checked)}
                  />
                  <AiToggleRow
                    label="AI Auto-update the Google Business Page"
                    checked={aiSettings.autoUpdate}
                    onCheckedChange={(checked) => handleToggleAi("autoUpdate", checked)}
                  />
                </div>

                {(aiSettings.autoReply || aiSettings.autoUpdate) && (
                  <p
                    role="status"
                    className="mt-3 text-[11px] font-medium leading-snug text-[#5323E6]"
                  >
                    Demo preference saved locally. Connect your Google Business
                    Profile API in production to enable live automation.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoogleProfileModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        optimizationScore={optimizationScore}
        checkedTasks={checkedTasks}
        onToggleChecklistItem={(id) => toggleItem(setCheckedTasks, id)}
        previewDraftIds={previewDraftIds}
        onToggleDraftPreview={(id) => toggleItem(setPreviewDraftIds, id)}
      />
    </>
  );
}
