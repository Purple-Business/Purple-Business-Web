jest.mock("lenis", () =>
  jest.fn(() => ({
    raf: jest.fn(),
    scrollTo: jest.fn(),
    destroy: jest.fn(),
  }))
);

import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AppRoutes } from "@/App";
import DashboardLayout from "@/layouts/DashboardLayout";
import BooksPage from "@/pages/BooksPage";
import BookReaderPage from "@/pages/BookReaderPage";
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

test("renders DashboardSectionPlaceholder inside DashboardLayout", async () => {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/tools"]}>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/tools" element={<DashboardSectionPlaceholder title="Tools" />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );
  });

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="desktop-dashboard-nav"]')).not.toBeNull();
  expect(container.textContent).toContain("Tools");
});

test("renders BooksPage and BookReaderPage cleanly", () => {
  act(() => {
    root.render(
      <MemoryRouter initialEntries={["/books"]}>
        <Routes>
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:slug" element={<BookReaderPage />} />
        </Routes>
      </MemoryRouter>
    );
  });

  expect(container.textContent).toContain("Books for small business owners");
  expect(container.querySelector('[data-testid="book-card-link"]')).not.toBeNull();

  act(() => {
    container.querySelector('[data-testid="book-card-link"]').click();
  });

  expect(container.querySelector('[data-testid="reader-letter"]')).not.toBeNull();
});

function PathObserver() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <>
      <span data-testid="current-pathname">{pathname}</span>
      <button type="button" data-testid="history-back" onClick={() => navigate(-1)}>Back</button>
      <button type="button" data-testid="history-forward" onClick={() => navigate(1)}>Forward</button>
    </>
  );
}

test("navigates sequentially across all four campaign onboarding screens and supports history back/forward", async () => {
  window.scrollTo = jest.fn();

  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/onboarding/campaign-parts"]}>
        <PathObserver />
        <AppRoutes />
      </MemoryRouter>
    );
  });

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/campaign-parts");
  expect(container.querySelector('[data-testid="campaign-parts-screen"]')).not.toBeNull();

  await act(async () => {
    container.querySelector('[data-testid="campaign-parts-continue"]').click();
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/how-ads-reach-people");
  expect(container.querySelector('[data-testid="how-ads-reach-people-screen"]')).not.toBeNull();

  await act(async () => {
    container.querySelector('[data-testid="how-ads-get-started"]').click();
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/campaign-party");
  expect(container.querySelector('[data-testid="campaign-party-screen"]')).not.toBeNull();

  await act(async () => {
    container.querySelector('[data-testid="campaign-party-get-started"]').click();
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/competitor-ad-search");
  expect(container.querySelector('[data-testid="competitor-ad-search-screen"]')).not.toBeNull();
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);

  await act(async () => {
    container.querySelector('[data-testid="history-back"]').click();
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/campaign-party");

  await act(async () => {
    container.querySelector('[data-testid="history-back"]').click();
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/how-ads-reach-people");

  await act(async () => {
    container.querySelector('[data-testid="history-forward"]').click();
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  expect(container.querySelector('[data-testid="current-pathname"]').textContent).toBe("/onboarding/campaign-party");
});

test("supports direct entry on each onboarding route", async () => {
  const routes = [
    ["/onboarding/campaign-parts", "campaign-parts-screen"],
    ["/onboarding/how-ads-reach-people", "how-ads-reach-people-screen"],
    ["/onboarding/campaign-party", "campaign-party-screen"],
    ["/onboarding/competitor-ad-search", "competitor-ad-search-screen"],
  ];

  for (const [path, testId] of routes) {
    await act(async () => {
      root.render(
        <MemoryRouter key={path} initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      );
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(container.querySelector(`[data-testid="${testId}"]`)).not.toBeNull();
  }
});
