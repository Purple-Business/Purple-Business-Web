import React, { useEffect, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Pencil,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const DEFAULT_PAGE_DATA = {
  domain: "purplebusiness.in",
  slug: "kairosushi",
  status: "Live",
  publicUrl: null, // Set when live public page route or deployed URL exists
  reviewQrUrl: null, // Set when Google Business review link is connected
  standeeDownloadUrl: null, // Set when printable standee file asset exists
  metrics: {
    views: 147,
    clicks: 14,
    avgTime: "1 min",
  },
};

const RECOMMENDATIONS = [
  {
    id: "collect-reviews",
    title: "Collect Google reviews",
    description: "Build trust with customer feedback.",
    viewBox: "13 13 40 40",
    stroke: "#592FEE",
    pathD:
      "M33 24L35.7 29.9211L42 30.8684L37.5 35.4868L38.625 42L33 38.9211L27.375 42L28.5 35.4868L24 30.8684L30.3 29.9211L33 24Z",
    detail:
      "Share your branded Purple Business link or counter standee QR so satisfied dine-in and takeaway customers can leave feedback directly on your Google profile.",
  },
  {
    id: "ai-review-writer",
    title: "AI automatically writes the review content for your customers",
    description: "Make it easy for customers to leave a review.",
    viewBox: "13 87 40 40",
    stroke: "#2F98EE",
    pathD:
      "M31 100.25L32.8 106.1L38 108.125L32.8 110.15L31 116L29.2 110.15L24 108.125L29.2 106.1L31 100.25ZM39 98L39.8 100.475L42 101.375L39.8 102.275L39 104.75L38.2 102.275L36 101.375L38.2 100.475L39 98Z",
    detail:
      "Guided prompts help happy diners turn a quick tap into a helpful, specific Google review without facing a blank text box.",
  },
  {
    id: "all-online-links",
    title: "One page with all your online links",
    description: "Keep all your links in one place.",
    viewBox: "13 199 40 40",
    stroke: "#45A743",
    pathD:
      "M31.0133 221.691L34.9867 216.309M30.0199 224.382L28.5299 226.4C25.0531 231.109 22.073 224.382 25.5498 219.673L29.0266 214.964C31.0133 212.273 33 213.618 33.9934 214.964M32.0066 223.036C33 224.382 34.9867 225.727 36.9734 223.036L40.4502 218.327C43.927 213.618 40.9469 206.891 37.4701 211.6L35.9801 213.618",
    detail:
      "Consolidate your digital menu, table booking, Zomato/Swiggy order links, Instagram, and WhatsApp in a single mobile-first page.",
  },
  {
    id: "share-story",
    title: "Share your story and connect with customers",
    description: "Show what makes your business unique.",
    viewBox: "13 273 40 40",
    stroke: "#EE4F2F",
    pathD:
      "M33 302C30.75 299.512 24 294.535 24 289.559C24 283.338 30.75 282.094 33 287.071C35.25 282.094 42 283.338 42 289.559C42 294.535 35.25 299.512 33 302Z",
    detail:
      "Highlight your chef story, signature sushi boxes, GSM Mall kiosk location, and brand personality right above your action links.",
  },
];

function FigmaRecommendationIcon({ viewBox, stroke, pathD }) {
  return (
    <svg
      viewBox={viewBox}
      className="h-10 w-10 shrink-0 select-none"
      aria-hidden="true"
    >
      <rect
        x={Number(viewBox.split(" ")[0])}
        y={Number(viewBox.split(" ")[1])}
        width="40"
        height="40"
        rx="12"
        fill="#F0F0F0"
        fillOpacity="0.6"
      />
      <path
        d={pathD}
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Screen 04 – Purple Business Page Management Section.
 * Responsive web dashboard card reusing Figma badge/icon/QR assets with
 * real clipboard copy, honest demo preview/editor modals, and coming-soon standee handling.
 */
export default function PurpleBusinessPageCard({
  pageData = DEFAULT_PAGE_DATA,
  onOpenEditor,
}) {
  const data = {
    ...DEFAULT_PAGE_DATA,
    ...pageData,
    metrics: {
      ...DEFAULT_PAGE_DATA.metrics,
      ...(pageData?.metrics || {}),
    },
  };

  const fullUrl = `https://${data.domain}/${data.slug}`;
  const [copied, setCopied] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // "preview" | "edit" | "standee" | null
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [draftSlug, setDraftSlug] = useState(data.slug);
  const [draftHeadline, setDraftHeadline] = useState("Kairo Sushi — GSM Mall");

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyViaExecCommand = (text) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus({ preventScroll: true });
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyUrl = async () => {
    let success = false;
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(fullUrl);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      success = copyViaExecCommand(fullUrl);
    }

    if (success) {
      setCopied(true);
    }
  };

  const handlePreviewClick = () => {
    if (data.publicUrl) {
      window.open(data.publicUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setActiveModal("preview");
  };

  const handleEditClick = () => {
    if (typeof onOpenEditor === "function") {
      onOpenEditor();
      return;
    }
    setActiveModal("edit");
  };

  const handleDownloadStandee = () => {
    if (data.standeeDownloadUrl) {
      const link = document.createElement("a");
      link.href = data.standeeDownloadUrl;
      link.download = `${data.slug}-review-standee.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setActiveModal("standee");
  };

  return (
    <>
      <section
        aria-label="Purple Business page"
        data-testid="purple-business-page-card"
        className="w-full rounded-[22px] border border-[#E0E7FF]/90 bg-white p-4 text-[#20212A] tracking-normal sm:p-5 md:rounded-[24px] md:p-6 lg:p-8"
      >
        {/* SECTION 3: LISTING HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/assets/app/business/purple-page/pbp-logo-badge.svg"
              alt="Purple Business"
              width={48}
              height={48}
              className="h-11 w-11 shrink-0 select-none sm:h-12 sm:w-12"
            />
            <h2 className="truncate text-[16.5px] font-bold leading-snug text-[#161616] sm:text-[18px] lg:text-[20px]">
              Purple Business page
            </h2>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[13px] bg-[#E8F8ED] px-3.5 py-2 text-[12.5px] font-bold text-[#279B58] sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-[#279B58]" />
            {data.status}
          </span>
        </div>

        {/* SECTION 4 & 5: PRIMARY URL + PAGE ACTIONS TOOLBAR */}
        <div className="mt-4 flex flex-col gap-3 md:mt-5 lg:flex-row lg:items-center lg:gap-4">
          {/* Primary Business URL Box */}
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5 rounded-[16px] border border-[#E0E7FF] bg-[#F8FAFC] px-3.5 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <Globe
                className="h-4 w-4 shrink-0 text-[#94A3B8]"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <span
                data-testid="purple-page-url"
                className="truncate text-[13.5px] font-medium text-[#1E293B] sm:text-[14.5px]"
              >
                {data.domain}/
                <span className="font-semibold text-[#4F46E5]">
                  {data.slug}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyUrl}
              data-testid="purple-page-copy-btn"
              className="inline-flex h-[30px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#C7D2FE] bg-white px-3 text-[12.5px] font-semibold text-[#4F46E5] transition-colors hover:bg-[#EEF2FF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-1"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#279B58]" />
                  <span className="text-[#279B58]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Page Action Buttons: Preview Page + Edit Page */}
          <div className="flex items-center gap-2.5 lg:shrink-0">
            <button
              type="button"
              onClick={handlePreviewClick}
              data-testid="purple-page-preview-btn"
              className="inline-flex h-[42px] flex-[1.55] cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#F1F5F9] px-4 text-[13.5px] font-semibold text-[#334155] transition-colors hover:bg-[#E2E8F0] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 lg:h-[46px] lg:flex-initial lg:px-5"
            >
              <ExternalLink className="h-4 w-4 shrink-0" />
              <span>Preview Page</span>
            </button>

            <button
              type="button"
              onClick={handleEditClick}
              data-testid="purple-page-edit-btn"
              className="inline-flex h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#C7D2FE]/70 bg-[#EEF2FF] px-4 text-[13.5px] font-semibold text-[#4338CA] transition-colors hover:bg-[#E0E7FF] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 lg:h-[46px] lg:flex-initial lg:px-5"
            >
              <Pencil className="h-4 w-4 shrink-0" />
              <span>Edit Page</span>
            </button>
          </div>
        </div>

        {/* SECTION 6: PERFORMANCE ANALYTICS (3-Column Metrics Bar) */}
        <div
          aria-label="Page performance metrics (demo sample data)"
          className="mt-4 rounded-[16px] border border-[#E0E7FF] bg-[#F8FAFC] px-4 py-3.5 sm:px-6 sm:py-4 md:mt-5"
        >
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <div>
              <p className="text-[12.5px] font-medium text-[#5C6375] sm:text-[13.5px]">
                Views
              </p>
              <p className="mt-1 text-[22px] font-bold leading-tight tabular-nums text-[#20212A] sm:text-[24px] lg:text-[26px]">
                {data.metrics.views}
              </p>
            </div>
            <div>
              <p className="text-[12.5px] font-medium text-[#5C6375] sm:text-[13.5px]">
                Clicks
              </p>
              <p className="mt-1 text-[22px] font-bold leading-tight tabular-nums text-[#20212A] sm:text-[24px] lg:text-[26px]">
                {data.metrics.clicks}
              </p>
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[12.5px] font-medium text-[#5C6375] sm:text-[13.5px]">
                  Avg Time
                </p>
                <p className="mt-1 text-[22px] font-bold leading-tight text-[#20212A] sm:text-[24px] lg:text-[26px]">
                  {data.metrics.avgTime}
                </p>
              </div>
              <span
                title="Sample demo metrics displayed until analytics backend is connected"
                className="hidden rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B] ring-1 ring-[#E2E8F0] sm:inline-flex"
              >
                Demo metrics
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 7: RECOMMENDATIONS (Vertical stack <768px, 2-Column Grid >=768px) */}
        <div
          aria-label="Recommendations"
          className="mt-4 grid grid-cols-1 gap-2.5 md:mt-5 md:grid-cols-2 md:gap-3.5 lg:gap-4"
        >
          {RECOMMENDATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRecommendation(item)}
              data-testid={`recommendation-card-${item.id}`}
              className="flex w-full cursor-pointer items-start gap-3.5 rounded-[11px] border border-[#EAE8F0] bg-white p-3.5 text-left transition-colors hover:border-[#C7D2FE] hover:bg-[#FCFCFF] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-1 sm:p-4"
            >
              <FigmaRecommendationIcon
                viewBox={item.viewBox}
                stroke={item.stroke}
                pathD={item.pathD}
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-[14.5px] font-semibold leading-[1.32] text-[#1A1A1A] sm:text-[15.5px]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] font-normal leading-[1.4] text-[#2F2F2F] sm:text-[13.5px]">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* SECTION 8: QR CODE & DOWNLOAD STANDEE */}
        <div className="mt-4 rounded-[16px] border border-[#C7D2FE]/80 bg-gradient-to-br from-[#FAF8FF] to-[#F3F0FF] p-4 sm:p-5 md:mt-5 md:p-6">
          <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
            {/* Embedded Figma QR Code inside White Square Container */}
            <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-[16px] border border-[#E0E7FF] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:h-[112px] sm:w-[112px] sm:p-[22px]">
              <img
                src="/assets/app/business/purple-page/pbp-review-qr.png"
                alt="Demo QR code for 5 star Google review"
                width={447}
                height={447}
                data-testid="purple-page-qr-img"
                className="h-full w-full select-none object-contain"
              />
            </div>

            {/* Description & Download Standee Action */}
            <div className="min-w-0 flex-1 md:flex md:items-center md:justify-between md:gap-6">
              <div>
                <p className="max-w-[260px] text-[13.5px] font-semibold leading-[1.38] text-[#0F172A] sm:text-[14.5px] md:max-w-[420px] md:text-[15.5px]">
                  QR for customers to scan and leave a 5 star Google review
                </p>
                {!data.reviewQrUrl && (
                  <p className="mt-1 hidden text-[12px] font-normal text-[#64748B] md:block">
                    Demo QR asset shown — connect Google review link to
                    customize destination.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleDownloadStandee}
                data-testid="purple-page-download-standee-btn"
                className="mt-3 inline-flex h-[34px] w-full max-w-[196px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#E2E8F0] bg-white px-4 text-[13px] font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 sm:h-[38px] md:mt-0 md:h-[42px] md:w-auto md:max-w-none md:px-5 md:text-[13.5px]"
              >
                <Download className="h-3.5 w-3.5 shrink-0 text-black" />
                <span>Download Standee</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIEW PAGE DEMO MODAL */}
      <Dialog
        open={activeModal === "preview"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <DialogTitle className="text-[19px] font-bold text-[#131B2E]">
                Public Page Preview
              </DialogTitle>
              <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
                Demo State
              </span>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Public hosting for{" "}
              <span className="font-semibold text-[#1E293B]">
                {data.domain}/{data.slug}
              </span>{" "}
              is not published on this branch yet.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 rounded-xl border border-[#E0E7FF] bg-[#F8FAFC] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#161616]">{draftHeadline}</span>
              <span className="rounded-full bg-[#E8F8ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#279B58]">
                Demo Live
              </span>
            </div>
            <p className="text-[13px] font-normal text-[#5C6375]">
              Handcrafted sushi rolls, nigiri &amp; Japanese bowls · 3rd Floor
              Food Court, GSM Mall, Hyderabad.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 text-[12px] font-semibold text-[#4338CA]">
              <div className="rounded-lg border border-[#C7D2FE]/70 bg-white px-3 py-2 text-center">
                Digital Menu
              </div>
              <div className="rounded-lg border border-[#C7D2FE]/70 bg-white px-3 py-2 text-center">
                Leave 5★ Review
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* EDIT PAGE DEMO MODAL */}
      <Dialog
        open={activeModal === "edit"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="text-[19px] font-bold text-[#131B2E]">
              Customize Purple Business Page
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Preview page settings below. Saving or publishing changes requires
              connecting the page publishing backend.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 text-[13px]">
            <div>
              <label
                htmlFor="pbp-slug-input"
                className="mb-1.5 block font-semibold text-[#20212A]"
              >
                Page URL Slug
              </label>
              <div className="flex items-center rounded-xl border border-[#E0E7FF] bg-[#F8FAFC] px-3 py-2">
                <span className="text-[#64748B]">{data.domain}/</span>
                <input
                  id="pbp-slug-input"
                  type="text"
                  value={draftSlug}
                  onChange={(e) => setDraftSlug(e.target.value)}
                  className="ml-0.5 w-full bg-transparent font-semibold text-[#4F46E5] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pbp-title-input"
                className="mb-1.5 block font-semibold text-[#20212A]"
              >
                Display Title
              </label>
              <input
                id="pbp-title-input"
                type="text"
                value={draftHeadline}
                onChange={(e) => setDraftHeadline(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 font-medium text-[#161616] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-[#E0D8FE] bg-[#F1EDFF] px-3.5 py-2.5 text-[12px] font-medium text-[#4338CA]">
              Draft changes remain local only until the backend page editor API
              is connected.
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* RECOMMENDATION DETAIL MODAL (COMING SOON) */}
      <Dialog
        open={Boolean(selectedRecommendation)}
        onOpenChange={(open) => !open && setSelectedRecommendation(null)}
      >
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          {selectedRecommendation && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <FigmaRecommendationIcon
                    viewBox={selectedRecommendation.viewBox}
                    stroke={selectedRecommendation.stroke}
                    pathD={selectedRecommendation.pathD}
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[10.5px] font-semibold text-[#4338CA]">
                      <Clock className="h-3 w-3" /> Coming Soon
                    </span>
                    <DialogTitle className="mt-1 text-[17px] font-bold leading-snug text-[#131B2E]">
                      {selectedRecommendation.title}
                    </DialogTitle>
                  </div>
                </div>
                <DialogDescription className="pt-2 text-[13px] font-normal leading-relaxed text-[#5C6375]">
                  {selectedRecommendation.detail}
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-xl border border-[#EAE8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[12px] font-medium text-[#484556]">
                Configuration workflows for this recommendation will unlock once
                the page customization backend is connected.
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* STANDEE ASSET UNAVAILABLE PLACEHOLDER MODAL */}
      <Dialog
        open={activeModal === "standee"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="max-w-sm rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
              Standee File Unavailable
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              A printable standee PDF for {data.domain}/{data.slug} has not been
              generated or uploaded yet.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-3 rounded-xl border border-[#E0E7FF] bg-[#FAF8FF] p-4 text-center">
            <img
              src="/assets/app/business/purple-page/pbp-review-qr.png"
              alt="Demo QR preview"
              className="h-24 w-24 rounded-lg bg-white p-2 shadow-sm"
            />
            <p className="text-[12px] font-medium text-[#475569]">
              Once your Google review destination is linked, a print-ready QR
              tabletop standee PDF will download automatically here.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
