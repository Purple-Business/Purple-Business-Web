import { useState } from "react";
import { AdCampaignStudio } from "@/components/site/AdCampaignStudio";
import { AdLaunchFlow } from "@/components/site/AdLaunchFlow";
import { VideoAdsFlow } from "@/components/site/VideoAdsFlow";

const TABS = [
  { id: "studio", label: "Campaigns" },
  { id: "launch", label: "Launch an ad" },
  { id: "video", label: "Video ads" },
];

export default function AdsSection() {
  const [tab, setTab] = useState("studio");
  const [launchStep, setLaunchStep] = useState("account");

  const openLaunch = (step = "account") => {
    setLaunchStep(step);
    setTab("launch");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div data-testid="ads-section">
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-4 sm:px-6">
        <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`ads-tab-${item.id}`}
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                tab === item.id ? "bg-ink text-white" : "text-neutral-500 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "studio" && <AdCampaignStudio onOpenLaunch={openLaunch} />}
      {tab === "launch" && <AdLaunchFlow initialStep={launchStep} onExit={() => setTab("studio")} />}
      {tab === "video" && <VideoAdsFlow />}
    </div>
  );
}
