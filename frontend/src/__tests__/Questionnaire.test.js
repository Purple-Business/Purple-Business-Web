import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import QuestionnairePage from "@/pages/QuestionnairePage";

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

function clickButtonWithText(text) {
  const btn = Array.from(container.querySelectorAll("button")).find(
    (el) => el.textContent.trim() === text || el.textContent.includes(text)
  );
  expect(btn).toBeTruthy();
  act(() => {
    btn.click();
  });
}

test("completes a questionnaire module flow and marks it Done on overview", () => {
  act(() => {
    root.render(
      <MemoryRouter>
        <QuestionnairePage />
      </MemoryRouter>
    );
  });

  expect(container.textContent).toContain("Business Basics");
  expect(container.textContent).toContain("Finance");

  const basicsCard = Array.from(container.querySelectorAll("h3")).find(
    (el) => el.textContent.trim() === "Business Basics"
  );
  act(() => {
    basicsCard.click();
  });

  expect(container.textContent).toContain("Step 1 of 4");

  const restaurantOption = Array.from(container.querySelectorAll("h4")).find(
    (el) => el.textContent.includes("Restaurant")
  );
  act(() => {
    restaurantOption.click();
  });

  clickButtonWithText("Next");
  expect(container.textContent).toContain("Step 2 of 4");

  clickButtonWithText("Next");
  expect(container.textContent).toContain("Step 3 of 4");

  clickButtonWithText("Next");
  expect(container.textContent).toContain("Step 4 of 4");

  clickButtonWithText("Complete & Save");
  expect(container.textContent).toContain("Done");
});

test("supports multi-select toggle and completion in Tools & Systems module", () => {
  act(() => {
    root.render(
      <MemoryRouter>
        <QuestionnairePage />
      </MemoryRouter>
    );
  });

  const toolsCard = Array.from(container.querySelectorAll("h3")).find(
    (el) => el.textContent.trim() === "Tools & Systems"
  );
  act(() => {
    toolsCard.click();
  });

  expect(container.textContent).toContain("8. Tools & Systems");

  const whatsappOption = Array.from(container.querySelectorAll("h4")).find(
    (el) => el.textContent.includes("WhatsApp Business")
  );
  act(() => {
    whatsappOption.click();
  });

  clickButtonWithText("Complete & Save");
  expect(container.textContent).toContain("Done");
});
