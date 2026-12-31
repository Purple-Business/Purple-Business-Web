import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import OnboardingPage from "@/pages/OnboardingPage";
import { Nav } from "@/components/site/Nav";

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

function enterValue(testId, value) {
  const input = container.querySelector(`[data-testid="${testId}"]`);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function click(testId) {
  act(() => {
    container.querySelector(`[data-testid="${testId}"]`).click();
  });
}

test("completes mobile, business, Google listing, and location onboarding", () => {
  act(() => {
    root.render(
      <MemoryRouter initialEntries={["/onboarding"]}>
        <Routes>
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/business" element={<div data-testid="business-dashboard">Business dashboard</div>} />
        </Routes>
      </MemoryRouter>
    );
  });

  click("onboarding-start");
  enterValue("signup-mobile", "9876543210");
  click("send-otp");
  expect(container.textContent).toContain("Verify your phone");

  enterValue("signup-otp", "1234");
  click("verify-otp");
  enterValue("signup-business-name", "Kairo Sushi");
  click("business-continue");

  // Journey A: business already has a Google Business Profile.
  expect(container.textContent).toContain("Connect your Google Business with Purple");
  click("google-business-kairo-sushi");
  click("google-continue");
  expect(container.textContent).toContain("Do you manage this business");
  click("google-manage-yes");
  click("google-manage-continue");
  expect(container.textContent).toContain("Connect your Google Account");
  click("connect-google");
  expect(container.textContent).toContain("Choose your business location");
  click("google-location-continue");
  expect(container.textContent).toContain("Check your business status");
  click("google-status-continue");

  enterValue("signup-location", "GSM Mall, Hyderabad");
  click("location-continue");

  expect(container.textContent).toContain("You're all set.");
  expect(JSON.parse(window.localStorage.getItem("purple_business_signup"))).toMatchObject({
    businessName: "Kairo Sushi",
    selectedBusiness: "Kairo Sushi",
    googleConnected: true,
    location: "GSM Mall, Hyderabad",
    completed: true,
  });
  expect(window.localStorage.getItem("purple_business_google_status")).toBe("connected");

  click("onboarding-restart");
  expect(container.querySelector('[data-testid="onboarding-start"]')).not.toBeNull();
  expect(container.textContent).not.toContain("You're all set.");
  expect(JSON.parse(window.localStorage.getItem("purple_business_signup"))).toMatchObject({
    businessName: "",
    selectedBusiness: "",
    location: "",
    completed: false,
  });
  expect(window.localStorage.getItem("purple_business_google_status")).toBeNull();
});

test("validates the mobile number and exposes the demo OTP", () => {
  act(() => {
    root.render(
      <MemoryRouter>
        <OnboardingPage />
      </MemoryRouter>
    );
  });

  click("onboarding-start");
  click("send-otp");
  expect(container.querySelector('[role="alert"]').textContent).toContain("valid mobile number");

  enterValue("signup-mobile", "9876543210");
  click("send-otp");
  enterValue("signup-otp", "0000");
  click("verify-otp");
  expect(container.querySelector('[role="alert"]').textContent).toContain("Enter 1234");
});

test("the Become a Purple Business navigation call to action opens onboarding", () => {
  act(() => {
    root.render(
      <MemoryRouter initialEntries={["/"]}>
        <Nav />
        <Routes>
          <Route path="/" element={<div />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
        </Routes>
      </MemoryRouter>
    );
  });

  click("nav-cta-become");
  expect(container.querySelector('[data-testid="onboarding-start"]')).not.toBeNull();
});
