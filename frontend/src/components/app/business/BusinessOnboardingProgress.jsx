import React from "react";
import { useNavigate } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const ROADMAP_PATH =
    "M0 118.944C51.1713 120.33 64.2617 95.393 101.153 92.622C146.374 88.466 148.754 73.227 183.265 74.612C238.006 75.997 242.766 38.592 266.567 34.436C311.788 26.123 305.838 -7.126 327.259 -11.2822";

// Coordinates derived directly from Figma card bounds (371 x 119) for pixel-faithful placement
const MILESTONE_COORDS = [
    { step: 1, x: 14.56, y: 81.51 },
    { step: 2, x: 34.5, y: 67.23 },
    { step: 3, x: 52.29, y: 57.14 },
    { step: 4, x: 69.81, y: 31.93 },
];

const DEFAULT_MILESTONES = [
    { step: 1, status: "completed", label: "Business Basics" },
    { step: 2, status: "completed", label: "Customers" },
    { step: 3, status: "completed", label: "Products & Services" },
    { step: 4, status: "locked", label: "Marketing & Sales" },
];

const STORAGE_KEY = "purple_business_onboarding_progress";

function resolveMilestones(propMilestones) {
    if (Array.isArray(propMilestones) && propMilestones.length === 4) {
        return propMilestones;
    }
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length === 4) {
                return parsed;
            }
        }
    } catch {
        // Ignore storage read errors and fall back to default reference state
    }
    return DEFAULT_MILESTONES;
}

const FlatTree = ({ className = "", crownClass = "w-5 h-6", trunkClass = "w-[3px] h-3.5" }) => (
    <div aria-hidden="true" className={cn("pointer-events-none flex flex-col items-center select-none", className)}>
        <div className={cn("rounded-full bg-[#68AE4F]", crownClass)} />
        <div className={cn("-mt-1.5 rounded-full bg-[#78573D]", trunkClass)} />
    </div>
);

/**
 * Screen 02 — Business Onboarding Progress Card.
 * Curved lavender SVG roadmap with 4 interactive/status-driven milestones,
 * decorative trees, and Continue CTA navigating to /questionnaire.
 */
