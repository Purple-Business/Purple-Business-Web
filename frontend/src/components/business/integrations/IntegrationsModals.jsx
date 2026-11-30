import {
  BarChart3,
  Clock,
  CreditCard,
  FileSpreadsheet,
  MessageCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DEMO_POS_STATS } from "./data";

export function IntegrationsModals({
  activeModal,
  onClose,
  workspaces,
  activeWorkspace,
  onSelectWorkspace,
  selectedPaymentProvider,
  onSelectPaymentProvider,
}) {
  return (
    <>
      <Dialog open={activeModal === "switch"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
              Select Meta Business Workspace
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Choose a demo workspace profile to preview linked assets (Meta
              Graph API OAuth is not connected yet).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2.5">
            {workspaces.map((ws) => {
              const isSelected = ws.id === activeWorkspace.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => {
                    onSelectWorkspace(ws.id);
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#5323E6] bg-[#F5F3FF]"
                      : "border-[#E4E4E4] bg-white hover:bg-[#FAFAFC]"
                  }`}
                >
                  <div>
                    <p className="text-[14px] font-bold text-[#131B2E]">
                      {ws.name}
                    </p>
                    <p className="text-[12px] font-normal text-[#484556]">
                      {ws.instagram.handle} · {ws.facebook.name}
                    </p>
                  </div>
                  {isSelected && (
                    <span className="rounded-full bg-[#5323E6] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={activeModal === "account-ig" || activeModal === "account-fb"}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent className="max-w-sm rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
              {activeModal === "account-ig"
                ? activeWorkspace.instagram.handle
                : activeWorkspace.facebook.name}
            </DialogTitle>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              {activeModal === "account-ig" ? "Instagram Business" : "Facebook Page"} · Demo Connected Reference
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-xl border border-[#E4E4E4] bg-[#FAF9FE] p-3.5 text-[12.5px] font-normal leading-relaxed text-[#484556]">
            Displays demo connected workspace details from Figma. Connect the
            Meta Business Suite OAuth flow in production to sync live insights
            and posts.
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeModal === "whatsapp"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-[#006C49]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                Connect WhatsApp Business
              </DialogTitle>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Automate customer chats and order updates once your WhatsApp
              Business Cloud API integration is configured.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2 rounded-xl border border-[#E2E7FF] bg-[#F8FAFC] p-3.5 text-[12.5px] font-medium text-[#484556]">
            <Clock className="h-4 w-4 shrink-0 text-[#5323E6]" />
            WhatsApp Business OAuth / API credentials are not connected on this
            branch yet.
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeModal === "payments"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#5323E6]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                Payments &amp; QR Gateways
              </DialogTitle>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Select a payment partner to review merchant onboarding
              requirements.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2.5">
            {["Pine Labs", "UPI"].map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => onSelectPaymentProvider(provider)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-[13px] font-bold transition-colors ${
                  selectedPaymentProvider === provider
                    ? "border-[#5323E6] bg-[#EEF2FF] text-[#5323E6]"
                    : "border-[#DADADA] bg-white text-[#131B2E] hover:bg-[#F8FAFC]"
                }`}
              >
                {provider}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-[#E2E7FF] bg-[#FAF9FE] p-3.5 text-[12.5px] font-normal text-[#484556]">
            <span className="font-semibold text-[#131B2E]">
              {selectedPaymentProvider}:
            </span>{" "}
            Gateway credentials and webhook verification require backend
            settlement API setup before going live.
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeModal === "pos"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#5323E6]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                POS / Billing Statistics
              </DialogTitle>
              <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#006C49]">
                Sample Data
              </span>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Petpooja reference snapshot for Kairo Sushi. Connect your Petpooja
              POS backend webhook for live order telemetry.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-2.5">
            {DEMO_POS_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E2E7FF] bg-[#F8FAFC] p-3 text-center"
              >
                <p className="text-[11px] font-medium text-[#5C6375]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[18px] font-bold tabular-nums text-[#131B2E]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={activeModal === "accounting"} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-[#5323E6]" />
              <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                Connect Accounting &amp; Tally
              </DialogTitle>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              Sync monthly revenue, overheads, and GST summaries once your
              accounting connector is linked on the backend.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2 rounded-xl border border-[#E2E7FF] bg-[#F8FAFC] p-3.5 text-[12.5px] font-medium text-[#484556]">
            <Clock className="h-4 w-4 shrink-0 text-[#5323E6]" />
            Tally / Accounting connector endpoint is not available yet — no
            credentials configured.
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
