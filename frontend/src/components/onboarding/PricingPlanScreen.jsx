import { useState } from "react";
import {
  ArrowRight,
  AtSign,
  BadgeCheck,
  Check,
  ImagePlus,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const PLANS = [
  {
    id: "professional",
    name: "Professional",
    monthly: 1999,
    recommended: true,
    tagline: "Content, website & business growth",
    description:
      "Everything in Starter, plus an SEO-optimized website, Business Assistant and Google Growth",
    credits: "200 credits/month",
  },
  {
    id: "starter",
    name: "Starter",
    monthly: 999,
    recommended: false,
    tagline: "Your everyday content tools",
    description: "30 days of content & posting · Video Agent Maya",
    credits: "60 credits/month",
  },
];

const FEATURES = [
  { id: "social", text: "Plan and publish your social content", Icon: AtSign },
  { id: "videos", text: "Create videos with Video Agent", Icon: MessageCircle },
  {
    id: "website",
    text: "Add website and business growth tools with Professional",
    Icon: ImagePlus,
  },
];

const inr = (value) => `₹ ${value.toLocaleString("en-IN")}`;

function PaymentChip({ children }) {
  return (
    <span className="flex h-9 min-w-[52px] items-center justify-center rounded-[7px] border border-[#E5E7EB] bg-white px-2">
      {children}
    </span>
  );
}

/**
 * Mobile pricing plan screen with monthly/yearly billing, plan selection,
 * subscribe and free continue actions, and payment method badges.
 */
export default function PricingPlanScreen({ onSubscribe, onContinueFree }) {
  const [billing, setBilling] = useState("monthly");
  const [selectedId, setSelectedId] = useState("professional");

  const selectedPlan = PLANS.find((plan) => plan.id === selectedId) || PLANS[0];
  const total =
    billing === "monthly" ? selectedPlan.monthly : selectedPlan.monthly * 12;
  const totalSuffix = billing === "monthly" ? "/mo" : "/yr";

  const handleSubscribe = () => {
    if (typeof onSubscribe === "function") {
      onSubscribe({ plan: selectedPlan.id, billing });
    }
  };

  const handleContinueFree = () => {
    if (typeof onContinueFree === "function") {
      onContinueFree();
    }
  };

  return (
    <main className="flex min-h-[100dvh] w-full justify-center bg-white sm:bg-[#F3F4F6] sm:px-4 sm:py-6">
      <section
        aria-labelledby="pricing-plan-heading"
        data-testid="pricing-plan-screen"
        className="flex min-h-[100dvh] w-full flex-col bg-white px-5 pt-[max(1.5rem,calc(env(safe-area-inset-top)+1rem))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:min-h-0 sm:max-w-[430px] sm:rounded-[28px] sm:shadow-[0_20px_70px_rgba(15,23,42,0.10)]"
      >
        <div className="flex flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#F4F4F6]"
          >
            <Sparkles className="h-7 w-7 text-[#111827]" strokeWidth={1.8} />
          </span>
          <h1
            id="pricing-plan-heading"
            className="mt-4 font-display text-[25px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111827]"
          >
            More customers for Purple
          </h1>
        </div>

        <ul
          aria-label="Plan features"
          className="mt-5 space-y-3 text-left"
        >
          {FEATURES.map(({ id, text, Icon }) => (
            <li
              key={id}
              data-testid={`pricing-feature-${id}`}
              className="flex items-start gap-3 text-[13.5px] leading-snug text-[#374151]"
            >
              <Icon
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#374151]"
                strokeWidth={2}
              />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-center">
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex rounded-[14px] border border-[#E5E7EB] bg-white p-1"
          >
            {[
              ["monthly", "Monthly"],
              ["yearly", "Yearly"],
            ].map(([value, label]) => {
              const isActive = billing === value;
              return (
                <button
                  key={value}
                  type="button"
                  data-testid={`pricing-billing-${value}`}
                  aria-pressed={isActive}
                  onClick={() => setBilling(value)}
                  className={`min-h-[36px] rounded-[10px] px-6 font-display text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] ${
                    isActive
                      ? "bg-[#111827] text-white"
                      : "text-[#4B5563] hover:text-[#111827]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 space-y-4 text-left" role="radiogroup" aria-label="Plans">
          {PLANS.map((plan) => {
            const selected = selectedId === plan.id;
            const amount = billing === "monthly" ? plan.monthly : plan.monthly * 12;
            const suffix = billing === "monthly" ? "/mo" : "/yr";
            return (
              <button
                key={plan.id}
                type="button"
                role="radio"
                aria-checked={selected}
                data-testid={`pricing-plan-${plan.id}`}
                onClick={() => setSelectedId(plan.id)}
                className={`relative block w-full rounded-[18px] border-2 bg-white p-4 pr-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] ${
                  selected
                    ? "border-[#111827]"
                    : "border-[#ECECF1] hover:border-[#D1D5DB]"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-2.5 right-4 rounded-full bg-[#111827] px-3 py-[3px] text-[8.5px] font-bold uppercase tracking-[0.14em] text-white">
                    Recommended
                  </span>
                )}
                <span className="flex items-start justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        selected
                          ? "border-[#111827] bg-[#111827] text-white"
                          : "border-[#D1D5DB] bg-white"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                    <span className="font-display text-[16px] font-bold tracking-[-0.01em] text-[#111827]">
                      {plan.name}
                    </span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-display text-[17px] font-bold text-[#111827]">
                    {inr(amount)}
                    <span className="ml-0.5 text-[11px] font-semibold text-[#6B7280]">
                      {suffix}
                    </span>
                  </span>
                </span>
                <span className="mt-2.5 block text-[13px] font-bold leading-snug text-[#111827]">
                  {plan.tagline}
                </span>
                <span className="mt-1 block text-[12.5px] leading-snug text-[#6B7280]">
                  {plan.description}
                </span>
                <span className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-[11.5px] font-bold ${
                      plan.id === "professional"
                        ? "bg-[#F1ECFB] text-[#5B3FD6]"
                        : "text-[#111827]"
                    }`}
                  >
                    {plan.credits}
                  </span>
                </span>
                {plan.id === "professional" && billing === "monthly" && (
                  <span className="mt-2 block text-[11px] font-semibold text-[#6846E8]">
                    ₹0 today · Then {inr(plan.monthly)}/mo
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p
          data-testid="pricing-total"
          className="mt-4 text-center font-display text-[17px] font-bold text-[#111827]"
        >
          {inr(total)}
          <span className="ml-0.5 text-[11px] font-semibold text-[#6B7280]">
            {totalSuffix}
          </span>
        </p>

        <button
          type="button"
          data-testid="pricing-subscribe"
          onClick={handleSubscribe}
          className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#111827] px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-white transition-colors hover:bg-[#1E222B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] focus-visible:ring-offset-2"
        >
          Subscribe to Purple
          <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
        </button>
        <button
          type="button"
          data-testid="pricing-continue-free"
          onClick={handleContinueFree}
          className="mt-3 flex min-h-[52px] w-full items-center justify-center rounded-[14px] border border-[#D1D5DB] bg-white px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-[#111827] transition-colors hover:bg-[#F9FAFB] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] focus-visible:ring-offset-2"
        >
          Continue for free
        </button>

        <p className="mt-4 text-center text-[11px] text-[#6B7280]">
          Billed {billing}. Cancel anytime from settings.
        </p>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-[10.5px] text-[#6B7280]">
          <button type="button" className="underline underline-offset-2 hover:text-[#111827]">
            Terms of Use
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" className="underline underline-offset-2 hover:text-[#111827]">
            Privacy Policy
          </button>
          <span aria-hidden="true">·</span>
          <button type="button" className="underline underline-offset-2 hover:text-[#111827]">
            Restore purchases
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-1.5">
          <BadgeCheck className="h-5 w-5 text-[#0BA05A]" strokeWidth={2.2} />
          <span className="text-[13px] font-medium text-[#374151]">
            Secure Payment
          </span>
        </div>

        <div
          aria-label="Accepted payment methods"
          className="mt-3 flex flex-col items-center gap-2"
        >
          <div className="flex items-center justify-center gap-1.5">
            <PaymentChip>
              <span className="text-[12px] font-semibold text-[#5F6368]">
                <span className="font-bold text-[#4285F4]">G</span> Pay
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="text-[10.5px] font-bold text-[#5F259F]">PhonePe</span>
            </PaymentChip>
            <PaymentChip>
              <span className="text-[11px] font-extrabold">
                <span className="text-[#00BAF2]">Pay</span>
                <span className="text-[#20336B]">tm</span>
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="text-[10.5px] font-extrabold italic text-[#E23D3D]">
                Mobikwik
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="text-[10.5px] font-semibold text-[#111827]">Apple Pay</span>
            </PaymentChip>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <PaymentChip>
              <span className="text-[11px] font-extrabold tracking-tight text-[#111827]">
                CRED
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="rounded-[3px] bg-[#1F72CD] px-1.5 py-0.5 text-[9.5px] font-extrabold tracking-tight text-white">
                AMEX
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="text-[13px] font-extrabold italic tracking-tight text-[#1A1F71]">
                VISA
              </span>
            </PaymentChip>
            <PaymentChip>
              <span className="relative flex h-4 w-7" aria-hidden="true">
                <span className="absolute left-0 h-4 w-4 rounded-full bg-[#EB001B]" />
                <span className="absolute right-0 h-4 w-4 rounded-full bg-[#F79E1B] opacity-90" />
              </span>
            </PaymentChip>
          </div>
        </div>
      </section>
    </main>
  );
}
