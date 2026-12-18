import { Pencil, Send } from "lucide-react";
import { CUSTOMER_AI_TEST_IDS } from "../customerAiData";

export default function CustomerAiPersonaCard({
  profile,
  avatar,
  onEditTarget,
  onOpenChat,
}) {
  return (
    <section
      aria-label="Customer AI persona"
      data-testid={CUSTOMER_AI_TEST_IDS.personaCard}
      className="rounded-[26px] bg-white p-4 shadow-[0_10px_32px_rgba(37,35,49,0.07)] sm:p-6"
    >
      <div className="flex flex-col items-center">
        <div className="flex h-[180px] w-[180px] items-center justify-center overflow-hidden rounded-full bg-[#F4F1FF] ring-4 ring-[#F4F1FF] sm:h-[200px] sm:w-[200px]">
          <img
            src={avatar.imageSrc}
            alt={avatar.alt}
            data-testid="customer-ai-persona-avatar"
            className="h-full w-full object-cover select-none"
          />
        </div>

        <p
          data-testid="customer-ai-persona-name"
          className="mt-3 text-[13px] font-semibold text-[#5D38FF]"
        >
          {profile.name}
        </p>

        <div className="mt-3 flex w-full items-center justify-between gap-3 rounded-[16px] border border-[#EFEFF3] bg-[#FAFAFC] px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[#7B7F8C]">
              Your target customers
            </p>
            <p
              data-testid="customer-ai-target-summary"
              className="mt-0.5 text-[15px] font-bold leading-snug text-[#0B0812] sm:text-[16px]"
            >
              {profile.targetSummary}
            </p>
          </div>
          <button
            type="button"
            onClick={onEditTarget}
            data-testid={CUSTOMER_AI_TEST_IDS.personaEditBtn}
            aria-label="Edit target customers"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#20212A] transition-colors hover:bg-[#ECECF2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF]"
          >
            <Pencil className="h-4 w-4 stroke-[2]" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenChat}
          data-testid={CUSTOMER_AI_TEST_IDS.chatCtaBtn}
          className="mt-4 inline-flex h-[48px] w-full max-w-[320px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111114] px-6 text-[14.5px] font-semibold text-white shadow-sm transition-transform hover:bg-black active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF] focus-visible:ring-offset-2"
        >
          <Send className="h-4 w-4 stroke-[2.2]" />
          <span>Chat with potential Customer</span>
        </button>
      </div>
    </section>
  );
}
