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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DEMO_HOURS, OPTIMIZATION_CHECKLIST, SAMPLE_REVIEWS } from "./data";

export function GoogleProfileModals({
  activeModal,
  onClose,
  optimizationScore,
  checkedTasks,
  onToggleChecklistItem,
  previewDraftIds,
  onToggleDraftPreview,
}) {
  return (
    <>
      <Dialog open={activeModal === "optimize"} onOpenChange={(open) => !open && onClose()}>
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
              <span className="tabular-nums text-[#6849E3]">{optimizationScore}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EAEDFF]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${optimizationScore}%`,
                  backgroundColor: optimizationScore >= 60 ? "#279B58" : "#E62B2B",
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
                  onClick={() => onToggleChecklistItem(task.id)}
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

      <Dialog open={activeModal === "reviews"} onOpenChange={(open) => !open && onClose()}>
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
                        onClick={() => onToggleDraftPreview(review.id)}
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

      <Dialog open={activeModal === "hours"} onOpenChange={(open) => !open && onClose()}>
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

      <Dialog open={activeModal === "listing"} onOpenChange={(open) => !open && onClose()}>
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
