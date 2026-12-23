import { ArrowLeft } from "lucide-react";

export const PRIMARY_BUTTON =
    "flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#111318] px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-white transition-colors hover:bg-[#1E222B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2";

export const PURPLE_BUTTON =
    "flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-white transition-opacity hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2";

export const SECONDARY_BUTTON =
    "flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-white px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-[#111318] transition-colors hover:border-[#111318] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2";

export const TEXT_LINK =
    "text-[12px] font-bold text-[#6D28D9] underline underline-offset-2 transition-colors hover:text-[#4C1D95]";

/** Mobile-style studio screen frame used by the upgrade, plans, trial, top-up and export screens. */
export default function StudioScreen({ testId, title, backTestId, onBack, right, children, footer }) {
    return (
        <main className="min-h-screen bg-paper px-3 pb-16 pt-28 sm:px-5 sm:pt-36" data-testid={testId}>
            <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[420px] flex-col bg-white px-5 pb-5 pt-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] sm:min-h-[760px] sm:rounded-[28px] sm:px-6">
                <header className="grid grid-cols-[36px_1fr_auto] items-center gap-2">
                    <button
                        type="button"
                        data-testid={backTestId}
                        onClick={onBack}
                        aria-label="Go back"
                        className="-ml-1 grid h-9 w-9 place-items-center rounded-full text-[#111318] transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    {title ? (
                        <p className="truncate text-center font-display text-[15px] font-bold tracking-[-0.01em] text-[#111318]">
                            {title}
                        </p>
                    ) : (
                        <span />
                    )}
                    <div className="flex min-w-[44px] items-center justify-end">{right}</div>
                </header>

                <div className="flex flex-1 flex-col pt-4">{children}</div>

                {footer ? <div className="mt-auto pt-6">{footer}</div> : null}
            </section>
        </main>
    );
}
