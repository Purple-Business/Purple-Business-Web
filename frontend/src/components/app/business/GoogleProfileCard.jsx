import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Sparkles,
  Star,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const AI_STORAGE_KEY = "purple_business_gbp_ai_settings";

const DEFAULT_AI_SETTINGS = {
  autoReply: false,
  autoUpdate: false,
};

const OPTIMIZATION_CHECKLIST = [
  {
    id: "hours",
    title: "Confirm daily mall food court hours",
    points: 18,
    defaultDone: false,
  },
  {
    id: "menu",
    title: "Upload Kairo Sushi digital menu & price items",
    points: 22,
    defaultDone: false,
  },
  {
    id: "photos",
    title: "Add 5+ interior counter & dish photographs",
    points: 19,
    defaultDone: false,
  },
  {
    id: "reviews",
    title: "Reply to 4 unanswered customer reviews",
    points: 20,
    defaultDone: false,
  },
];

const SAMPLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Ananya R.",
    rating: 5,
    timeAgo: "2 days ago",
    text: "Fresh salmon sushi rolls right inside GSM Mall! Super quick counter service and clean packaging.",
    replied: false,
    aiDraft:
      "Thank you so much, Ananya! We're glad you enjoyed the fresh rolls and quick counter service at GSM Mall. Hope to serve you again soon!",
  },
  {
    id: "rev-2",
    author: "Rohan K.",
    rating: 5,
    timeAgo: "4 days ago",
    text: "Great value in ₹200–400 range. Spicy tuna maki was surprisingly crisp and flavorful.",
    replied: false,
    aiDraft:
      "Thanks for visiting Kairo Sushi, Rohan! Thrilled you loved the spicy tuna maki — see you on your next GSM Mall visit!",
  },
  {
    id: "rev-3",
    author: "Meera Nair",
    rating: 4,
    timeAgo: "5 days ago",
    text: "Good portions and polite staff. Evening weekend queue moves reasonably fast.",
    replied: false,
    aiDraft:
      "Appreciate the feedback, Meera! We're continually speeding up weekend counter handoffs so your next order is even faster.",
  },
  {
    id: "rev-4",
    author: "Vikram S.",
    rating: 5,
    timeAgo: "6 days ago",
    text: "Best spot on the 3rd floor food court when craving quick Japanese bowls.",
    replied: false,
    aiDraft:
      "That means a lot, Vikram! Thanks for making Kairo Sushi your go-to spot on the 3rd floor food court.",
  },
  {
    id: "rev-5",
    author: "Priya Deshmukh",
    rating: 5,
    timeAgo: "1 week ago",
    text: "Loved the California roll box and wasabi dip. Consistent quality every time.",
    replied: true,
    ownerReply:
      "Thank you, Priya! Consistency and fresh ingredients are always our top priority.",
  },
];

const DEMO_HOURS = [
  { day: "Monday", hours: "11:00 AM – 10:30 PM" },
  { day: "Tuesday", hours: "11:00 AM – 10:30 PM" },
  { day: "Wednesday", hours: "11:00 AM – 10:30 PM" },
  { day: "Thursday", hours: "11:00 AM – 10:30 PM" },
  { day: "Friday", hours: "11:00 AM – 11:00 PM" },
  { day: "Saturday", hours: "11:00 AM – 11:00 PM" },
  { day: "Sunday", hours: "11:00 AM – 11:00 PM" },
];

function readSavedAiSettings() {
  if (typeof window === "undefined") {
    return DEFAULT_AI_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(AI_STORAGE_KEY);
    if (!raw) return DEFAULT_AI_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      autoReply: Boolean(parsed?.autoReply),
      autoUpdate: Boolean(parsed?.autoUpdate),
    };
  } catch {
    return DEFAULT_AI_SETTINGS;
  }
}

