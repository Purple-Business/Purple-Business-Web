import React, { useEffect, useLayoutEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";

const BRAND_ASSETS_BASE = `${process.env.PUBLIC_URL || ""}/assets/app/business/brand-details`;

const SECTION_LABEL_CLASS =
  "text-[13px] font-medium leading-snug text-[#666A73] sm:text-[13.5px]";
const SECTION_VALUE_CLASS =
  "mt-1 font-display text-[20px] font-bold leading-[1.25] tracking-[-0.015em] text-[#20212A] sm:text-[21px]";
const PLATFORM_CARD_CLASS =
  "group block aspect-square w-full cursor-pointer rounded-[12px] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1";

export const DEFAULT_BRAND_DETAILS = {
  name: "Kairo Sushi",
  logoSrc: `${BRAND_ASSETS_BASE}/brand-logo-card.svg`,
  logoHasCardFrame: true,
  colors: [
    { name: "Brand Red", hex: "#ED1B2A", bordered: false },
    { name: "Brand Black", hex: "#000000", bordered: false },
    { name: "Brand White", hex: "#FFFFFF", bordered: true },
  ],
  fonts: "Poppins, Heebo",
  platforms: [
    {
      id: "store",
      label: "Storefront",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-store.svg`,
      url: null,
    },
    {
      id: "website",
      label: "Website",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-website.svg`,
      url: null,
    },
    {
      id: "zomato",
      label: "Zomato",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-zomato.svg`,
      url: null,
    },
    {
      id: "swiggy",
      label: "Swiggy",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-swiggy.svg`,
      url: null,
    },
    {
      id: "justdial",
      label: "Justdial",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-justdial.svg`,
      url: null,
    },
  ],
};

function PlatformTile({ platform, brandName, onUnlinkedClick }) {
  const icon = (
    <img
      src={platform.iconSrc}
      alt={platform.label}
      width={60}
      height={60}
      className="block h-full w-full select-none object-contain"
    />
  );

  if (platform.url) {
    return (
      <a
        href={platform.url}
        target="_blank"
        rel="noopener noreferrer"
        data-testid={`brand-platform-${platform.id}`}
        aria-label={`Open ${brandName} on ${platform.label}`}
        title={platform.label}
        className={PLATFORM_CARD_CLASS}
      >
        {icon}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onUnlinkedClick(platform)}
      data-testid={`brand-platform-${platform.id}`}
      aria-label={`${platform.label} for ${brandName}`}
      title={platform.label}
      className={PLATFORM_CARD_CLASS}
    >
      {icon}
    </button>
  );
}

/**
 * Screen 09 – Brand Details Modal.
 * Responsive overlay modal on top of the Business Dashboard:
 * - Mobile (< 768px): bottom sheet with circular X close button above it.
 * - Tablet & Desktop (>= 768px): centered modal preserving vertical sections and brand assets.
 */
export default function BrandDetailsModal({
  open,
  onOpenChange,
  brandData = DEFAULT_BRAND_DETAILS,
}) {
  const brand = {
    ...DEFAULT_BRAND_DETAILS,
    ...brandData,
    colors:
      Array.isArray(brandData?.colors) && brandData.colors.length > 0
        ? brandData.colors
        : DEFAULT_BRAND_DETAILS.colors,
    platforms:
      Array.isArray(brandData?.platforms) && brandData.platforms.length > 0
        ? brandData.platforms
        : DEFAULT_BRAND_DETAILS.platforms,
  };

  // Prevent react-remove-scroll-bar from adding redundant margin-right when <html> retains its scrollbar gutter
  useLayoutEffect(() => {
    if (!open || typeof window === "undefined") return undefined;

    const beforeClientW = document.documentElement.clientWidth;
    const prevMarginRight = document.body.style.getPropertyValue("margin-right");
    const prevPriority = document.body.style.getPropertyPriority("margin-right");
    const htmlHasScrollbar = window.innerWidth > beforeClientW;

    const restoreBodyMarginRight = () => {
      if (prevMarginRight) {
        document.body.style.setProperty("margin-right", prevMarginRight, prevPriority);
      } else {
        document.body.style.removeProperty("margin-right");
      }
    };

    if (htmlHasScrollbar) {
      document.body.style.setProperty("margin-right", "0px", "important");
    }

    const rafId = window.requestAnimationFrame(() => {
      if (htmlHasScrollbar && document.documentElement.clientWidth > beforeClientW) {
        restoreBodyMarginRight();
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      restoreBodyMarginRight();
    };
  }, [open]);

  useEffect(() => {
    const lenis = typeof window !== "undefined" ? window.__lenis : null;
    if (!lenis || !open) return undefined;
    lenis.stop();
    return () => lenis.start();
  }, [open]);

  const handleUnlinkedPlatform = (platform) => {
    toast.info(`${platform.label} link is not connected yet for ${brand.name}.`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay
          data-testid="brand-details-overlay"
          className="pb-brand-details-overlay z-[60] bg-black/50 backdrop-blur-[1px]"
        />

        <DialogPrimitive.Content
          data-testid="brand-details-modal"
          data-lenis-prevent
          data-lenis-prevent-wheel
          className="pb-brand-details-modal fixed inset-x-0 bottom-0 z-[60] w-full tracking-normal focus:outline-none md:inset-x-auto md:bottom-auto md:left-1/2 md:top-[calc(50%+28px)] md:w-[calc(100vw-48px)] md:max-w-[500px] md:-translate-x-1/2 md:-translate-y-1/2 lg:max-w-[520px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200"
        >
          {/* Floating Circular Close Button Above the Modal */}
          <DialogClose asChild>
            <button
              type="button"
              data-testid="brand-details-close-btn"
              aria-label="Close brand details"
              className="absolute -top-[62px] left-1/2 -translate-x-1/2 cursor-pointer rounded-full transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
            >
              <img
                src={`${BRAND_ASSETS_BASE}/close-button.svg`}
                alt=""
                width={49}
                height={49}
                aria-hidden="true"
                className="block h-[49px] w-[49px] select-none"
              />
            </button>
          </DialogClose>

          {/* Outer Rounded Clip Container keeps all 4 corners curved even when scrollbar shows */}
          <div className="w-full overflow-hidden rounded-t-[20px] bg-white shadow-[0_-8px_36px_rgba(0,0,0,0.18)] md:rounded-[24px] md:shadow-[0_24px_64px_rgba(0,0,0,0.24)]">
            <div
              data-testid="brand-details-scroll-area"
              data-lenis-prevent
              data-lenis-prevent-wheel
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(32, 33, 42, 0.24) transparent",
              }}
              className="max-h-[calc(100dvh-84px)] w-full overflow-y-auto overscroll-contain px-6 pb-8 pt-7 md:max-h-[calc(100dvh-112px)] md:px-8 md:py-7"
            >
              <DialogTitle
                data-testid="brand-details-heading"
                className="font-display text-[25px] font-bold leading-[1.2] tracking-[-0.02em] text-[#20212A] sm:text-[27px] md:text-[28px]"
              >
                Brand details
              </DialogTitle>
              <DialogDescription className="sr-only">
                Brand identity details, logo, color palette, typography, and discovery platforms for {brand.name}.
              </DialogDescription>

              <div className="mt-6 space-y-5 md:mt-6 md:space-y-5">
                {/* SECTION 1: BUSINESS NAME */}
                <div data-testid="brand-section-name">
                  <p className={SECTION_LABEL_CLASS}>Business Name</p>
                  <p data-testid="brand-name-value" className={SECTION_VALUE_CLASS}>
                    {brand.name}
                  </p>
                </div>

                {/* SECTION 2: LOGO */}
                <div data-testid="brand-section-logo">
                  <p className={SECTION_LABEL_CLASS}>Logo</p>
                  <div className="mt-2.5">
                    {brand.logoHasCardFrame ? (
                      <img
                        src={brand.logoSrc}
                        alt={`${brand.name} logo`}
                        width={351}
                        height={123}
                        data-testid="brand-logo-img"
                        className="block h-auto w-full select-none"
                      />
                    ) : (
                      <div className="flex h-[123px] w-full items-center justify-center rounded-[12px] border border-[#E2E2E2] bg-white px-6 py-4">
                        <img
                          src={brand.logoSrc}
                          alt={`${brand.name} logo`}
                          data-testid="brand-logo-img"
                          className="max-h-[70px] w-auto select-none object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* SECTION 3: BRAND COLORS */}
                <div data-testid="brand-section-colors">
                  <p className={SECTION_LABEL_CLASS}>Brand Colors</p>
                  <div
                    className="mt-2.5 flex items-center gap-3"
                    role="list"
                    aria-label="Brand colors"
                  >
                    {brand.colors.map((color) => (
                      <span
                        key={color.hex}
                        role="listitem"
                        data-testid={`brand-color-${color.hex.replace("#", "").toLowerCase()}`}
                        title={`${color.name} (${color.hex})`}
                        aria-label={`${color.name} ${color.hex}`}
                        className={`h-[47px] w-[47px] shrink-0 rounded-full sm:h-[48px] sm:w-[48px] ${
                          color.bordered ? "border border-[#D6D6D6]" : ""
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* SECTION 4: BRAND FONTS */}
                <div data-testid="brand-section-fonts">
                  <p className={SECTION_LABEL_CLASS}>Brand Fonts</p>
                  <p data-testid="brand-fonts-value" className={SECTION_VALUE_CLASS}>
                    {brand.fonts}
                  </p>
                </div>

                {/* SECTION 5: BUSINESS DISCOVERY PLATFORMS */}
                <div data-testid="brand-section-platforms">
                  <p className={SECTION_LABEL_CLASS}>
                    Where can you find {brand.name}?
                  </p>
                  <div className="mt-2.5 grid grid-cols-5 gap-2.5 sm:gap-3.5">
                    {brand.platforms.map((platform) => (
                      <PlatformTile
                        key={platform.id}
                        platform={platform}
                        brandName={brand.name}
                        onUnlinkedClick={handleUnlinkedPlatform}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
