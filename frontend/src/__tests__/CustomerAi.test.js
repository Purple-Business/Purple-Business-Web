jest.mock("lenis", () =>
  jest.fn(() => ({
    raf: jest.fn(),
    scrollTo: jest.fn(),
    destroy: jest.fn(),
  }))
);

import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import CustomerAiPage from "@/pages/CustomerAiPage";
import { AppRoutes } from "@/App";
import {
  CUSTOMER_AI_STORAGE_KEY,
  CUSTOMER_AI_TEST_IDS,
} from "@/components/customer-ai/customerAiData";

let container;
let root;

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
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

function setNativeInputValue(element, value) {
  const prototype =
    element.tagName === "TEXTAREA"
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, "value").set;
  setter.call(element, value);
  element.dispatchEvent(new Event("input", { bubbles: true }));
  element.dispatchEvent(new Event("change", { bubbles: true }));
}

function getByTestId(id) {
  return (
    container.querySelector(`[data-testid="${id}"]`) ||
    document.body.querySelector(`[data-testid="${id}"]`)
  );
}

test("opens create modal on first visit, persists persona, and renders all 5 stages", () => {
  act(() => {
    root.render(
      <MemoryRouter>
        <CustomerAiPage />
      </MemoryRouter>
    );
  });

  expect(getByTestId(CUSTOMER_AI_TEST_IDS.createModal)).not.toBeNull();
  expect(getByTestId(CUSTOMER_AI_TEST_IDS.header)).not.toBeNull();
  expect(container.textContent).toContain("Monthly Customers");

  act(() => {
    getByTestId("customer-ai-avatar-option-aarav").click();
  });

  const nameInput = getByTestId(CUSTOMER_AI_TEST_IDS.createNameInput);
  act(() => {
    setNativeInputValue(nameInput, "Riya");
  });

  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.createContinueBtn).click();
  });

  expect(getByTestId(CUSTOMER_AI_TEST_IDS.createModal)).toBeNull();
  expect(getByTestId("customer-ai-persona-name").textContent).toBe("Riya");

  expect(container.textContent).toContain("Stage 1");
  expect(container.textContent).toContain("Stage 2");
  expect(container.textContent).toContain("Stage 3");
  expect(container.textContent).toContain("Stage 4");
  expect(container.textContent).toContain("Stage 5");
  expect(getByTestId("customer-ai-channel-instagram")).not.toBeNull();
  expect(getByTestId("customer-ai-channel-facebook")).not.toBeNull();
  expect(getByTestId("customer-ai-channel-meta")).not.toBeNull();

  const saved = JSON.parse(window.localStorage.getItem(CUSTOMER_AI_STORAGE_KEY));
  expect(saved.profile.name).toBe("Riya");
  expect(saved.profile.avatarId).toBe("aarav");
  expect(saved.profile.isCreated).toBe(true);
});

test("switches between Customer Experience and About Customer tabs", () => {
  window.localStorage.setItem(
    CUSTOMER_AI_STORAGE_KEY,
    JSON.stringify({ profile: { isCreated: true, name: "Maya" } })
  );

  act(() => {
    root.render(
      <MemoryRouter>
        <CustomerAiPage />
      </MemoryRouter>
    );
  });

  expect(getByTestId(CUSTOMER_AI_TEST_IDS.experienceTab)).not.toBeNull();

  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.tabAbout).click();
  });

  expect(getByTestId(CUSTOMER_AI_TEST_IDS.aboutTab)).not.toBeNull();
  expect(getByTestId("customer-ai-about-name").textContent).toBe("Maya");
  expect(getByTestId("customer-ai-about-location").textContent).toContain("Hyderabad");
});

test("edits target customers and saves a step improvement note using shared action modal", () => {
  window.localStorage.setItem(
    CUSTOMER_AI_STORAGE_KEY,
    JSON.stringify({ profile: { isCreated: true, name: "Maya" } })
  );

  act(() => {
    root.render(
      <MemoryRouter>
        <CustomerAiPage />
      </MemoryRouter>
    );
  });

  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.personaEditBtn).click();
  });
  expect(getByTestId(CUSTOMER_AI_TEST_IDS.actionModal)).not.toBeNull();

  act(() => {
    setNativeInputValue(
      getByTestId(CUSTOMER_AI_TEST_IDS.actionInput),
      "18–28 weekend sushi lovers in Jubilee Hills"
    );
  });
  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.actionSaveBtn).click();
  });

  expect(getByTestId("customer-ai-target-summary").textContent).toBe(
    "18–28 weekend sushi lovers in Jubilee Hills"
  );

  act(() => {
    getByTestId("customer-ai-step-action-step-01").click();
  });
  act(() => {
    setNativeInputValue(
      getByTestId(CUSTOMER_AI_TEST_IDS.actionInput),
      "Post 2 reels weekly with crunch sound"
    );
  });
  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.actionSaveBtn).click();
  });

  expect(getByTestId("customer-ai-step-note-step-01").textContent).toContain(
    "Post 2 reels weekly with crunch sound"
  );
});

test("opens chat modal and appends mocked persona reply", async () => {
  window.localStorage.setItem(
    CUSTOMER_AI_STORAGE_KEY,
    JSON.stringify({ profile: { isCreated: true, name: "Maya" } })
  );

  act(() => {
    root.render(
      <MemoryRouter>
        <CustomerAiPage />
      </MemoryRouter>
    );
  });

  act(() => {
    getByTestId(CUSTOMER_AI_TEST_IDS.chatCtaBtn).click();
  });
  expect(getByTestId(CUSTOMER_AI_TEST_IDS.chatModal)).not.toBeNull();

  act(() => {
    setNativeInputValue(
      getByTestId(CUSTOMER_AI_TEST_IDS.chatInput),
      "What bothered you during the wait?"
    );
  });

  await act(async () => {
    getByTestId(CUSTOMER_AI_TEST_IDS.chatSendBtn).click();
    await new Promise((resolve) => setTimeout(resolve, 20));
  });

  const messagesText = getByTestId(CUSTOMER_AI_TEST_IDS.chatMessages).textContent;
  expect(messagesText).toContain("What bothered you during the wait?");
  expect(messagesText).toContain("20-minute wait");
});

test("redirects /customer-ai to /customer inside DashboardLayout", async () => {
  window.localStorage.setItem(
    CUSTOMER_AI_STORAGE_KEY,
    JSON.stringify({ profile: { isCreated: true, name: "Maya" } })
  );

  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/customer-ai"]}>
        <AppRoutes />
      </MemoryRouter>
    );
  });

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(getByTestId(CUSTOMER_AI_TEST_IDS.page)).not.toBeNull();
  expect(getByTestId("desktop-dashboard-nav")).not.toBeNull();
  expect(
    getByTestId("nav-desktop-tab-customer").getAttribute("data-active")
  ).toBe("true");
});
