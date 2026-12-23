import { Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function RecommendationIcon({ viewBox, stroke, pathD }) {
  const [x, y] = viewBox.split(" ");
  return (
    <svg viewBox={viewBox} className="h-10 w-10 shrink-0 select-none" aria-hidden="true">
      <rect
        x={Number(x)}
        y={Number(y)}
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

export function PurplePageModals({
  activeModal,
  onCloseModal,
  selectedRecommendation,
  onCloseRecommendation,
  data,
  draftSlug,
  onDraftSlugChange,
  draftHeadline,
  onDraftHeadlineChange,
}) {
  return (
    <>
      <Dialog open={activeModal === "preview"} onOpenChange={(open) => !open && onCloseModal()}>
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

      <Dialog open={activeModal === "edit"} onOpenChange={(open) => !open && onCloseModal()}>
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
                  onChange={(e) => onDraftSlugChange(e.target.value)}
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
                onChange={(e) => onDraftHeadlineChange(e.target.value)}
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

      <Dialog
        open={Boolean(selectedRecommendation)}
        onOpenChange={(open) => !open && onCloseRecommendation()}
      >
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          {selectedRecommendation && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <RecommendationIcon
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

      <Dialog open={activeModal === "standee"} onOpenChange={(open) => !open && onCloseModal()}>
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
