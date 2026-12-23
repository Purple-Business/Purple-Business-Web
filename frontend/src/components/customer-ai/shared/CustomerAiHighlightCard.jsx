import { cn } from "@/lib/utils";

export default function CustomerAiHighlightCard({ highlight }) {
  const isMint = highlight.variant === "mint";

  return (
    <article
      data-testid={`customer-ai-highlight-${highlight.id}`}
      className={cn(
        "rounded-[18px] border p-4",
        isMint
          ? "border-[#D7F0E4] bg-gradient-to-br from-[#F1FBF6] to-[#FFFFFF]"
          : "border-[#F5E4CC] bg-gradient-to-br from-[#FFF6EA] to-[#FFFFFF]"
      )}
    >
      {highlight.eyebrow && (
        <span className="mb-2 inline-flex rounded-full bg-[#FFE8C7] px-2.5 py-0.5 text-[11px] font-bold text-[#9A5B06]">
          {highlight.eyebrow}
        </span>
      )}
      <h4 className="text-[15px] font-bold leading-snug text-[#0B0812]">
        {highlight.title}
      </h4>
      <p className="mt-1 text-[13px] leading-relaxed text-[#5C606B]">
        {highlight.description}
      </p>
      {highlight.badgeText && (
        <span className="mt-3 inline-flex rounded-full bg-[#5DF2A7]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#05603A]">
          {highlight.badgeText}
        </span>
      )}
    </article>
  );
}
