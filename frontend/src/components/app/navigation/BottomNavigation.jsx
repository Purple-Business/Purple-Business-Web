import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Exact stroked vector icons extracted from Figma "Bottom navigation.svg".
 * Colored via `currentColor` so active (#5D38FF) and inactive (#20212A) states
 * adapt dynamically with React Router navigation.
 */
function NavIcon({ id, className = "h-[19px] w-[19px]" }) {
  switch (id) {
    case "business":
      return (
        <svg viewBox="43 24.5 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M55.5 42.4993V35.8327C55.5 35.6117 55.4122 35.3997 55.2559 35.2434C55.0996 35.0871 54.8877 34.9993 54.6667 34.9993H51.3333C51.1123 34.9993 50.9004 35.0871 50.7441 35.2434C50.5878 35.3997 50.5 35.6117 50.5 35.8327V42.4993M45.5 33.3331C45.4999 33.0906 45.5528 32.8511 45.6548 32.6312C45.7569 32.4113 45.9057 32.2162 46.0908 32.0597L51.9242 27.0597C52.225 26.8055 52.6061 26.666 53 26.666C53.3939 26.666 53.775 26.8055 54.0758 27.0597L59.9092 32.0597C60.0943 32.2162 60.2431 32.4113 60.3452 32.6312C60.4472 32.8511 60.5001 33.0906 60.5 33.3331V40.8331C60.5 41.2751 60.3244 41.699 60.0118 42.0116C59.6993 42.3242 59.2754 42.4997 58.8333 42.4997H47.1667C46.7246 42.4997 46.3007 42.3242 45.9882 42.0116C45.6756 41.699 45.5 41.2751 45.5 40.8331V33.3331Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "customer":
      return (
        <svg viewBox="121 24 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M134.334 41.5V39.8333C134.334 38.9493 133.982 38.1014 133.357 37.4763C132.732 36.8512 131.884 36.5 131 36.5H126C125.115 36.5 124.268 36.8512 123.642 37.4763C123.017 38.1014 122.666 38.9493 122.666 39.8333V41.5M134.334 26.6066C135.048 26.7919 135.682 27.2093 136.133 27.7933C136.585 28.3773 136.831 29.0948 136.831 29.8333C136.831 30.5717 136.585 31.2892 136.133 31.8732C135.682 32.4572 135.048 32.8746 134.334 33.0599M139.334 41.4999V39.8332C139.333 39.0947 139.088 38.3772 138.635 37.7935C138.183 37.2098 137.549 36.7929 136.834 36.6082M131.833 29.8333C131.833 31.6743 130.341 33.1667 128.5 33.1667C126.659 33.1667 125.166 31.6743 125.166 29.8333C125.166 27.9924 126.659 26.5 128.5 26.5C130.341 26.5 131.833 27.9924 131.833 29.8333Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "plan":
      return (
        <svg viewBox="191 25 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M193.5 27.5V42.5H208.5M195.5 39.5L199.5 35.5L202.5 37.5L208.5 30.5M208.5 35.5V30.5H203.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ads":
      return (
        <svg viewBox="260 25 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M265 36.6667C265 38.8304 265.702 40.9357 267 42.6667C267.265 43.0203 267.66 43.2541 268.098 43.3166C268.535 43.3791 268.98 43.2652 269.333 43C269.687 42.7348 269.921 42.34 269.983 41.9024C270.046 41.4648 269.932 41.0203 269.667 40.6667C268.801 39.5127 268.333 38.1091 268.333 36.6667M266.667 30V36.6667M269.167 30C271.701 30.0653 274.178 29.2396 276.167 27.6667C276.29 27.5738 276.438 27.5173 276.592 27.5034C276.746 27.4895 276.901 27.5188 277.039 27.588C277.178 27.6572 277.294 27.7636 277.376 27.8952C277.457 28.0269 277.5 28.1786 277.5 28.3333V38.3333C277.5 38.4881 277.457 38.6398 277.376 38.7714C277.294 38.9031 277.178 39.0095 277.039 39.0787C276.901 39.1479 276.746 39.1772 276.592 39.1633C276.438 39.1494 276.29 39.0929 276.167 39C274.178 37.4271 271.701 36.6014 269.167 36.6667H264.167C263.725 36.6667 263.301 36.4911 262.988 36.1785C262.676 35.866 262.5 35.442 262.5 35V31.6667C262.5 31.2246 262.676 30.8007 262.988 30.4882C263.301 30.1756 263.725 30 264.167 30H269.167Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tools":
    default:
      return (
        <svg viewBox="332 25 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M335.333 27.5H339.5C339.96 27.5 340.333 27.8731 340.333 28.3333V32.5C340.333 32.9602 339.96 33.3333 339.5 33.3333H335.333C334.873 33.3333 334.5 32.9602 334.5 32.5V28.3333C334.5 27.8731 334.873 27.5 335.333 27.5ZM344.5 27.5H348.667C349.127 27.5 349.5 27.8731 349.5 28.3333V32.5C349.5 32.9602 349.127 33.3333 348.667 33.3333H344.5C344.04 33.3333 343.667 32.9602 343.667 32.5V28.3333C343.667 27.8731 344.04 27.5 344.5 27.5ZM344.5 36.6667H348.667C349.127 36.6667 349.5 37.0398 349.5 37.5V41.6667C349.5 42.1269 349.127 42.5 348.667 42.5H344.5C344.04 42.5 343.667 42.1269 343.667 41.6667V37.5C343.667 37.0398 344.04 36.6667 344.5 36.6667ZM335.333 36.6667H339.5C339.96 36.6667 340.333 37.0398 340.333 37.5V41.6667C340.333 42.1269 339.96 42.5 339.5 42.5H335.333C334.873 42.5 334.5 42.1269 334.5 41.6667V37.5C334.5 37.0398 334.873 36.6667 335.333 36.6667Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export const DASHBOARD_NAV_ITEMS = [
  { id: "business", label: "Business", to: "/business" },
  { id: "customer", label: "Customer", to: "/customer" },
  { id: "plan", label: "Plan", to: "/plan" },
  { id: "ads", label: "Ads", to: "/ads" },
  { id: "tools", label: "Tools", to: "/tools" },
];

function getActiveNavId(pathname) {
  const match = DASHBOARD_NAV_ITEMS.find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`)
  );
  return match?.id || "business";
}

/**
 * Screen 08 – Purple Business Main Navigation.
 * - Mobile (< 768px): fixed floating pill dock at the bottom of the viewport with safe-area padding.
 * - Tablet & Desktop (>= 768px): sticky top horizontal rounded pill bar preserving the 5 Figma tabs.
 */
export default function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const activeId = getActiveNavId(location.pathname);

  const handleSelect = (item) => {
    if (location.pathname !== item.to) {
      navigate(item.to);
    }
  };

  return (
    <>
      {/* TABLET & DESKTOP (>= 768px): Sticky Horizontal Dashboard Pill Bar */}
      <nav
        aria-label="Dashboard main navigation"
        data-testid="desktop-dashboard-nav"
        className="sticky top-0 z-40 hidden border-b border-[#E5E7EB]/60 bg-[#F7F7F8]/90 py-3 backdrop-blur-md md:block"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-12 xl:px-16">
          <div className="mx-auto grid w-full max-w-[700px] grid-cols-5 items-center gap-1.5 rounded-[26px] border border-[#ECECEF] bg-white p-1.5 shadow-[0_6px_18px_rgba(37,35,49,0.08)] lg:max-w-[820px]">
            {DASHBOARD_NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  aria-current={isActive ? "page" : undefined}
                  data-testid={`nav-desktop-tab-${item.id}`}
                  data-active={isActive ? "true" : "false"}
                  className={cn(
                    "flex h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[20px] px-3 text-[13.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF] lg:text-[14px]",
                    isActive
                      ? "bg-[#F6F6F6] font-bold text-[#5D38FF]"
                      : "text-[#7D7D7D] hover:bg-[#FAFAFC] hover:text-[#20212A]"
                  )}
                >
                  <NavIcon
                    id={item.id}
                    className={cn(
                      "h-[18px] w-[18px] shrink-0 transition-colors",
                      isActive ? "text-[#5D38FF]" : "text-[#20212A]"
                    )}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* MOBILE (< 768px): Fixed Floating Bottom Pill Navigation Bar */}
      <nav
        aria-label="Mobile dashboard bottom navigation"
        data-testid="mobile-bottom-nav"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-[#F7F7F8] via-[#F7F7F8]/90 to-transparent px-3 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="pointer-events-auto mx-auto grid h-[61px] w-full max-w-[400px] grid-cols-5 items-center rounded-[26px] border border-[#F0F0F2] bg-white p-1 shadow-[0_6px_18px_rgba(37,35,49,0.094)]">
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                aria-current={isActive ? "page" : undefined}
                data-testid={`nav-mobile-tab-${item.id}`}
                data-active={isActive ? "true" : "false"}
                className={cn(
                  "flex h-[53px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[22px] px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D38FF]",
                  isActive ? "bg-[#F6F6F6]" : "bg-transparent hover:bg-[#FAFAFB]"
                )}
              >
                <NavIcon
                  id={item.id}
                  className={cn(
                    "h-[19px] w-[19px] shrink-0 transition-colors",
                    isActive ? "text-[#5D38FF]" : "text-[#20212A]"
                  )}
                />
                <span
                  className={cn(
                    "text-[11px] leading-none tracking-normal transition-colors",
                    isActive
                      ? "font-semibold text-[#5D38FF]"
                      : "font-medium text-[#7D7D7D]"
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
