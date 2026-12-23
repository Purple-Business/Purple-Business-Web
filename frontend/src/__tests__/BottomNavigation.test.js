import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BottomNavigation from "@/components/navigation/BottomNavigation";
import DashboardSectionPlaceholder from "@/components/navigation/DashboardSectionPlaceholder";

let container;
let root;

beforeEach(() => {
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

function renderNavAt(initialPath) {
    act(() => {
        root.render(
            <MemoryRouter initialEntries={[initialPath]}>
                <BottomNavigation />
                <Routes>
                    <Route path="/business" element={<div data-testid="route-business">Business Page</div>} />
                    <Route path="/customer" element={<DashboardSectionPlaceholder title="Customer" />} />
                    <Route path="/plan" element={<DashboardSectionPlaceholder title="Plan" />} />
                    <Route path="/ads" element={<DashboardSectionPlaceholder title="Ads" />} />
                    <Route path="/tools" element={<DashboardSectionPlaceholder title="Tools" />} />
                </Routes>
            </MemoryRouter>
        );
    });
}

test("marks active dashboard tab based on current route and navigates on click", () => {
    renderNavAt("/business");

    const businessDesktop = container.querySelector('[data-testid="nav-desktop-tab-business"]');
    const customerDesktop = container.querySelector('[data-testid="nav-desktop-tab-customer"]');

    expect(businessDesktop.getAttribute("data-active")).toBe("true");
    expect(businessDesktop.getAttribute("aria-current")).toBe("page");
    expect(customerDesktop.getAttribute("data-active")).toBe("false");

    act(() => {
        customerDesktop.click();
    });

    expect(customerDesktop.getAttribute("data-active")).toBe("true");
    expect(businessDesktop.getAttribute("data-active")).toBe("false");
    expect(container.querySelector('[data-testid="placeholder-section-customer"]')).not.toBeNull();
});

test("returns to /business from placeholder sections", () => {
    renderNavAt("/ads");

    expect(container.querySelector('[data-testid="nav-mobile-tab-ads"]').getAttribute("data-active")).toBe("true");

    const backButton = container.querySelector('[data-testid="placeholder-back-to-business"]');
    act(() => {
        backButton.click();
    });

    expect(container.querySelector('[data-testid="route-business"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="nav-desktop-tab-business"]').getAttribute("data-active")).toBe("true");
});
