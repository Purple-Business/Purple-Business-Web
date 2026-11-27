import React, { useState } from "react";
import {
  BarChart3,
  Check,
  ChevronRight,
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

const DEFAULT_META_WORKSPACES = [
  {
    id: "ws-kairo-main",
    name: "Kairo Sushi — Hyderabad",
    statusLabel: "Active Workspace Linked",
    instagram: {
      handle: "@kairosushihyd",
      type: "IG Business",
      connected: true,
    },
    facebook: {
      name: "Kairo Sushi GSM Mall",
      type: "FB Page",
      connected: true,
    },
    followersHighlight: "4.2k local followers",
    followersLocation: "82% in Hyderabad (Kondapur / Hitec City)",
  },
  {
    id: "ws-kairo-popup",
    name: "Kairo Sushi — Jubilee Pop-up (Demo)",
    statusLabel: "Secondary Demo Workspace",
    instagram: {
      handle: "@kairosushijubilee",
      type: "IG Business",
      connected: true,
    },
    facebook: {
      name: "Kairo Sushi Jubilee Hills",
      type: "FB Page",
      connected: true,
    },
    followersHighlight: "1.1k local followers",
    followersLocation: "76% in Hyderabad (Jubilee Hills / Banjara)",
  },
];

const DEMO_POS_STATS = [
  { label: "Sample Daily Orders", value: "68" },
  { label: "Sample Avg Order", value: "₹340" },
  { label: "Sample Dine-In Split", value: "64%" },
];

/** Reusable purple pill "Connect >" button matching Figma integration cards */
function ConnectActionButton({ onClick, testId, label = "Integration" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      aria-label={`Connect ${label}`}
      className="inline-flex h-[28px] shrink-0 cursor-pointer items-center gap-0.5 rounded-full bg-[#E2E7FF] px-2.5 text-[11.5px] font-bold text-[#5323E6] transition-colors hover:bg-[#D5DCFF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1 sm:h-[30px] sm:px-3.5 sm:text-[12.5px]"
    >
      <span>Connect</span>
      <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.4} />
    </button>
  );
}

/**
 * Screen 06 – Business Integrations & Connected Platforms.
 * Renders the Meta Business Suite workspace hero card above a responsive 2-column grid
 * for WhatsApp Business, Payments & QR Gateways, POS / Billing, and Accounting & Tally.
 */