/** Exact 5 gold stars extracted from Figma Frame 2087327441.svg */
function FigmaGoldStars() {
  return (
    <svg
      viewBox="270 65.5 63 13"
      className="h-[13px] w-auto shrink-0"
      aria-label="4.8 out of 5 stars"
      role="img"
    >
      <path
        d="M272.48 77.9375L273.496 73.5469L270.09 70.5938L274.59 70.2031L276.34 66.0625L278.09 70.2031L282.59 70.5938L279.184 73.5469L280.199 77.9375L276.34 75.6094L272.48 77.9375Z"
        fill="#986000"
      />
      <path
        d="M284.98 77.9375L285.996 73.5469L282.59 70.5938L287.09 70.2031L288.84 66.0625L290.59 70.2031L295.09 70.5938L291.684 73.5469L292.699 77.9375L288.84 75.6094L284.98 77.9375Z"
        fill="#986000"
      />
      <path
        d="M297.48 77.9375L298.496 73.5469L295.09 70.5938L299.59 70.2031L301.34 66.0625L303.09 70.2031L307.59 70.5938L304.184 73.5469L305.199 77.9375L301.34 75.6094L297.48 77.9375Z"
        fill="#986000"
      />
      <path
        d="M309.98 77.9375L310.996 73.5469L307.59 70.5938L312.09 70.2031L313.84 66.0625L315.59 70.2031L320.09 70.5938L316.684 73.5469L317.699 77.9375L313.84 75.6094L309.98 77.9375Z"
        fill="#986000"
      />
      <path
        d="M322.48 77.9375L323.496 73.5469L320.09 70.5938L324.59 70.2031L326.34 66.0625L328.09 70.2031L332.59 70.5938L329.184 73.5469L330.199 77.9375L326.34 75.6094L322.48 77.9375Z"
        fill="#986000"
      />
    </svg>
  );
}

/** Exact purple sparkle icon extracted from Figma Frame 2087327441.svg */
function FigmaSparkleIcon() {
  return (
    <svg
      viewBox="16 334 19 19.5"
      className="h-[19px] w-[19px] shrink-0"
      aria-hidden="true"
    >
      <path
        d="M24.96 353.008C24.784 351.968 24.32 350.848 23.568 349.648C22.816 348.432 21.744 347.304 20.352 346.264C18.976 345.224 17.6 344.56 16.224 344.272V343.264C17.584 342.944 18.888 342.352 20.136 341.488C21.4 340.608 22.456 339.552 23.304 338.32C24.168 337.056 24.72 335.808 24.96 334.576H25.968C26.112 335.376 26.4 336.2 26.832 337.048C27.264 337.88 27.816 338.68 28.488 339.448C29.176 340.2 29.944 340.88 30.792 341.488C32.056 342.384 33.344 342.976 34.656 343.264V344.272C33.776 344.448 32.864 344.808 31.92 345.352C30.992 345.896 30.128 346.544 29.328 347.296C28.528 348.032 27.872 348.808 27.36 349.624C26.608 350.824 26.144 351.952 25.968 353.008H24.96Z"
        fill="#603EE7"
      />
    </svg>
  );
}

/**
 * Screen 03 – Google Business Profile Card for Kairo Sushi.
 * Reuses exported Figma SVGs for static header/gallery/details chrome and pairs
 * them with interactive modals and localStorage-persisted AI toggle previews.
 */
