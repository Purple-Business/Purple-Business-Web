import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, LayoutGrid, Megaphone, TrendingUp, Users } from "lucide-react";

const SECTION_META = {
  Customer: {
    icon: Users,
    description:
      "Customer profiles, retention cohorts, and audience messaging modules are not implemented on this branch yet.",
  },
  Plan: {
    icon: TrendingUp,
    description:
      "Growth milestones, revenue forecasts, and strategic planning workflows have not been added yet.",
  },
  Ads: {
    icon: Megaphone,
    description:
      "Campaign launchers and ad spend insights are not connected or implemented on this branch yet.",
  },
  Tools: {
    icon: LayoutGrid,
    description:
      "Merchant utility tools and workflows are planned and awaiting implementation.",
  },
};

/**
 * Clean honest placeholder state for dashboard tabs whose Figma screens have not been built yet.
 */
export default function DashboardSectionPlaceholder({ title }) {
  const navigate = useNavigate();
  const meta = SECTION_META[title] || {
    icon: Clock,
    description: "This section is not implemented yet.",
  };
  const Icon = meta.icon;

  return (
    <section
      aria-label={`${title} section placeholder`}
      data-testid={`placeholder-section-${title.toLowerCase()}`}
      className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 md:px-10 lg:px-12 xl:px-16"
    >
      <div className="mx-auto max-w-xl rounded-[22px] border border-[#E2E2E2] bg-white p-6 text-center shadow-[0_6px_24px_rgba(37,35,49,0.05)] sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EDFF] text-[#5D38FF]">
          <Icon className="h-6 w-6" strokeWidth={1.9} />
        </div>

        <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#E6DEFF] px-3 py-1 text-[11.5px] font-bold text-[#1B0063]">
          <Clock className="h-3 w-3" />
          Coming Soon
        </span>

        <h1 className="mt-3 text-[22px] font-bold tracking-tight text-[#131B2E] sm:text-[25px]">
          {title} Dashboard
        </h1>

        <p className="mt-2 text-[14px] font-normal leading-relaxed text-[#5C6375]">
          {meta.description}
        </p>

        <button
          type="button"
          onClick={() => navigate("/business")}
          data-testid="placeholder-back-to-business"
          className="mt-6 inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#5D38FF] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#4B28E6]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Business Dashboard
        </button>
      </div>
    </section>
  );
}
