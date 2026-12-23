import { ShoppingBag } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatPrice } from "./data";

export function CatalogModals({
  viewAllOpen,
  onViewAllOpenChange,
  activeProduct,
  onCloseProduct,
  products,
  hasCustomItems,
  onNavigateQuestionnaire,
}) {
  return (
    <>
      <Dialog open={viewAllOpen} onOpenChange={onViewAllOpenChange}>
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
            onClick={onNavigateQuestionnaire}
            className="mt-1 flex h-10 w-full cursor-pointer items-center justify-center rounded-xl bg-[#5323E6] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#4419C9]"
          >
            Configure Products in Questionnaire
          </button>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(activeProduct)} onOpenChange={(open) => !open && onCloseProduct()}>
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