export default function GoogleProfileCard() {
  const [aiSettings, setAiSettings] = useState(readSavedAiSettings);
  const [activeModal, setActiveModal] = useState(null); // "optimize" | "reviews" | "hours" | "listing" | null
  const [checkedTasks, setCheckedTasks] = useState([]);
  const [previewDraftIds, setPreviewDraftIds] = useState([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(aiSettings));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [aiSettings]);

  const handleToggleAi = (key, value) => {
    setAiSettings((prev) => ({ ...prev, [key]: value }));
  };

  const toggleChecklistItem = (id) => {
    setCheckedTasks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDraftPreview = (reviewId) => {
    setPreviewDraftIds((prev) =>
      prev.includes(reviewId)
        ? prev.filter((item) => item !== reviewId)
        : [...prev, reviewId]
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
        className="w-full rounded-[20px] border border-[#E2E2E2] bg-white p-3.5 text-[#20212A] tracking-normal sm:p-5 md:rounded-[24px] md:p-6 lg:p-8"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-stretch md:gap-7 lg:gap-10">
          {/* LEFT COLUMN (Header, Photo Gallery, Business Details, Profile Optimization) */}
          <div className="flex flex-col md:col-span-6 lg:col-span-7">
            {/* SECTION 2: GOOGLE PROFILE HEADER */}
            {/* Mobile (< 768px): Exact Figma SVG header with accessible trigger */}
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

            {/* Tablet & Desktop (>= 768px): Extracted Google emblem SVG + scaled web header */}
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

            {/* SECTION 3: BUSINESS PHOTO GALLERY (Editable merchant illustration.svg) */}
            <div className="mt-3 aspect-[351/158] w-full overflow-hidden rounded-[12px] bg-[#EDE8E2] md:mt-4 md:rounded-[14px] lg:mt-5">
              <img
                src="/assets/app/business/google-profile/gbp-photo-gallery.svg"
                alt="Kairo Sushi storefront and freshly prepared sushi box"
                className="block h-full w-full select-none object-cover"
              />
            </div>

            {/* SECTION 4: BUSINESS DETAILS */}
            {/* Mobile (< 768px): Exact Figma SVG details with accessible trigger */}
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

            {/* Tablet & Desktop (>= 768px): Crisp semantic web typography */}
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

            {/* SECTION 5: PROFILE OPTIMIZATION (Frame 2087327443.svg geometry) */}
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

          {/* RIGHT COLUMN (Reviews, Review Statistics, Purple Business AI) */}
          <div className="flex flex-col md:col-span-6 lg:col-span-5">
            {/* SECTION 6: REVIEWS (Frame 2087327441.svg top geometry) */}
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
                  <FigmaGoldStars />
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

            {/* SECTION 7: PURPLE BUSINESS AI (Frame 2087327441.svg lavender panel) */}
            <div className="mt-6 md:mt-auto md:pt-5 lg:pt-6">
              <div className="rounded-[16px] border border-[#E0D8FE] bg-[#F1EDFF] px-4 py-4 md:p-5 lg:p-6">
                <h4 className="max-w-[260px] text-[15.5px] font-bold leading-[1.35] text-[#24212E] lg:max-w-[320px] lg:text-[17px]">
                  Grow your Google Profile with Purple Business AI
                </h4>

                <div className="mt-4 space-y-4 lg:mt-5 lg:space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FigmaSparkleIcon />
                      <span className="text-[13.5px] font-medium leading-[1.35] text-[#24212E] lg:text-[14px]">
                        AI Auto-reply to reviews within 24 hours
                      </span>
                    </div>
                    <Switch
                      checked={aiSettings.autoReply}
                      onCheckedChange={(checked) =>
                        handleToggleAi("autoReply", checked)
                      }
                      aria-label="AI Auto-reply to reviews within 24 hours"
                      className="h-6 w-11 shrink-0 border-0 shadow-none data-[state=unchecked]:bg-[#C8C8C8] data-[state=checked]:bg-[#6849E3] [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-sm [&>span]:data-[state=checked]:translate-x-5"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FigmaSparkleIcon />
                      <span className="text-[13.5px] font-medium leading-[1.35] text-[#24212E] lg:text-[14px]">
                        AI Auto-update the Google Business Page
                      </span>
                    </div>
                    <Switch
                      checked={aiSettings.autoUpdate}
                      onCheckedChange={(checked) =>
                        handleToggleAi("autoUpdate", checked)
                      }
                      aria-label="AI Auto-update the Google Business Page"
                      className="h-6 w-11 shrink-0 border-0 shadow-none data-[state=unchecked]:bg-[#C8C8C8] data-[state=checked]:bg-[#6849E3] [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-sm [&>span]:data-[state=checked]:translate-x-5"
                    />
                  </div>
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

      {/* DEMO OPTIMIZATION CHECKLIST DIALOG */}
      <Dialog
        open={activeModal === "optimize"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="text-[19px] font-bold text-[#131B2E]">
              Optimize Google Profile
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Demo optimization checklist for Kairo Sushi. Check items below to
              preview potential completion score (no live Google API connected).
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-xl border border-[#E2E2E2] bg-[#FAF9FE] p-3.5">
            <div className="flex items-center justify-between text-[13px] font-semibold text-[#20212A]">
              <span>Simulated Score</span>
              <span className="tabular-nums text-[#6849E3]">
                {optimizationScore}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAEDFF]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${optimizationScore}%`,
                  backgroundColor:
                    optimizationScore >= 60 ? "#279B58" : "#E62B2B",
                }}
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {OPTIMIZATION_CHECKLIST.map((task) => {
              const checked = checkedTasks.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleChecklistItem(task.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#E2E2E2] bg-white px-3.5 py-3 text-left transition-colors hover:bg-[#F7F6FC]"
                >
                  <span className="flex items-center gap-2.5">
                    {checked ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6849E3]" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-[#9CA3AF]" />
                    )}
                    <span className="text-[13px] font-medium text-[#20212A]">
                      {task.title}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-[#F1EDFF] px-2 py-0.5 text-[11px] font-semibold text-[#5323E6]">
                    +{task.points}%
                  </span>
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      {/* SAMPLE REVIEWS DIALOG */}
      <Dialog
        open={activeModal === "reviews"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <DialogTitle className="text-[19px] font-bold text-[#131B2E]">
                Customer Reviews
              </DialogTitle>
              <span className="rounded-full bg-[#F1EDFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5323E6]">
                Sample Data
              </span>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Showing 5 representative reviews from the 47-review summary (4
              currently awaiting reply).
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {SAMPLE_REVIEWS.map((review) => {
              const showDraft = previewDraftIds.includes(review.id);
              return (
                <div
                  key={review.id}
                  className="rounded-xl border border-[#E2E2E2] bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[14px] font-bold text-[#20212A]">
                        {review.author}
                      </p>
                      <p className="text-[11.5px] font-normal text-[#62697D]">
                        {review.timeAgo}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#986000]">
                        <Star className="h-3.5 w-3.5 fill-[#986000] text-[#986000]" />
                        {review.rating}.0
                      </span>
                      {!review.replied ? (
                        <span className="rounded-full bg-[#FFF2E5] px-2 py-0.5 text-[10.5px] font-semibold text-[#B45309]">
                          Unanswered
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#E8F8ED] px-2 py-0.5 text-[10.5px] font-semibold text-[#279B58]">
                          Replied
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-[13px] font-normal leading-relaxed text-[#454545]">
                    {review.text}
                  </p>

                  {review.replied && review.ownerReply && (
                    <div className="mt-2.5 rounded-lg bg-[#F7F7F9] px-3 py-2 text-[12px] font-normal text-[#484556]">
                      <span className="font-semibold text-[#20212A]">
                        Kairo Sushi:{" "}
                      </span>
                      {review.ownerReply}
                    </div>
                  )}

                  {!review.replied && (
                    <div className="mt-2.5">
                      <button
                        type="button"
                        onClick={() => toggleDraftPreview(review.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-[#5323E6] hover:underline"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {showDraft
                          ? "Hide sample AI draft"
                          : "Preview AI reply draft (demo)"}
                      </button>
                      {showDraft && (
                        <div className="mt-2 rounded-lg border border-[#E0D8FE] bg-[#F1EDFF] px-3 py-2 text-[12px] font-normal text-[#24212E]">
                          <div className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-[#5323E6]">
                            <MessageSquare className="h-3 w-3" />
                            Suggested reply (not sent — demo only)
                          </div>
                          {review.aiDraft}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      {/* HOURS & SCHEDULE DEMO DIALOG */}
      <Dialog
        open={activeModal === "hours"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-sm rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[18px] font-bold text-[#131B2E]">
              <Clock className="h-4 w-4 text-[#5323E6]" />
              Hours &amp; Schedule
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Kairo Sushi · 3rd Floor, Food Court, GSM Mall (Sample Schedule)
            </DialogDescription>
          </DialogHeader>
          <div className="divide-y divide-[#F0F0F2] rounded-xl border border-[#E2E2E2] px-3.5">
            {DEMO_HOURS.map((row) => (
              <div
                key={row.day}
                className="flex items-center justify-between py-2.5 text-[13px]"
              >
                <span className="font-semibold text-[#20212A]">{row.day}</span>
                <span className="font-normal text-[#5C6375]">{row.hours}</span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* GOOGLE LISTING PREVIEW DIALOG */}
      <Dialog
        open={activeModal === "listing"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-sm rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[18px] font-bold text-[#131B2E]">
              <ExternalLink className="h-4 w-4 text-[#5323E6]" />
              Google Listing Preview
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Demo preview of the public listing card (Google Business Profile
              API integration not connected yet).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 rounded-xl border border-[#E2E2E2] bg-[#FAF9FE] p-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#20212A]">Kairo Sushi</span>
              <span className="rounded-full bg-[#E8F8ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#279B58]">
                Live (Demo)
              </span>
            </div>
            <p className="font-normal text-[#5C6375]">
              Restaurant · ₹200–400 · 4.8 ★ (47 reviews)
            </p>
            <p className="flex items-start gap-1.5 font-normal text-[#62697D]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5323E6]" />
              3rd Floor, Food Court, GSM Mall, ICRISAT Colony, Hyderabad, 500049
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
