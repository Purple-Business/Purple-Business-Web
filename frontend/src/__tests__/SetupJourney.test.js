import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import SetupJourney from "@/portal/Welcome/sections/SetupJourney";
import QuestionnairePage from "@/pages/QuestionnairePage";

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

function clickButtonWithText(text) {
  const btn = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent.trim() === text || el.textContent.includes(text)
  );
  expect(btn).toBeTruthy();
  act(() => {
    btn.click();
  });
}

test("clicking Continue in SetupJourney opens /questionnaire and Back returns to /business", () => {
  act(() => {
    root.render(
      <MemoryRouter initialEntries={["/business"]}>
        <Routes>
          <Route path="/business" element={<SetupJourney />} />
          <Route path="/questionnaire" element={<QuestionnairePage />} />
        </Routes>
      </MemoryRouter>
    );
  });

  expect(container.querySelector('[data-testid="onboarding-milestone-4"]').getAttribute("data-status")).toBe("locked");

  const continueBtn = container.querySelector('[data-testid="onboarding-continue-button"]');
  expect(continueBtn).not.toBeNull();

  act(() => {
    continueBtn.click();
  });

  expect(container.textContent).toContain("Let's understand your");
  expect(container.textContent).toContain("Marketing & Sales");

  const backBtn = container.querySelector('button[aria-label="Back"]');
  act(() => {
    backBtn.click();
  });

  expect(container.querySelector('[data-testid="onboarding-continue-button"]')).not.toBeNull();
});

test("completing Marketing & Sales module unlocks step 4 on SetupJourney", () => {
  act(() => {
    root.render(
      <MemoryRouter initialEntries={["/business"]}>
        <Routes>
          <Route path="/business" element={<SetupJourney />} />
          <Route path="/questionnaire" element={<QuestionnairePage />} />
        </Routes>
      </MemoryRouter>
    );
  });

  act(() => {
    container.querySelector('[data-testid="onboarding-continue-button"]').click();
  });

  const marketingCard = Array.from(container.querySelectorAll("h3")).find(
    (el) => el.textContent.trim() === "Marketing & Sales"
  );
  act(() => {
    marketingCard.click();
  });

  clickButtonWithText("Next");
  clickButtonWithText("Next");
  clickButtonWithText("Complete & Save");

  expect(container.textContent).toContain("Done");

  act(() => {
    container.querySelector('button[aria-label="Back"]').click();
  });

  expect(container.querySelector('[data-testid="onboarding-milestone-4"]').getAttribute("data-status")).toBe("completed");
});
