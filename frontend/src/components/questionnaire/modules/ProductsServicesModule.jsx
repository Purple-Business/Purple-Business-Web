import React, { useState } from "react";
import { Star, Flame, TrendingUp, Sliders, Store, Check } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import StepFooter from "../shared/StepFooter";
import OptionCard from "../shared/OptionCard";
import { spendOptions, profitOptions } from "../questionnaireData";

export default function ProductsServicesModule({ data, setData, onBack, onComplete }) {
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    const handlePrev = () => {
        if (step > 1) {
            setStep(prev => prev - 1);
        } else {
            onBack();
        }
    };

    const handleNext = () => {
        if (step < totalSteps) {
            setStep(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    const toggleProfitableProduct = (id) => {
        setData(prev => {
            const exists = prev.profitableProducts.includes(id);
            if (exists) {
                return { ...prev, profitableProducts: prev.profitableProducts.filter(r => r !== id) };
            } else {
                return { ...prev, profitableProducts: [...prev.profitableProducts, id] };
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
            <StepHeader
                title="3. Product & Services"
                step={step}
                totalSteps={totalSteps}
                onBack={handlePrev}
            />

            {/* Step 1: Top 3 Bestsellers */}
            {step === 1 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                What are your top three bestselling products or services?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Tell us which offerings drive the highest volume of sales or customer demand.
                            </p>
                        </div>

                        <div className="space-y-4 pb-6">
                            {/* Item 1 */}
                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-semibold text-neutral-500">1 &nbsp;Primary Bestseller</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 tracking-wider">
                                        HIGHEST DEMAND
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                    <Star className="w-4 h-4 text-purple-600 flex-shrink-0 fill-purple-600" />
                                    <input
                                        type="text"
                                        value={data.bestseller1}
                                        onChange={(e) => setData(prev => ({ ...prev, bestseller1: e.target.value }))}
                                        placeholder="e.g. Signature Salmon Nigiri Box"
                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-semibold text-neutral-500">2 &nbsp;Second Bestseller</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-600 tracking-wider">
                                        VOLUME DRIVER
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                    <Flame className="w-4 h-4 text-purple-600 flex-shrink-0" />
                                    <input
                                        type="text"
                                        value={data.bestseller2}
                                        onChange={(e) => setData(prev => ({ ...prev, bestseller2: e.target.value }))}
                                        placeholder="e.g. Spicy Tuna Crunch Roll"
                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                    />
                                </div>
                            </div>

                            {/* Item 3 */}
                            <div className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-semibold text-neutral-500">3 &nbsp;Third Bestseller</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-600 tracking-wider">
                                        HIGH CONVERSION
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                                    <TrendingUp className="w-4 h-4 text-purple-600 flex-shrink-0" />
                                    <input
                                        type="text"
                                        value={data.bestseller3}
                                        onChange={(e) => setData(prev => ({ ...prev, bestseller3: e.target.value }))}
                                        placeholder="e.g. Chef Omakase Lunch Special"
                                        className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 2: Price Bracket */}
            {step === 2 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                What is the approximate price range of these products or services?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Provide the typical price bracket or set individual prices for your key offerings.
                            </p>
                        </div>

                        <div className="space-y-4 pb-6">
                            {/* Card 1: Typical Price Bracket */}
                            <div
                                onClick={() => setData(prev => ({ ...prev, pricingMethod: "bracket" }))}
                                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                                    data.pricingMethod === "bracket"
                                        ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                        : "border-neutral-200 hover:border-neutral-300 bg-white"
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                            data.pricingMethod === "bracket" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                                        }`}>
                                            <Sliders className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h4 className={`text-sm font-bold ${data.pricingMethod === "bracket" ? "text-purple-950" : "text-ink"}`}>
                                                Typical Price Bracket
                                            </h4>
                                            <p className="text-xs text-neutral-500">Estimated baseline range across all standard orders</p>
                                        </div>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                        data.pricingMethod === "bracket" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                    }`}>
                                        {data.pricingMethod === "bracket" && <Check className="w-3 h-3 stroke-[3]" />}
                                    </div>
                                </div>

                                <div className="space-y-3 pt-2">
                                    <div>
                                        <label className="text-xs font-semibold text-neutral-700">Minimum Price</label>
                                        <div className="mt-1 flex items-center px-3 py-2 rounded-xl border border-neutral-200 bg-white">
                                            <span className="text-sm font-bold text-neutral-700 mr-2">₹</span>
                                            <input
                                                type="text"
                                                value={data.minPrice}
                                                onChange={(e) => setData(prev => ({ ...prev, minPrice: e.target.value, pricingMethod: "bracket" }))}
                                                placeholder="350"
                                                className="w-full text-sm font-semibold outline-none bg-transparent text-ink"
                                            />
                                        </div>
                                        <p className="text-[11px] text-neutral-400 mt-1">Entry tier or baseline service</p>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-neutral-700">Maximum Price</label>
                                        <div className="mt-1 flex items-center px-3 py-2 rounded-xl border border-neutral-200 bg-white">
                                            <span className="text-sm font-bold text-neutral-700 mr-2">₹</span>
                                            <input
                                                type="text"
                                                value={data.maxPrice}
                                                onChange={(e) => setData(prev => ({ ...prev, maxPrice: e.target.value, pricingMethod: "bracket" }))}
                                                placeholder="1,200"
                                                className="w-full text-sm font-semibold outline-none bg-transparent text-ink"
                                            />
                                        </div>
                                        <p className="text-[11px] text-neutral-400 mt-1">Premium bespoke offering</p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Key Offerings Breakdown */}
                            <div
                                onClick={() => setData(prev => ({ ...prev, pricingMethod: "breakdown" }))}
                                className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                                    data.pricingMethod === "breakdown"
                                        ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                                        : "border-neutral-200 hover:border-neutral-300 bg-white"
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                            data.pricingMethod === "breakdown" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                                        }`}>
                                            <Store className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h4 className={`text-sm font-bold ${data.pricingMethod === "breakdown" ? "text-purple-950" : "text-ink"}`}>
                                                Key Offerings Breakdown
                                            </h4>
                                            <p className="text-xs text-neutral-400">Customized prices for identified top 3 catalog items</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">
                                            3 Items
                                        </span>
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                            data.pricingMethod === "breakdown" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                                        }`}>
                                            {data.pricingMethod === "breakdown" && <Check className="w-3 h-3 stroke-[3]" />}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2 pt-2 text-xs">
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                        <div>
                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">01</span>
                                            <span className="font-semibold text-ink">Standard Core Product</span>
                                            <p className="text-[10px] text-neutral-400 ml-4">Standard customer variant</p>
                                        </div>
                                        <span className="font-bold text-sm text-ink">₹ 450</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                        <div>
                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">02</span>
                                            <span className="font-semibold text-ink">Enhanced / Bundled Plan</span>
                                            <p className="text-[10px] text-neutral-400 ml-4">Includes priority support</p>
                                        </div>
                                        <span className="font-bold text-sm text-ink">₹ 650</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                                        <div>
                                            <span className="text-purple-600 font-bold text-[10px] mr-1.5">03</span>
                                            <span className="font-semibold text-ink">Full-Suite Retainer / Pack</span>
                                            <p className="text-[10px] text-neutral-400 ml-4">Comprehensive deployment tier</p>
                                        </div>
                                        <span className="font-bold text-sm text-ink">₹ 1,100</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 3: Spend Range */}
            {step === 3 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                How much does a customer usually spend per order?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the typical spend range per order or visit.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {spendOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.spendRange === item.id}
                                    onClick={() => setData(prev => ({ ...prev, spendRange: item.id }))}
                                />
                            ))}
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={false}
                    />
                </div>
            )}

            {/* Step 4: Profitable Products (Multi) */}
            {step === 4 && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in slide-in-from-right-4 duration-200">
                    <div>
                        <div className="text-center mb-6">
                            <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
                                Which products or services generate the most profit?
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-sm mx-auto">
                                Select the offerings that deliver your highest net margin percentage.
                            </p>
                        </div>

                        <div className="space-y-3 pb-6">
                            {profitOptions.map((item) => (
                                <OptionCard
                                    key={item.id}
                                    item={item}
                                    layout="list"
                                    isSelected={data.profitableProducts.includes(item.id)}
                                    onClick={() => toggleProfitableProduct(item.id)}
                                />
                            ))}
                        </div>
                    </div>

                    <StepFooter
                        onBack={handlePrev}
                        onNext={handleNext}
                        isLastStep={true}
                    />
                </div>
            )}
        </div>
    );
}
