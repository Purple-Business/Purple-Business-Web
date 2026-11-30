import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BusinessHeroShowcase from "@/components/business/showcase/BusinessHeroShowcase";
import BusinessOnboardingProgress from "@/components/business/onboarding/BusinessOnboardingProgress";
import GoogleProfileCard from "@/components/business/google-profile/GoogleProfileCard";
import PurpleBusinessPageCard from "@/components/business/purple-page/PurpleBusinessPageCard";
import WhatYouSellSection from "@/components/business/catalog/WhatYouSellSection";
import BusinessIntegrationsSection from "@/components/business/integrations/BusinessIntegrationsSection";
import SearchAnalyticsSection from "@/components/business/analytics/SearchAnalyticsSection";

let container;
let root;

beforeEach(() => {
    window.localStorage.clear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => {
        root.unmount();
    });
    container.remove();
});

test("hero showcase triggers brand details callback when interactive", () => {
    const handleOpen = jest.fn();

    act(() => {
        root.render(
            <MemoryRouter>
                <BusinessHeroShowcase onOpenBrandDetails={handleOpen} />
            </MemoryRouter>
        );
    });

    act(() => {
        container.querySelector('[data-testid="brand-details-trigger"]').click();
        container.querySelector('[data-testid="brand-details-storefront-trigger"]').click();
    });

    expect(handleOpen).toHaveBeenCalledTimes(2);
});

test("onboarding progress displays 4 steps and navigates to /questionnaire on Continue", () => {
    act(() => {
        root.render(
            <MemoryRouter initialEntries={["/business"]}>
                <Routes>
                    <Route path="/business" element={<BusinessOnboardingProgress />} />
                    <Route path="/questionnaire" element={<div data-testid="questionnaire-dest">Questionnaire</div>} />
                </Routes>
            </MemoryRouter>
        );
    });

    expect(container.querySelectorAll('[data-testid^="onboarding-milestone-"]')).toHaveLength(4);
    expect(container.querySelector('[data-testid="onboarding-milestone-3"]').getAttribute("data-status")).toBe("completed");
    expect(container.querySelector('[data-testid="onboarding-milestone-4"]').getAttribute("data-status")).toBe("locked");

    act(() => {
        container.querySelector('[data-testid="onboarding-continue-button"]').click();
    });

    expect(container.querySelector('[data-testid="questionnaire-dest"]')).not.toBeNull();
});

test("google profile card updates optimization score and persists AI preferences", () => {
    act(() => {
        root.render(<GoogleProfileCard />);
    });

    const optimizeBtn = Array.from(container.querySelectorAll("button")).find((b) =>
        b.textContent.includes("Optimize Google Profile")
    );
    expect(container.textContent).toContain("21%");

    act(() => {
        optimizeBtn.click();
    });

    const firstChecklistBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
        b.textContent.includes("Confirm daily mall food court hours")
    );
    act(() => {
        firstChecklistBtn.click();
    });

    expect(container.textContent).toContain("39%");

    const autoReplySwitch = container.querySelector('[aria-label="AI Auto-reply to reviews within 24 hours"]');
    act(() => {
        autoReplySwitch.click();
    });

    const saved = JSON.parse(window.localStorage.getItem("purple_business_gbp_ai_settings"));
    expect(saved.autoReply).toBe(true);
});

test("purple page card, what you sell, integrations, and analytics render key widgets", () => {
    act(() => {
        root.render(
            <MemoryRouter>
                <PurpleBusinessPageCard />
                <WhatYouSellSection />
                <BusinessIntegrationsSection />
                <SearchAnalyticsSection />
            </MemoryRouter>
        );
    });

    expect(container.querySelector('[data-testid="purple-page-url"]').textContent).toContain("purplebusiness.in/kairosushi");
    expect(container.querySelector('[data-testid="product-card-crunchy-tempura-maki"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="meta-account-ig"]').textContent).toContain("@kairosushihyd");
    expect(container.querySelector('[data-testid="gsc-impressions-value"]').textContent).toBe("42,800");
    expect(container.querySelector('[data-testid="ga4-stream-id"]').textContent).toContain("G-8X94W9271");

    act(() => {
        container.querySelector('[data-testid="meta-switch-btn"]').click();
    });

    const popupWorkspaceBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
        b.textContent.includes("Jubilee Pop-up")
    );
    act(() => {
        popupWorkspaceBtn.click();
    });

    expect(container.querySelector('[data-testid="meta-account-ig"]').textContent).toContain("@kairosushijubilee");
});