export default function BusinessIntegrationsSection({
  workspaces = DEFAULT_META_WORKSPACES,
  posConnected = true,
}) {
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(
    workspaces[0]?.id || "ws-kairo-main"
  );
  const [activeModal, setActiveModal] = useState(null); // "switch" | "account-ig" | "account-fb" | "whatsapp" | "payments" | "pos" | "accounting" | null
  const [selectedPaymentProvider, setSelectedPaymentProvider] =
    useState("Pine Labs");

  const activeWorkspace =
    workspaces.find((w) => w.id === selectedWorkspaceId) || workspaces[0];

  return (
    <>
      <section
        aria-label="Business integrations and connected platforms"
        data-testid="business-integrations-section"
        className="w-full tracking-normal text-[#131B2E]"
      >
        {/* TOP: META BUSINESS SUITE HERO CARD */}
        <div
          data-testid="meta-business-hero-card"
          className="w-full rounded-[12px] border border-[#ECECEC] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-5 md:rounded-[16px] md:p-6 lg:p-7"
        >
          {/* Header: Stacked IG+FB Emblem + Meta Business Suite + Verified + Switch */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
              <img
                src="/assets/app/business/integrations/meta-emblem.svg"
                alt="Instagram and Facebook"
                width={74}
                height={47}
                className="h-[42px] w-auto shrink-0 select-none sm:h-[46px]"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="truncate text-[16px] font-bold leading-tight text-[#131B2E] sm:text-[18px] lg:text-[19px]">
                    Meta Business Suite
                  </h2>
                  <img
                    src="/assets/app/business/integrations/meta-verified.svg"
                    alt="Verified workspace"
                    width={16}
                    height={16}
                    className="h-4 w-4 shrink-0 select-none"
                  />
                </div>
                <p className="mt-0.5 truncate text-[12.5px] font-medium text-[#484556] sm:text-[13.5px]">
                  {activeWorkspace.statusLabel}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveModal("switch")}
              data-testid="meta-switch-btn"
              className="inline-flex h-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E2E7FF] px-3.5 text-[12px] font-bold text-[#5323E6] transition-colors hover:bg-[#D5DCFF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1 sm:h-[30px] sm:px-4 sm:text-[12.5px]"
            >
              Switch
            </button>
          </div>

          {/* Connected Accounts Box (Vertical stack mobile, 2-col desktop) */}
          <div className="mt-3.5 rounded-[8px] border border-[#E4E4E4] bg-white px-3.5 py-2.5 sm:mt-4 md:grid md:grid-cols-2 md:divide-x md:divide-[#ECECEC] md:px-0 md:py-0">
            {/* Account 1: Instagram Business */}
            <button
              type="button"
              onClick={() => setActiveModal("account-ig")}
              data-testid="meta-account-ig"
              className="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-md py-1.5 text-left transition-colors hover:bg-[#FAFAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] md:rounded-none md:rounded-l-[8px] md:px-4 md:py-3.5 lg:px-5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src="/assets/app/business/integrations/icon-account-at.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 select-none"
                />
                <span className="truncate text-[13.5px] font-semibold text-[#131B2E] sm:text-[14px]">
                  {activeWorkspace.instagram.handle}
                </span>
                <span className="shrink-0 rounded-[4px] bg-[#E6DEFF] px-2 py-0.5 text-[10.5px] font-bold text-[#1B0063] sm:text-[11px]">
                  {activeWorkspace.instagram.type}
                </span>
              </div>
              <img
                src="/assets/app/business/integrations/icon-account-check.svg"
                alt="Connected"
                width={16}
                height={16}
                className="h-4 w-4 shrink-0 select-none"
              />
            </button>

            {/* Account 2: Facebook Page */}
            <button
              type="button"
              onClick={() => setActiveModal("account-fb")}
              data-testid="meta-account-fb"
              className="mt-1 flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-md py-1.5 text-left transition-colors hover:bg-[#FAFAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] md:mt-0 md:rounded-none md:rounded-r-[8px] md:px-4 md:py-3.5 lg:px-5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src="/assets/app/business/integrations/icon-account-store.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 select-none"
                />
                <span className="truncate text-[13.5px] font-semibold text-[#131B2E] sm:text-[14px]">
                  {activeWorkspace.facebook.name}
                </span>
                <span className="shrink-0 rounded-[4px] bg-[#E6DEFF] px-2 py-0.5 text-[10.5px] font-bold text-[#1B0063] sm:text-[11px]">
                  {activeWorkspace.facebook.type}
                </span>
              </div>
              <img
                src="/assets/app/business/integrations/icon-account-check.svg"
                alt="Connected"
                width={16}
                height={16}
                className="h-4 w-4 shrink-0 select-none"
              />
            </button>
          </div>

          {/* Followers Info */}
          <div
            data-testid="meta-followers-info"
            className="mt-3.5 flex items-start gap-2.5 sm:mt-4 sm:items-center"
          >
            <img
              src="/assets/app/business/integrations/icon-followers.svg"
              alt=""
              width={18}
              height={18}
              className="mt-0.5 h-[18px] w-[18px] shrink-0 select-none sm:mt-0"
            />
            <p className="text-[13px] leading-[1.4] sm:text-[13.5px]">
              <span className="font-bold text-[#5323E6]">
                {activeWorkspace.followersHighlight}
              </span>{" "}
              <span className="font-medium text-[#131B2E]">
                · {activeWorkspace.followersLocation}
              </span>
            </p>
          </div>
        </div>

        {/* BELOW META HERO: 2-COLUMN RESPONSIVE INTEGRATION GRID */}
        <div
          data-testid="integrations-grid"
          className="mt-3.5 grid grid-cols-1 gap-3.5 md:mt-4 md:grid-cols-2 md:gap-4 lg:mt-5 lg:gap-5"
        >
          {/* ROW 1 COL 1: WHATSAPP BUSINESS */}
          <div
            data-testid="integration-card-whatsapp"
            className="flex items-center justify-between gap-2 rounded-[12px] border border-[#E1E1E1] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:gap-3 sm:p-4 lg:p-5"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <img
                src="/assets/app/business/integrations/icon-whatsapp.svg"
                alt="WhatsApp Business"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 select-none sm:h-11 sm:w-11"
              />
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-bold leading-snug text-[#131B2E] md:text-[14px] lg:text-[16px]">
                  WhatsApp Business
                </h3>
                <p className="text-[12px] font-normal leading-snug text-[#484556] lg:text-[13px]">
                  Customer chats, order updates
                </p>
              </div>
            </div>
            <ConnectActionButton
              testId="connect-whatsapp-btn"
              label="WhatsApp Business"
              onClick={() => setActiveModal("whatsapp")}
            />
          </div>

          {/* ROW 1 COL 2: PAYMENTS & QR GATEWAYS */}
          <div
            data-testid="integration-card-payments"
            className="flex items-center justify-between gap-2 rounded-[12px] border border-[#DADADA] bg-white p-3 sm:gap-3 sm:p-4 lg:p-5"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <img
                src="/assets/app/business/integrations/icon-payments.svg"
                alt="Payments and QR Gateways"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 select-none sm:h-11 sm:w-11"
              />
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-bold leading-snug text-[#131B2E] md:text-[14px] lg:text-[16px]">
                  Payments &amp; QR Gateways
                </h3>
                <p className="text-[12px] font-normal leading-snug text-[#484556] lg:text-[13px]">
                  Pine Labs, UPI
                </p>
              </div>
            </div>
            <ConnectActionButton
              testId="connect-payments-btn"
              label="Payments and QR Gateways"
              onClick={() => setActiveModal("payments")}
            />
          </div>

          {/* ROW 2 COL 1: POS / BILLING */}
          <div
            data-testid="integration-card-pos"
            className="flex flex-col justify-between rounded-[12px] border border-[#DADADA] bg-white p-3 sm:p-4 lg:p-5"
          >
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <img
                  src="/assets/app/business/integrations/icon-pos.svg"
                  alt="POS / Billing"
                  width={44}
                  height={44}
                  className="h-10 w-10 shrink-0 select-none sm:h-11 sm:w-11"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <h3 className="text-[14.5px] font-bold leading-snug text-[#131B2E] md:text-[14px] lg:text-[16px]">
                      POS / Billing
                    </h3>
                    {posConnected && (
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#006C49]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-[12px] font-normal leading-snug text-[#484556] lg:text-[13px]">
                    Integrate POS and get insights
                  </p>
                </div>
              </div>

              {posConnected && (
                <span className="inline-flex h-[24px] shrink-0 items-center gap-1 rounded-full bg-[#ECFDF5] px-2 text-[11px] font-bold text-[#006C49] lg:px-2.5 lg:text-[11.5px]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                  Connected
                </span>
              )}
            </div>

            <div className="mt-4 flex justify-center md:mt-5">
              <button
                type="button"
                onClick={() => setActiveModal("pos")}
                data-testid="pos-view-statistics-btn"
                className="inline-flex h-[36px] cursor-pointer items-center justify-center rounded-[14px] border border-[#D5D5D5] bg-white px-5 text-[13px] font-semibold text-[#454545] transition-colors hover:bg-[#F7F7F9] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1"
              >
                View Statistics
              </button>
            </div>
          </div>

          {/* ROW 2 COL 2: ACCOUNTING & TALLY */}
          <div
            data-testid="integration-card-accounting"
            className="flex flex-col justify-center rounded-[12px] border border-[#DADADA] bg-white p-3 sm:p-4 lg:p-5"
          >
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <img
                  src="/assets/app/business/integrations/icon-accounting.svg"
                  alt="Accounting and Tally"
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 select-none sm:h-11 sm:w-11"
                />
                <div className="min-w-0">
                  <h3 className="text-[14.5px] font-bold leading-snug text-[#131B2E] md:text-[14px] lg:text-[16px]">
                    Accounting &amp; Tally
                  </h3>
                  <p className="text-[12px] font-normal leading-snug text-[#484556] lg:text-[13px]">
                    Revenue, overheads &amp; monthly
                  </p>
                </div>
              </div>
              <ConnectActionButton
                testId="connect-accounting-btn"
                label="Accounting and Tally"
                onClick={() => setActiveModal("accounting")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SWITCH META WORKSPACE DIALOG */}
      <Dialog
        open={activeModal === "switch"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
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
                    setSelectedWorkspaceId(ws.id);
                    setActiveModal(null);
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

      {/* ACCOUNT DETAILS MODAL (IG / FB) */}
      <Dialog
        open={activeModal === "account-ig" || activeModal === "account-fb"}
        onOpenChange={(open) => !open && setActiveModal(null)}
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

      {/* WHATSAPP SETUP MODAL */}
      <Dialog
        open={activeModal === "whatsapp"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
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

      {/* PAYMENTS & QR SETUP MODAL */}
      <Dialog
        open={activeModal === "payments"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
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
                onClick={() => setSelectedPaymentProvider(provider)}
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

      {/* POS / BILLING STATISTICS MODAL */}
      <Dialog
        open={activeModal === "pos"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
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

      {/* ACCOUNTING & TALLY SETUP MODAL */}
      <Dialog
        open={activeModal === "accounting"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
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
