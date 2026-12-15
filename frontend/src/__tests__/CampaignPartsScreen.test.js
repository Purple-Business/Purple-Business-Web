import { act } from "react";
import { createRoot } from "react-dom/client";
import CampaignPartsScreen from "@/components/onboarding/CampaignPartsScreen";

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

test("renders header, introduction, 5 campaign cards with numbered timeline, and pagination", () => {
  act(() => {
    root.render(<CampaignPartsScreen />);
  });

  expect(container.textContent).toContain("2. Parts of a Campaign");
  expect(container.textContent).toContain("Every campaign has");
  expect(container.textContent).toContain("5 simple parts");
  expect(container.textContent).toContain("Let's build it step by step.");

  const expectedCards = [
    ["1", "Goal", "What do you want to achieve?"],
    ["2", "Audience", "Who do you want to see your ad?"],
    ["3", "Ad", "What do you want to show?"],
    ["4", "Budget", "How much do you want to spend?"],
    ["5", "Results", "Check how your ad is performing."],
  ];

  expectedCards.forEach(([step, title, description]) => {
    const indicator = container.querySelector(`[data-testid="campaign-step-indicator-${step}"]`);
    const card = container.querySelector(`[data-testid="campaign-part-card-${step}"]`);
    expect(indicator).not.toBeNull();
    expect(indicator.textContent).toBe(step);
    expect(card).not.toBeNull();
    expect(card.textContent).toContain(title);
    expect(card.textContent).toContain(description);
  });

  const pagination = container.querySelector('[data-testid="campaign-parts-pagination"]');
  expect(pagination).not.toBeNull();
  expect(container.querySelector('[data-testid="campaign-parts-dot-1"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="campaign-parts-dot-2"]').getAttribute("data-active")).toBe("true");
  expect(container.querySelector('[data-testid="campaign-parts-dot-3"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="campaign-parts-dot-4"]').getAttribute("data-active")).toBe("false");

  const menuIcon = container.querySelector('[data-testid="campaign-parts-menu-icon"]');
  expect(menuIcon).not.toBeNull();
  expect(menuIcon.tagName).not.toBe("BUTTON");
});

test("invokes onBack and onContinue callbacks without altering standalone behavior when omitted", () => {
  const onBack = jest.fn();
  const onContinue = jest.fn();

  act(() => {
    root.render(<CampaignPartsScreen onBack={onBack} onContinue={onContinue} />);
  });

  act(() => {
    container.querySelector('[data-testid="campaign-parts-back"]').click();
    container.querySelector('[data-testid="campaign-parts-continue"]').click();
  });

  expect(onBack).toHaveBeenCalledTimes(1);
  expect(onContinue).toHaveBeenCalledTimes(1);

  act(() => {
    root.render(<CampaignPartsScreen />);
  });

  expect(() => {
    act(() => {
      container.querySelector('[data-testid="campaign-parts-back"]').click();
      container.querySelector('[data-testid="campaign-parts-continue"]').click();
    });
  }).not.toThrow();
});
