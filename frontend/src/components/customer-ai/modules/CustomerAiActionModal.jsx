import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CUSTOMER_AI_TEST_IDS } from "../customerAiData";

export default function CustomerAiActionModal({
  open,
  onOpenChange,
  title,
  description,
  label,
  placeholder,
  initialValue = "",
  onSave,
}) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (open) {
      setValue(initialValue);
    }
  }, [open, initialValue]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSave(trimmed);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid={CUSTOMER_AI_TEST_IDS.actionModal}
        className="w-[calc(100%-2rem)] max-w-[440px] rounded-[24px] border border-[#ECECF2] bg-white p-6 shadow-2xl"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-[20px] font-bold text-[#0B0812]">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-[13px] text-[#6B7080]">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div className="space-y-1.5">
            {label && (
              <label
                htmlFor="customer-ai-action-input"
                className="block text-[13px] font-semibold text-[#0B0812]"
              >
                {label}
              </label>
            )}
            <textarea
              id="customer-ai-action-input"
              rows={3}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={placeholder}
              data-testid={CUSTOMER_AI_TEST_IDS.actionInput}
              className="w-full resize-none rounded-[14px] border border-[#E2E4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#0B0812] placeholder:text-[#9CA3AF] outline-none focus:border-[#7C4DFF] focus:ring-2 focus:ring-[#7C4DFF]/20"
            />
          </div>

          <DialogFooter className="flex-row justify-end gap-2 sm:space-x-0">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-[40px] cursor-pointer rounded-[10px] border border-[#E2E4EB] bg-white px-4 text-[13.5px] font-semibold text-[#373A47] hover:bg-[#F5F5F8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!value.trim()}
              data-testid={CUSTOMER_AI_TEST_IDS.actionSaveBtn}
              className="h-[40px] cursor-pointer rounded-[10px] bg-[#1A1A1F] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
