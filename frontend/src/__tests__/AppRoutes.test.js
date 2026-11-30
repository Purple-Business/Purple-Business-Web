import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import DashboardLayout from "@/layouts/DashboardLayout";
import BusinessPage from "@/pages/BusinessPage";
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

test("renders BusinessPage inside DashboardLayout with brand details modal trigger", async () => {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={["/business"]}>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/business" element={<BusinessPage />} />
            <Route path="/customer" element={<DashboardSectionPlaceholder title="Customer" />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );
  });

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(container.querySelector('[data-testid="desktop-dashboard-nav"]')).not.toBeNull();
  expect(container.querySelector('[data-testid="business-hero-showcase"]')).not.toBeNull();
  expect(container.querySelector('[data-testid="google-profile-card"]') || container.textContent.includes("Kairo Sushi")).toBeTruthy();

  const trigger = container.querySelector('[data-testid="brand-details-trigger"]');
  await act(async () => {
    trigger.click();
    await new Promise((resolve) => setTimeout(resolve, 100));
  });

  expect(document.body.querySelector('[data-testid="brand-details-modal"]')).not.toBeNull();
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
