import { act } from "react";
import { createRoot } from "react-dom/client";
import HowAdsReachPeopleScreen from "@/components/onboarding/HowAdsReachPeopleScreen";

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

test("renders heading, funnel illustration, 5 pagination dots with 4th active, and Get Started button", () => {
  act(() => {
    root.render(<HowAdsReachPeopleScreen />);
  });

  const heading = container.querySelector("#how-ads-reach-people-heading");
  expect(heading).not.toBeNull();
  expect(heading.textContent).toContain("How Ads");
  expect(heading.textContent).toContain("Reach People");

  const img = container.querySelector('[data-testid="campaign-funnel-illustration"]');
  expect(img).not.toBeNull();
  expect(img.getAttribute("src")).toContain("/assets/app/onboarding/campaign-funnel.png");
  expect(img.getAttribute("alt")).toContain("Impression");
  expect(img.getAttribute("alt")).toContain("Click");
  expect(img.getAttribute("alt")).toContain("Visit");
  expect(img.getAttribute("alt")).toContain("Conversion");

  const pagination = container.querySelector('[data-testid="how-ads-pagination"]');
  expect(pagination).not.toBeNull();
  expect(container.querySelector('[data-testid="how-ads-dot-1"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="how-ads-dot-2"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="how-ads-dot-3"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="how-ads-dot-4"]').getAttribute("data-active")).toBe("true");
  expect(container.querySelector('[data-testid="how-ads-dot-5"]').getAttribute("data-active")).toBe("false");

  const cta = container.querySelector('[data-testid="how-ads-get-started"]');
  expect(cta).not.toBeNull();
  expect(cta.textContent).toBe("Get Started");
});

test("invokes onGetStarted callback when Get Started is clicked and handles omitted callback safely", () => {
  const onGetStarted = jest.fn();

  act(() => {
    root.render(<HowAdsReachPeopleScreen onGetStarted={onGetStarted} />);
  });

  act(() => {
    container.querySelector('[data-testid="how-ads-get-started"]').click();
  });

  expect(onGetStarted).toHaveBeenCalledTimes(1);

  act(() => {
    root.render(<HowAdsReachPeopleScreen />);
  });

  expect(() => {
    act(() => {
      container.querySelector('[data-testid="how-ads-get-started"]').click();
    });
  }).not.toThrow();
});
