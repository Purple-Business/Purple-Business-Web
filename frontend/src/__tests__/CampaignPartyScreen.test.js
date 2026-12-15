import { act } from "react";
import { createRoot } from "react-dom/client";
import CampaignPartyScreen from "@/components/onboarding/CampaignPartyScreen";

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

test("renders heading, subtitle, party illustration, 4 cards, and 5 pagination dots with 4th active", () => {
  act(() => {
    root.render(<CampaignPartyScreen />);
  });

  const heading = container.querySelector("#campaign-party-heading");
  expect(heading).not.toBeNull();
  expect(heading.textContent).toContain("Think of it like");
  expect(heading.textContent).toContain("throwing a party 🎉");
  expect(container.textContent).toContain("A campaign is your big plan to reach people.");

  const img = container.querySelector('[data-testid="party-celebration-illustration"]');
  expect(img).not.toBeNull();
  expect(img.getAttribute("src")).toContain("/assets/app/onboarding/party-celebration.png");
  expect(img.getAttribute("width")).toBe("1672");
  expect(img.getAttribute("height")).toBe("941");
  expect(img.getAttribute("alt")).toBeTruthy();

  const expectedCards = [
    ["goal", "You choose the goal", "What do you want from your party?"],
    ["audience", "You invite the right people", "We show your ad to the right audience."],
    ["budget", "You set the budget", "Decide how much you want to spend."],
    ["results", "You measure the results", "See how many came & what happened."],
  ];

  expectedCards.forEach(([id, title, description]) => {
    const card = container.querySelector(`[data-testid="party-card-${id}"]`);
    expect(card).not.toBeNull();
    expect(card.textContent).toContain(title);
    expect(card.textContent).toContain(description);
  });

  expect(container.querySelector('[data-testid="campaign-party-pagination"]')).not.toBeNull();
  expect(container.querySelector('[data-testid="campaign-party-dot-1"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="campaign-party-dot-2"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="campaign-party-dot-3"]').getAttribute("data-active")).toBe("false");
  expect(container.querySelector('[data-testid="campaign-party-dot-4"]').getAttribute("data-active")).toBe("true");
  expect(container.querySelector('[data-testid="campaign-party-dot-5"]').getAttribute("data-active")).toBe("false");

  const cta = container.querySelector('[data-testid="campaign-party-get-started"]');
  expect(cta).not.toBeNull();
  expect(cta.textContent).toBe("Get Started");
});

test("invokes onGetStarted callback on click and handles omitted callback safely", () => {
  const onGetStarted = jest.fn();

  act(() => {
    root.render(<CampaignPartyScreen onGetStarted={onGetStarted} />);
  });

  act(() => {
    container.querySelector('[data-testid="campaign-party-get-started"]').click();
  });

  expect(onGetStarted).toHaveBeenCalledTimes(1);

  act(() => {
    root.render(<CampaignPartyScreen />);
  });

  expect(() => {
    act(() => {
      container.querySelector('[data-testid="campaign-party-get-started"]').click();
    });
  }).not.toThrow();
});