export default function BusinessOnboardingProgress({
    headingLine1 = "Tell us more about",
    headingLine2 = "your business",
    milestones: propMilestones,
    buttonText = "Continue",
    onContinue,
    className = "",
}) {
    const navigate = useNavigate();
    const milestones = resolveMilestones(propMilestones);

    // Highlight latest completed milestone with outer lavender halo to match reference Step 3
    let lastCompletedStep = -1;
    milestones.forEach((m) => {
        if (m.status === "completed") lastCompletedStep = m.step;
    });

    const handleContinueClick = () => {
        if (typeof onContinue === "function") {
            onContinue();
            return;
        }
        navigate("/questionnaire");
    };

    return (
        <section
            data-testid="business-onboarding-section"
            aria-label="Business onboarding progress"
            className={cn("w-full bg-[#F7F7F8] py-4 sm:py-6", className)}
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16">
                <div
                    data-testid="business-onboarding-card"
                    className="relative w-full overflow-hidden rounded-[22px] bg-white shadow-[0_12px_40px_-10px_rgba(25,25,25,0.08),0_2px_6px_rgba(205,205,205,0.22)] md:rounded-[28px] h-[230px] sm:h-[260px] md:h-[290px] lg:h-[325px] xl:h-[350px]"
                >
                    {/* Curved Roadmap SVG Path */}
                    <svg
                        viewBox="0 0 371 119"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        data-testid="onboarding-roadmap-svg"
                        className="pointer-events-none absolute inset-0 h-full w-full select-none"
                    >
                        <path
                            d={ROADMAP_PATH}
                            fill="none"
                            stroke="#F4F2FC"
                            strokeWidth="34"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            className="sm:[stroke-width:44px] lg:[stroke-width:54px] xl:[stroke-width:60px]"
                        />
                        <path
                            d={ROADMAP_PATH}
                            fill="none"
                            stroke="#DCD7F7"
                            strokeWidth="2"
                            strokeDasharray="8 8"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    {/* Soft oval accent near bottom-left trail */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute hidden h-2 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCE0EA] sm:block sm:h-2.5 sm:w-5"
                        style={{ left: "21.97%", top: "80.67%" }}
                    />

                    {/* Heading (upper-left) */}
                    <div className="relative z-10 px-5 pt-4 sm:px-8 sm:pt-6 md:px-10 md:pt-7 xl:px-12 xl:pt-8">
                        <h2
                            data-testid="onboarding-heading"
                            className="font-display text-[19px] font-bold leading-[1.15] tracking-[-0.02em] text-[#161616] sm:text-2xl md:text-[28px] lg:text-[32px] xl:text-[34px]"
                        >
                            {headingLine1}
                            <br />
                            {headingLine2}
                        </h2>
                    </div>

                    {/* Decorative Flat Trees */}
                    <div
                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: "4.6%", top: "63%" }}
                    >
                        <FlatTree
                            crownClass="w-[18px] h-[22px] sm:w-[22px] sm:h-[26px] md:w-[25px] md:h-[29px] xl:w-[28px] xl:h-[33px]"
                            trunkClass="w-[3px] h-[14px] sm:w-[4px] sm:h-[17px] md:w-[4.5px] md:h-[19px] xl:h-[22px]"
                        />
                    </div>
                    <div
                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: "43.2%", top: "48%" }}
                    >
                        <FlatTree
                            crownClass="w-[12px] h-[15px] sm:w-[14px] sm:h-[17px] md:w-[16px] md:h-[19px] xl:w-[19px] xl:h-[23px]"
                            trunkClass="w-[2.5px] h-[10px] sm:w-[3px] sm:h-[12px] xl:h-[15px]"
                        />
                    </div>
                    <div
                        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: "59.8%", top: "73%" }}
                    >
                        <FlatTree
                            crownClass="w-[20px] h-[24px] sm:w-[24px] sm:h-[28px] md:w-[27px] md:h-[32px] xl:w-[30px] xl:h-[36px]"
                            trunkClass="w-[3.5px] h-[15px] sm:w-[4px] sm:h-[19px] md:w-[4.5px] md:h-[21px] xl:h-[24px]"
                        />
                    </div>

                    {/* Continuing Locked Milestone Peek on Top-Right Edge (matches reference artwork) */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_3px_10px_rgba(120,128,150,0.22)] sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                        style={{ left: "83.8%", top: "4.5%" }}
                    >
                        <Lock className="h-3.5 w-3.5 text-[#697285] sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px]" strokeWidth={2.2} />
                    </div>

                    {/* 4 Numbered Milestones Along the Curve */}
                    {MILESTONE_COORDS.map((coord) => {
                        const milestone =
                            milestones.find((m) => m.step === coord.step) ||
                            DEFAULT_MILESTONES[coord.step - 1];
                        const isCompleted = milestone.status === "completed";
                        const hasHalo = isCompleted && milestone.step === lastCompletedStep;

                        return (
                            <div
                                key={coord.step}
                                data-testid={`onboarding-milestone-${coord.step}`}
                                data-status={milestone.status}
                                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                            >
                                {/* Step Number Above Badge */}
                                <span
                                    className={cn(
                                        "pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 font-display text-base font-bold leading-none select-none sm:mb-1.5 sm:text-xl md:text-2xl lg:text-[28px] xl:text-[31px]",
                                        isCompleted ? "text-[#5D38FF]" : "text-[#697285]"
                                    )}
                                >
                                    {coord.step}
                                </span>

                                {/* Circular Status Badge */}
                                <div
                                    title={milestone.label || `Step ${coord.step}`}
                                    className={cn(
                                        "flex items-center justify-center rounded-full transition-transform",
                                        "h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 xl:h-[52px] xl:w-[52px]",
                                        isCompleted
                                            ? "bg-[#5D38FF] text-white shadow-[0_4px_10px_rgba(93,56,255,0.26)]"
                                            : "bg-white text-[#697285] shadow-[0_3px_10px_rgba(120,128,150,0.22)]",
                                        hasHalo && "ring-[6px] ring-[#EFEAFF] sm:ring-[8px] lg:ring-[10px] xl:ring-[12px]"
                                    )}
                                >
                                    {isCompleted ? (
                                        <Check className="h-4 w-4 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5 xl:h-[22px] xl:w-[22px]" strokeWidth={3} />
                                    ) : (
                                        <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px] xl:h-5 xl:w-5" strokeWidth={2.2} />
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {/* Continue CTA Button (Lower Right) */}
                    <button
                        type="button"
                        onClick={handleContinueClick}
                        data-testid="onboarding-continue-button"
                        className="absolute bottom-3.5 right-3.5 z-30 flex h-9 items-center justify-center rounded-[11px] bg-[#6846E8] px-4 font-display text-[13px] font-bold text-white shadow-[0_6px_14px_-4px_rgba(104,70,232,0.38)] transition-all duration-200 hover:bg-[#5935DC] active:scale-[0.98] sm:bottom-5 sm:right-5 sm:h-10 sm:rounded-[12px] sm:px-6 sm:text-sm md:bottom-6 md:right-7 md:h-11 md:rounded-[14px] md:px-7 md:text-[15px] lg:h-12 lg:px-8 xl:bottom-7 xl:right-8 xl:h-[50px] xl:rounded-[15px] xl:px-9 xl:text-base"
                    >
                        {buttonText}
                    </button>
                </div>
            </div>
        </section>
    );
}
