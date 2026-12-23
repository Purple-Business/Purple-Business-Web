import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { IntegrationsModals } from "./IntegrationsModals";
import { DEFAULT_META_WORKSPACES } from "./data";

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

function IntegrationTile({
  testId,
  iconSrc,
  iconAlt,
  title,
  subtitle,
  connectTestId,
  connectLabel,
  onConnect,
  className = "flex items-center justify-between gap-2 rounded-[12px] border border-[#DADADA] bg-white p-3 sm:gap-3 sm:p-4 lg:p-5",
}) {
  return (
    <div data-testid={testId} className={className}>
      <div className="flex items-center justify-between gap-2 w-full sm:gap-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img
            src={iconSrc}
            alt={iconAlt}
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 select-none sm:h-11 sm:w-11"
          />
          <div className="min-w-0">
            <h3 className="text-[14.5px] font-bold leading-snug text-[#131B2E] md:text-[14px] lg:text-[16px]">
              {title}
            </h3>
            <p className="text-[12px] font-normal leading-snug text-[#484556] lg:text-[13px]">
              {subtitle}
            </p>
          </div>
        </div>
        <ConnectActionButton
          testId={connectTestId}
          label={connectLabel}
          onClick={onConnect}
        />
      </div>
    </div>
  );
}

export default function BusinessIntegrationsSection({
  workspaces = DEFAULT_META_WORKSPACES,
  posConnected = true,
}) {
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(
    workspaces[0]?.id || "ws-kairo-main"
  );
  const [activeModal, setActiveModal] = useState(null);
  const [selectedPaymentProvider, setSelectedPaymentProvider] = useState("Pine Labs");

  const activeWorkspace =
    workspaces.find((w) => w.id === selectedWorkspaceId) || workspaces[0];

  return (
    <>
      <section
        aria-label="Business integrations and connected platforms"
        data-testid="business-integrations-section"
        className="w-full tracking-normal text-[#131B2E]"
      >
        <div
          data-testid="meta-business-hero-card"
          className="w-full rounded-[12px] border border-[#ECECEC] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-5 md:rounded-[16px] md:p-6 lg:p-7"
        >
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

          <div className="mt-3.5 rounded-[8px] border border-[#E4E4E4] bg-white px-3.5 py-2.5 sm:mt-4 md:grid md:grid-cols-2 md:divide-x md:divide-[#ECECEC] md:px-0 md:py-0">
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

        <div
          data-testid="integrations-grid"
          className="mt-3.5 grid grid-cols-1 gap-3.5 md:mt-4 md:grid-cols-2 md:gap-4 lg:mt-5 lg:gap-5"
        >
          <IntegrationTile
            testId="integration-card-whatsapp"
            iconSrc="/assets/app/business/integrations/icon-whatsapp.svg"
            iconAlt="WhatsApp Business"
            title="WhatsApp Business"
            subtitle="Customer chats, order updates"
            connectTestId="connect-whatsapp-btn"
            connectLabel="WhatsApp Business"
            onConnect={() => setActiveModal("whatsapp")}
            className="flex items-center justify-between gap-2 rounded-[12px] border border-[#E1E1E1] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:gap-3 sm:p-4 lg:p-5"
          />

          <IntegrationTile
            testId="integration-card-payments"
            iconSrc="/assets/app/business/integrations/icon-payments.svg"
            iconAlt="Payments and QR Gateways"
            title="Payments & QR Gateways"
            subtitle="Pine Labs, UPI"
            connectTestId="connect-payments-btn"
            connectLabel="Payments and QR Gateways"
            onConnect={() => setActiveModal("payments")}
          />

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

          <IntegrationTile
            testId="integration-card-accounting"
            iconSrc="/assets/app/business/integrations/icon-accounting.svg"
            iconAlt="Accounting and Tally"
            title="Accounting & Tally"
            subtitle="Revenue, overheads & monthly"
            connectTestId="connect-accounting-btn"
            connectLabel="Accounting and Tally"
            onConnect={() => setActiveModal("accounting")}
            className="flex flex-col justify-center rounded-[12px] border border-[#DADADA] bg-white p-3 sm:p-4 lg:p-5"
          />
        </div>
      </section>

      <IntegrationsModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        workspaces={workspaces}
        activeWorkspace={activeWorkspace}
        onSelectWorkspace={setSelectedWorkspaceId}
        selectedPaymentProvider={selectedPaymentProvider}
        onSelectPaymentProvider={setSelectedPaymentProvider}
      />
    </>
  );
}
