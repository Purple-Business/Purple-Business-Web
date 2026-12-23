import { CUSTOMER_AI_BRAND_LOGOS, CUSTOMER_AI_TEST_IDS } from "../customerAiData";

export default function CustomerAiHeader({
  title = "Grow your customers",
  purpleLogoSrc = CUSTOMER_AI_BRAND_LOGOS.purpleLogoSrc,
  purpleLogoAlt = CUSTOMER_AI_BRAND_LOGOS.purpleLogoAlt,
  merchantLogoSrc = CUSTOMER_AI_BRAND_LOGOS.merchantLogoSrc,
  merchantName = CUSTOMER_AI_BRAND_LOGOS.merchantName,
}) {
  return (
    <header data-testid={CUSTOMER_AI_TEST_IDS.header} className="w-full pt-4 pb-5">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 pb-6 sm:gap-6">
        <img
          src={purpleLogoSrc}
          alt={purpleLogoAlt}
          data-testid="customer-ai-purple-logo"
          className="h-8 w-auto justify-self-end object-contain select-none sm:h-10"
        />
        <div aria-hidden="true" className="h-9 w-px bg-[#E2E2E2] sm:h-11" />
        <img
          src={merchantLogoSrc}
          alt={merchantName}
          data-testid="customer-ai-merchant-logo"
          className="h-8 w-auto justify-self-start object-contain select-none sm:h-10"
        />
      </div>

      <h1
        data-testid={CUSTOMER_AI_TEST_IDS.title}
        className="font-display text-[26px] font-bold leading-[1.2] tracking-[-0.025em] text-[#0B0812] sm:text-[32px]"
      >
        {title}
      </h1>
    </header>
  );
}
