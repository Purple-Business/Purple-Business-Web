import React from "react";
import { Check } from "lucide-react";

export default function OptionCard({
    item,
    isSelected,
    onClick,
    layout = "list" // "list" | "grid"
}) {
    const ItemIcon = item.icon;

    if (layout === "grid") {
        return (
            <div
                onClick={onClick}
                className={`relative p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[105px] ${
                    isSelected
                        ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                        : "border-neutral-200 hover:border-neutral-300 bg-white"
                }`}
            >
                <div className="flex items-start justify-between">
                    {ItemIcon ? (
                        <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                            }`}
                        >
                            <ItemIcon className="w-4 h-4 stroke-[2]" />
                        </div>
                    ) : <div />}
                    <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                            isSelected
                                ? "border-purple-600 bg-purple-600 text-white"
                                : "border-neutral-300 bg-white"
                        }`}
                    >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                </div>

                <div className="mt-3">
                    <h4 className={`text-xs sm:text-sm font-bold truncate ${isSelected ? "text-purple-900" : "text-ink"}`}>
                        {item.title}
                    </h4>
                    {item.subtitle && (
                        <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                            {item.subtitle}
                        </p>
                    )}
                </div>
            </div>
        );
    }

    // Default: list layout
    return (
        <div
            onClick={onClick}
            className={`p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                isSelected
                    ? "border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                    : "border-neutral-200 hover:border-neutral-300 bg-white"
            }`}
        >
            <div className="flex items-center gap-3.5">
                {ItemIcon && (
                    <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isSelected ? "bg-purple-100 text-purple-700" : "bg-purple-50 text-purple-600"
                        }`}
                    >
                        <ItemIcon className="w-4 h-4 stroke-[2]" />
                    </div>
                )}
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className={`text-sm sm:text-base font-bold ${isSelected ? "text-purple-900" : "text-ink"}`}>
                            {item.title}
                        </h4>
                        {item.badge && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                {item.badge}
                            </span>
                        )}
                    </div>
                    {item.subtitle && (
                        <p className="text-xs text-neutral-400 mt-0.5">
                            {item.subtitle}
                        </p>
                    )}
                </div>
            </div>

            <div
                className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all flex-shrink-0 ml-3 ${
                    isSelected ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                }`}
            >
                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
        </div>
    );
}
