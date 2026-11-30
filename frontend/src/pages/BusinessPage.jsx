import { Suspense, lazy, useState } from "react";

const BusinessHeroShowcase = lazy(() => import("@/components/business/showcase/BusinessHeroShowcase"));
const BusinessOnboardingProgress = lazy(() => import("@/components/business/onboarding/BusinessOnboardingProgress"));
const GoogleProfileCard = lazy(() => import("@/components/business/google-profile/GoogleProfileCard"));
const PurpleBusinessPageCard = lazy(() => import("@/components/business/purple-page/PurpleBusinessPageCard"));
const WhatYouSellSection = lazy(() => import("@/components/business/catalog/WhatYouSellSection"));
const BusinessIntegrationsSection = lazy(() => import("@/components/business/integrations/BusinessIntegrationsSection"));
const SearchAnalyticsSection = lazy(() => import("@/components/business/analytics/SearchAnalyticsSection"));
const BrandDetailsModal = lazy(() => import("@/components/business/brand-details/BrandDetailsModal"));

export default function BusinessPage() {
  const [brandModalOpen, setBrandModalOpen] = useState(false);

  return (
    <>
      <BusinessHeroShowcase onOpenBrandDetails={() => setBrandModalOpen(true)} />
      <BusinessOnboardingProgress />
      <section
        aria-label="Business channels, offerings, and integrations dashboard"
        className="mx-auto w-full max-w-[1440px] space-y-6 px-4 sm:px-6 md:space-y-8 md:px-10 lg:px-12 xl:px-16"
      >
        <GoogleProfileCard />
        <PurpleBusinessPageCard />
        <WhatYouSellSection />
        <BusinessIntegrationsSection />
        <SearchAnalyticsSection />
      </section>
      <Suspense fallback={null}>
        <BrandDetailsModal open={brandModalOpen} onOpenChange={setBrandModalOpen} />
      </Suspense>
    </>
  );
}
