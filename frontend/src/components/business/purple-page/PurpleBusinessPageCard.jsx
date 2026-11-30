import { useEffect, useState } from "react";
import { Check, Copy, Download, ExternalLink, Globe, Pencil } from "lucide-react";
import { copyText } from "@/lib/clipboard";
import { PurplePageModals, RecommendationIcon } from "./PurplePageModals";
import { DEFAULT_PAGE_DATA, RECOMMENDATIONS } from "./data";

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
  const [activeModal, setActiveModal] = useState(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [draftSlug, setDraftSlug] = useState(data.slug);
  const [draftHeadline, setDraftHeadline] = useState("Kairo Sushi — GSM Mall");

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyUrl = async () => {
    if (await copyText(fullUrl)) {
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
        className="w-full rounded-[22px] border border-[#E0E7FF]/90 bg-white p-4 tracking-normal text-[#20212A] sm:p-5 md:rounded-[24px] md:p-6 lg:p-8"
      >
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

        <div className="mt-4 flex flex-col gap-3 md:mt-5 lg:flex-row lg:items-center lg:gap-4">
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
                <span className="font-semibold text-[#4F46E5]">{data.slug}</span>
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
              <RecommendationIcon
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

        <div className="mt-4 rounded-[16px] border border-[#C7D2FE]/80 bg-gradient-to-br from-[#FAF8FF] to-[#F3F0FF] p-4 sm:p-5 md:mt-5 md:p-6">
          <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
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

      <PurplePageModals
        activeModal={activeModal}
        onCloseModal={() => setActiveModal(null)}
        selectedRecommendation={selectedRecommendation}
        onCloseRecommendation={() => setSelectedRecommendation(null)}
        data={data}
        draftSlug={draftSlug}
        onDraftSlugChange={setDraftSlug}
        draftHeadline={draftHeadline}
        onDraftHeadlineChange={setDraftHeadline}
      />
    </>
  );
}
