import { Check, Clock, Copy, LineChart, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function SearchAnalyticsModals({
  activeModal,
  onClose,
  gsc,
  ga4,
  copiedStream,
  onCopyStreamId,
}) {
  return (
    <>
      <Dialog open={activeModal === "gsc"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-[#5323E6]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                Google Search Console Setup
              </DialogTitle>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Property:{" "}
              <span className="font-semibold text-[#131B2E]">
                {gsc.siteLabel}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-[12.5px]">
            <div className="rounded-xl border border-[#E2E7FF] bg-[#FAF8FF] p-3.5 text-[#484556]">
              The <strong>42,800</strong> impressions and search query rankings
              shown above are <strong>demo sample figures</strong> from the
              Kairo Sushi Figma design.
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-[#E1E1E1] bg-[#F8FAFC] p-3.5 text-[#484556]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5323E6]" />
              <span>
                Connect Google Search Console OAuth on the backend (`/api`
                service) to sync live 28-day impressions, average rank, and query
                clicks safely without storing client OAuth secrets in the
                browser.
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeModal === "ga4"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-[#5323E6]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                Connect Google Analytics 4
              </DialogTitle>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Verify your GA4 Data Stream Measurement ID and connect backend
              reporting to activate telemetry.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-[12.5px]">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E7FF] bg-[#F8FAFC] px-3.5 py-2.5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5C6375]">
                  Measurement Stream ID
                </p>
                <p className="font-mono text-[14px] font-bold text-[#131B2E]">
                  {ga4.streamId}
                </p>
              </div>
              <button
                type="button"
                onClick={onCopyStreamId}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#C7D2FE] bg-white px-2.5 py-1.5 text-[12px] font-semibold text-[#5323E6] hover:bg-[#EEF2FF]"
              >
                {copiedStream ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#006C49]" />
                    <span className="text-[#006C49]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-[#E1E1E1] bg-[#FAF9FE] p-3.5 text-[#484556]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5323E6]" />
              <span>
                Status remains <strong>Not connected</strong> until GA4 server
                property authorization and verification are configured on the
                backend.
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
