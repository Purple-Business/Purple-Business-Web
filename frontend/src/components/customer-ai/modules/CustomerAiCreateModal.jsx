import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { CUSTOMER_AI_AVATARS, CUSTOMER_AI_TEST_IDS } from "../customerAiData";

export default function CustomerAiCreateModal({
  open,
  onOpenChange,
  initialName = "",
  initialAvatarId = "maya",
  onSubmit,
}) {
  const [name, setName] = useState(initialName);
  const [selectedAvatarId, setSelectedAvatarId] = useState(initialAvatarId);

  useEffect(() => {
    if (open) {
      setName(initialName);
      setSelectedAvatarId(initialAvatarId);
    }
  }, [open, initialName, initialAvatarId]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSubmit({ name: trimmed, avatarId: selectedAvatarId });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid={CUSTOMER_AI_TEST_IDS.createModal}
        className="w-[calc(100%-2rem)] max-w-[420px] rounded-[28px] border-0 bg-white p-6 shadow-2xl sm:p-8"
      >
        <DialogHeader className="text-center sm:text-center">
          <DialogTitle className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0B0812]">
            Create
            <br />
            Customer AI
          </DialogTitle>
          <DialogDescription className="sr-only">
            Choose an avatar and name for your Customer AI persona.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-6">
          <div
            aria-label="Choose persona avatar"
            className="flex items-center justify-center gap-3 overflow-hidden py-2 sm:gap-4"
          >
            {CUSTOMER_AI_AVATARS.map((avatar) => {
              const isSelected = avatar.id === selectedAvatarId;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => setSelectedAvatarId(avatar.id)}
                  aria-label={`Select ${avatar.label} avatar`}
                  aria-pressed={isSelected}
                  data-testid={`customer-ai-avatar-option-${avatar.id}`}
                  className={cn(
                    "shrink-0 cursor-pointer overflow-hidden rounded-full bg-[#F4F1FF] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C4DFF] focus-visible:ring-offset-2",
                    isSelected
                      ? "h-[132px] w-[132px] ring-[3px] ring-[#7C4DFF] ring-offset-2 sm:h-[144px] sm:w-[144px]"
                      : "h-[86px] w-[86px] opacity-80 hover:opacity-100 sm:h-[96px] sm:w-[96px]"
                  )}
                >
                  <img
                    src={avatar.imageSrc}
                    alt={avatar.alt}
                    className="h-full w-full object-cover select-none"
                  />
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="customer-ai-name-input"
              className="block text-[14px] font-bold text-[#0B0812]"
            >
              Name your customer AI
            </label>
            <input
              id="customer-ai-name-input"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              placeholder="E.g. Maya"
              data-testid={CUSTOMER_AI_TEST_IDS.createNameInput}
              className="h-[52px] w-full rounded-[14px] border border-[#E2E4EB] bg-white px-4 text-[15px] text-[#0B0812] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#7C4DFF] focus:ring-2 focus:ring-[#7C4DFF]/20"
            />
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            data-testid={CUSTOMER_AI_TEST_IDS.createContinueBtn}
            className="h-[52px] w-full cursor-pointer rounded-[14px] bg-[#1A1A1F] text-[15px] font-semibold text-white transition-all hover:bg-black active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
