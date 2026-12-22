import { useState } from "react";
import { ArrowLeft, ChevronDown, Clock, MoreVertical } from "lucide-react";

const AUTOPAY_DETAILS = [
  { label: "Start date", value: "16 Jul 2025" },
  { label: "End date", value: "16 Jul 2055" },
  { label: "Frequency", value: "As presented" },
  { label: "Debit on", value: "As and when required, till 16 Jul 2055" },
];

/**
 * UPI Autopay approval screen with approve/decline actions and the autopay
 * request details card.
 */
export default function AutopayApprovalScreen({
  amount = 1999,
  onApprove,
  onDecline,
  onBack,
}) {
  const [detailsOpen, setDetailsOpen] = useState(true);

  const handleApprove = () => {
    if (typeof onApprove === "function") {
      onApprove();
    }
  };

  const handleDecline = () => {
    if (typeof onDecline === "function") {
      onDecline();
    }
  };

  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    }
  };

  return (
    <main className="flex min-h-[100dvh] w-full justify-center bg-white sm:bg-[#F3F4F6] sm:px-4 sm:py-6">
      <section
        aria-labelledby="autopay-approval-heading"
        data-testid="autopay-approval-screen"
        className="flex min-h-[100dvh] w-full flex-col bg-white px-5 pt-[max(1rem,calc(env(safe-area-inset-top)+0.75rem))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:min-h-[820px] sm:max-w-[430px] sm:rounded-[28px] sm:shadow-[0_20px_70px_rgba(15,23,42,0.10)]"
      >
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            data-testid="autopay-back"
            aria-label="Go back"
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-[#111827] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center text-[#111827]"
          >
            <MoreVertical className="h-5 w-5" strokeWidth={2.1} />
          </span>
        </header>

        <div className="mt-1 flex flex-col items-center text-center">
          <span
            aria-hidden="true"
            data-testid="autopay-avatar"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1652E] font-display text-[26px] font-semibold leading-none text-white"
          >
            I
          </span>
          <h1
            id="autopay-approval-heading"
            className="mt-3 font-display text-[17px] font-bold tracking-[-0.01em] text-[#111827]"
          >
            To PURPLE BUSINESS
          </h1>
          <p className="mt-0.5 text-[12px] font-medium text-[#6B7280]">
            As presented Autopay
          </p>
          <p
            data-testid="autopay-amount"
            className="mt-3 font-display text-[34px] font-bold leading-none tracking-[-0.02em] text-[#111827]"
          >
            ₹ {amount}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            data-testid="autopay-approve"
            onClick={handleApprove}
            className="min-h-[46px] rounded-full bg-[#1A73E8] px-6 py-3 font-display text-[14px] font-bold text-white transition-colors hover:bg-[#155FC4] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:ring-offset-2"
          >
            Approve Autopay
          </button>
          <button
            type="button"
            data-testid="autopay-decline"
            onClick={handleDecline}
            className="min-h-[46px] rounded-full border border-[#D1D5DB] bg-white px-6 py-3 font-display text-[14px] font-bold text-[#1A73E8] transition-colors hover:bg-[#F8FAFF] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:ring-offset-2"
          >
            Decline
          </button>
        </div>

        <div className="mt-6 rounded-[16px] border border-[#E5E7EB] bg-white text-left">
          <button
            type="button"
            data-testid="autopay-details-toggle"
            aria-expanded={detailsOpen}
            onClick={() => setDetailsOpen((open) => !open)}
            className="flex w-full items-start justify-between gap-3 rounded-[16px] px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#6B7280]"
                strokeWidth={2}
              />
              <span>
                <span className="block font-display text-[14px] font-bold text-[#111827]">
                  Autopay request
                </span>
                <span className="mt-0.5 block text-[12px] font-bold text-[#374151]">
                  Expires on Tomorrow, 12:41 am
                </span>
              </span>
            </span>
            <ChevronDown
              className={`mt-0.5 h-4 w-4 shrink-0 text-[#6B7280] transition-transform ${
                detailsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {detailsOpen && (
            <dl
              data-testid="autopay-details"
              className="grid grid-cols-2 gap-x-6 gap-y-3.5 border-t border-[#E5E7EB] px-4 py-3.5"
            >
              {AUTOPAY_DETAILS.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-[13px] font-medium text-[#374151]">{label}</dt>
                  <dd className="mt-0.5 font-display text-[13px] font-bold leading-snug text-[#111827]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <p className="mt-5 text-center text-[11.5px] font-bold leading-snug text-[#111827]">
          Payments may take up to 3 working days to
          <br />
          be reflected in your account
        </p>

        <div className="mt-4 text-center">
          <p className="text-[10px] font-medium text-[#6B7280]">Powered by</p>
          <p className="mt-0.5 font-display text-[13px] font-extrabold tracking-tight text-[#111827]">
            <span className="italic">UPI</span>
            <span className="ml-0.5 text-[9px] font-bold tracking-[0.08em]">
              AUTOPAY
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}
