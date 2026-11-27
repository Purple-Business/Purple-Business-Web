import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  PackagePlus,
  ShoppingBag,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const SAMPLE_PRODUCTS = [
  {
    id: "crunchy-tempura-maki",
    name: "Crunchy Tempura Maki",
    price: 349,
    currency: "₹",
    image: "/assets/app/business/catalog/product-1.jpg",
    category: "Sample Showcase Item",
    description:
      "Sample menu item imported from the Kairo Sushi Figma design until product catalog sync is connected.",
    isSample: true,
  },
];

function formatPrice(item) {
  if (typeof item.price === "string") return item.price;
  if (typeof item.price === "number") {
    return `${item.currency || "₹"}${item.price}`;
  }
  return "";
}

/**
 * Screen 05 – What You Sell (Products & Services Carousel Section).
 * Configurable horizontal product carousel reusing the extracted Figma product image,
 * with honest sample-data disclosure and an empty catalog slot when no backend data exists.
 */
export default function WhatYouSellSection({
  items,
  onSelectProduct,
  onViewAll,
}) {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  const hasCustomItems = Array.isArray(items) && items.length > 0;
  const products = hasCustomItems ? items : SAMPLE_PRODUCTS;
  const showEmptyCatalogSlot = !hasCustomItems || products.length === 1;
  const useScrollTrackOnDesktop =
    products.length + (showEmptyCatalogSlot ? 1 : 0) > 2;

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [viewAllOpen, setViewAllOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);

  const syncScrollControls = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncScrollControls();
    window.addEventListener("resize", syncScrollControls);
    return () => window.removeEventListener("resize", syncScrollControls);
  }, [products.length, showEmptyCatalogSlot]);

  const scrollCarousel = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleViewAllClick = () => {
    if (typeof onViewAll === "function") {
      onViewAll(products);
      return;
    }
    setViewAllOpen(true);
  };

  const handleProductClick = (item) => {
    if (typeof onSelectProduct === "function") {
      onSelectProduct(item);
      return;
    }
    setActiveProduct(item);
  };

  return (
    <>
      <section
        aria-label="What you sell"
        data-testid="what-you-sell-section"
        className="w-full text-[#2B2B2B] tracking-normal"
      >
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[20px] font-bold leading-tight text-[#2B2B2B] sm:text-[22px] lg:text-[24px]">
            What you sell
          </h2>

          <div className="flex items-center gap-3">
            {(canScrollLeft || canScrollRight) && (
              <div className="hidden items-center gap-1.5 md:flex">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Scroll products left"
                  data-testid="what-you-sell-prev"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#2B2B2B] transition-colors hover:bg-[#F7F7F9] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  disabled={!canScrollRight}
                  aria-label="Scroll products right"
                  data-testid="what-you-sell-next"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E3E3E3] bg-white text-[#2B2B2B] transition-colors hover:bg-[#F7F7F9] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleViewAllClick}
              data-testid="what-you-sell-view-all"
              className="cursor-pointer text-[14px] font-semibold text-[#5323E6] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-2 sm:text-[15px]"
            >
              View all items
            </button>
          </div>
        </div>

        {/* HORIZONTAL PRODUCT CAROUSEL */}
        <div
          ref={trackRef}
          onScroll={syncScrollControls}
          data-testid="what-you-sell-carousel"
          className="mt-3.5 flex gap-3.5 overflow-x-auto pb-1 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-4 md:gap-4"
        >
          {products.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleProductClick(item)}
              data-testid={`product-card-${item.id}`}
              className={`group flex min-h-[103px] w-[86%] max-w-[342px] shrink-0 cursor-pointer items-center gap-3.5 rounded-[12px] border border-[#E3E3E3] bg-white p-3 text-left transition-colors hover:border-[#C7D2FE] hover:bg-[#FCFCFF] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1 sm:p-3.5 md:max-w-none ${
                useScrollTrackOnDesktop
                  ? "md:w-[360px] lg:w-[380px]"
                  : "md:min-w-[342px] md:flex-1"
              }`}
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[8px] bg-[#EAEDFF] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <img
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="h-full w-full select-none object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-[15.5px] font-semibold leading-[1.3] text-[#131B2E] sm:text-[16px]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[19px] font-bold leading-tight tabular-nums text-[#131B2E] sm:text-[20px]">
                  {formatPrice(item)}
                </p>
              </div>
            </button>
          ))}

          {/* Honest Empty Next-Item Slot when no extra catalog products exist */}
          {showEmptyCatalogSlot && (
            <button
              type="button"
              onClick={() => navigate("/questionnaire")}
              data-testid="product-empty-slot-card"
              className={`flex min-h-[103px] w-[86%] max-w-[342px] shrink-0 cursor-pointer items-center gap-3.5 rounded-[12px] border border-[#E3E3E3] bg-white p-3 text-left transition-colors hover:border-[#C7D2FE] hover:bg-[#FAF9FE] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5323E6] focus-visible:ring-offset-1 sm:p-3.5 md:max-w-none ${
                useScrollTrackOnDesktop
                  ? "md:w-[360px] lg:w-[380px]"
                  : "md:min-w-[342px] md:flex-1"
              }`}
            >
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[8px] bg-[#F4F2FC] shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <PackagePlus className="h-6 w-6 text-[#5323E6]" strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[14.5px] font-semibold leading-[1.3] text-[#131B2E] sm:text-[15px]">
                  More products coming soon
                </p>
                <p className="mt-1 line-clamp-2 text-[12.5px] font-normal leading-snug text-[#5C6375]">
                  Add your top products or services in Questionnaire
                </p>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* VIEW ALL ITEMS DIALOG */}
      <Dialog open={viewAllOpen} onOpenChange={setViewAllOpen}>
        <DialogContent className="max-w-md rounded-2xl bg-white tracking-normal">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <DialogTitle className="flex items-center gap-2 text-[19px] font-bold text-[#131B2E]">
                <ShoppingBag className="h-4 w-4 text-[#5323E6]" />
                All Products &amp; Services
              </DialogTitle>
              <span className="rounded-full bg-[#F1EDFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#5323E6]">
                {hasCustomItems ? `${products.length} items` : "Sample Catalog"}
              </span>
            </div>
            <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
              {hasCustomItems
                ? "Configured business catalog items."
                : "Only the sample Figma item is shown right now. Connect your catalog API or enter your top products in the Questionnaire."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2.5">
            {products.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-[#E3E3E3] bg-white p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold text-[#131B2E]">
                    {item.name}
                  </p>
                  {item.category && (
                    <p className="text-[11.5px] font-medium text-[#5C6375]">
                      {item.category}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-[15px] font-bold tabular-nums text-[#131B2E]">
                  {formatPrice(item)}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setViewAllOpen(false);
              navigate("/questionnaire");
            }}
            className="mt-1 flex h-10 w-full cursor-pointer items-center justify-center rounded-xl bg-[#5323E6] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#4419C9]"
          >
            Configure Products in Questionnaire
          </button>
        </DialogContent>
      </Dialog>

      {/* PRODUCT DETAIL MODAL */}
      <Dialog
        open={Boolean(activeProduct)}
        onOpenChange={(open) => !open && setActiveProduct(null)}
      >
        <DialogContent className="max-w-sm rounded-2xl bg-white tracking-normal">
          {activeProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-[18px] font-bold text-[#131B2E]">
                  {activeProduct.name}
                </DialogTitle>
                <DialogDescription className="text-[13px] font-normal text-[#5C6375]">
                  {activeProduct.category || "Product Detail"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <div className="aspect-[294/160] w-full overflow-hidden rounded-xl bg-[#EAEDFF]">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-[#5C6375]">
                    Listed Price
                  </span>
                  <span className="text-[18px] font-bold tabular-nums text-[#131B2E]">
                    {formatPrice(activeProduct)}
                  </span>
                </div>
                {activeProduct.description && (
                  <p className="rounded-xl bg-[#F8FAFC] p-3 text-[12.5px] font-normal leading-relaxed text-[#484556]">
                    {activeProduct.description}
                  </p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
