import { useState } from "react";
import { Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  CUSTOMER_AI_CHAT_SUGGESTIONS,
  CUSTOMER_AI_TEST_IDS,
} from "../customerAiData";
import { sendCustomerAiChatMessage } from "../shared/customerAiHelpers";

export default function CustomerAiChatModal({
  open,
  onOpenChange,
  profile,
  avatar,
  messages,
  onAppendMessage,
}) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `msg-user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    onAppendMessage(userMsg);
    setDraft("");
    setIsSending(true);

    try {
      // Uses local mocked stub — swap sendCustomerAiChatMessage for real API later
      const reply = await sendCustomerAiChatMessage({
        profile,
        userMessage: trimmed,
      });
      onAppendMessage(reply);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid={CUSTOMER_AI_TEST_IDS.chatModal}
        className="flex h-[82vh] max-h-[640px] w-[calc(100%-2rem)] max-w-[460px] flex-col gap-0 overflow-hidden rounded-[24px] border border-[#ECECF2] bg-white p-0 shadow-2xl"
      >
        <DialogHeader className="flex-row items-center gap-3 space-y-0 border-b border-[#EFEFF3] px-5 py-4 text-left">
          <img
            src={avatar.imageSrc}
            alt={avatar.alt}
            className="h-10 w-10 shrink-0 rounded-full bg-[#F4F1FF] object-cover"
          />
          <div className="min-w-0 pr-6">
            <DialogTitle className="truncate font-display text-[16px] font-bold text-[#0B0812]">
              Chat with {profile.name}
            </DialogTitle>
            <DialogDescription className="truncate text-[12px] text-[#6B7080]">
              Demo preview · mocked persona replies
            </DialogDescription>
          </div>
        </DialogHeader>

        <div
          data-testid={CUSTOMER_AI_TEST_IDS.chatMessages}
          className="flex-1 space-y-3 overflow-y-auto px-5 py-4"
        >
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={cn("flex", isUser ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-[16px] px-3.5 py-2.5 text-[13.5px] leading-relaxed",
                    isUser
                      ? "rounded-br-[4px] bg-[#1A1A1F] text-white"
                      : "rounded-bl-[4px] bg-[#F4F2FC] text-[#1C1829]"
                  )}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
          {isSending && (
            <p className="text-[12px] font-medium text-[#7B7F8C]">
              {profile.name} is typing...
            </p>
          )}
        </div>

        <div className="border-t border-[#EFEFF3] bg-[#FAFAFC] px-4 py-3">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {CUSTOMER_AI_CHAT_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="cursor-pointer rounded-full border border-[#E2E4EB] bg-white px-3 py-1 text-[11.5px] font-medium text-[#373A47] transition-colors hover:border-[#7C4DFF] hover:text-[#5D38FF]"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={`Ask ${profile.name} a question...`}
              data-testid={CUSTOMER_AI_TEST_IDS.chatInput}
              className="h-[42px] flex-1 rounded-full border border-[#E2E4EB] bg-white px-4 text-[13.5px] text-[#0B0812] placeholder:text-[#9CA3AF] outline-none focus:border-[#7C4DFF] focus:ring-2 focus:ring-[#7C4DFF]/20"
            />
            <button
              type="submit"
              disabled={!draft.trim() || isSending}
              aria-label="Send message"
              data-testid={CUSTOMER_AI_TEST_IDS.chatSendBtn}
              className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1A1A1F] text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
