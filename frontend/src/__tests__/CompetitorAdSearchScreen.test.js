import { act } from "react";
import { createRoot } from "react-dom/client";
import CompetitorAdSearchScreen from "@/components/competitor-ads/CompetitorAdSearchScreen";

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

function setSearch(value) {
  const input = container.querySelector('[data-testid="competitor-search-input"]');
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function setSelect(testId, value) {
  const select = container.querySelector(`[data-testid="${testId}"]`);
  const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
  act(() => {
    setter.call(select, value);
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

function click(testId) {
  act(() => {
    container.querySelector(`[data-testid="${testId}"]`).click();
  });
}

test("renders header, initial search query, 4 grid cards, 3 list cards, and dynamic count", () => {
  act(() => {
    root.render(<CompetitorAdSearchScreen />);
  });

  expect(container.textContent).toContain("Competitor Ad Search");
  expect(container.textContent).toContain("Discover winning ad creatives from your competitors.");
  expect(container.querySelector('[data-testid="competitor-search-input"]').value).toBe("trademark protection");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("4 ad creatives found");

  ["trademarkia-1", "legalzoom-1", "brandshield-1", "rocket-lawyer-1"].forEach((id) => {
    expect(container.querySelector(`[data-testid="ad-grid-card-${id}"]`)).not.toBeNull();
    expect(container.querySelector(`[data-testid="ad-placeholder-${id}"]`)).not.toBeNull();
    expect(container.querySelector(`[data-testid="ad-menu-icon-${id}"]`).tagName).not.toBe("BUTTON");
  });

  ["the-man-company-1", "bombay-shirt-company-1", "ustraa-1"].forEach((id) => {
    expect(container.querySelector(`[data-testid="ad-list-card-${id}"]`)).not.toBeNull();
    expect(container.querySelector(`[data-testid="ad-placeholder-${id}"]`)).not.toBeNull();
  });
});

test("supports clearing search, filtering by keyword, and displaying empty state", () => {
  act(() => {
    root.render(<CompetitorAdSearchScreen />);
  });

  click("competitor-search-clear");
  expect(container.querySelector('[data-testid="competitor-search-input"]').value).toBe("");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("7 ad creatives found");

  setSearch("ustraa");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("1 ad creative found");
  expect(container.querySelector('[data-testid="ad-list-card-ustraa-1"]')).not.toBeNull();
  expect(container.querySelector('[data-testid="competitor-ad-grid"]')).toBeNull();

  setSearch("no-such-advertiser-xyz");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("0 ad creatives found");
  expect(container.querySelector('[data-testid="competitor-empty-state"]')).not.toBeNull();
});

test("applies Industry, Ad Format, Platform filters, updates active filter count, and sorts", () => {
  act(() => {
    root.render(<CompetitorAdSearchScreen />);
  });

  click("competitor-search-clear");
  click("filter-pill-industry");
  click("industry-option-Personal Care");

  expect(container.querySelector('[data-testid="active-filter-count"]').textContent).toBe("1");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("2 ad creatives found");

  click("filter-pill-platform");
  click("platform-option-Meta");
  expect(container.querySelector('[data-testid="active-filter-count"]').textContent).toBe("2");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("1 ad creative found");

  click("filter-pill-all");
  click("clear-all-filters");
  expect(container.querySelector('[data-testid="active-filter-count"]')).toBeNull();
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("7 ad creatives found");

  setSelect("sort-select", "az");
  const firstGridCard = container.querySelector('[data-testid="competitor-ad-grid"] article');
  const firstListCard = container.querySelector('[data-testid="competitor-ad-list"] article');
  expect(firstGridCard.textContent).toContain("BrandShield");
  expect(firstListCard.textContent).toContain("Bombay Shirt Company");

  click("filter-pill-format");
  click("format-option-Search ad");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("3 ad creatives found");
});

test("supports bookmarking, viewing bookmarked ads, empty bookmark state, and returning to all ads", () => {
  act(() => {
    root.render(<CompetitorAdSearchScreen />);
  });

  click("header-bookmarks-toggle");
  expect(container.querySelector('[data-testid="competitor-empty-state"]')).not.toBeNull();
  expect(container.textContent).toContain("No bookmarked ads yet");

  click("empty-show-all-ads");
  expect(container.querySelector('[data-testid="ad-grid-card-legalzoom-1"]')).not.toBeNull();

  click("bookmark-button-legalzoom-1");
  expect(container.querySelector('[data-testid="header-bookmarks-count"]').textContent).toBe("1");

  click("header-bookmarks-toggle");
  expect(container.querySelector('[data-testid="results-count"]').textContent).toBe("1 ad creative found");
  expect(container.querySelector('[data-testid="ad-grid-card-legalzoom-1"]')).not.toBeNull();

  click("bookmark-button-legalzoom-1");
  expect(container.querySelector('[data-testid="competitor-empty-state"]')).not.toBeNull();
});
