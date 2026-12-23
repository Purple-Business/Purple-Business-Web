import { Check, Flame, Sliders, Star, Store, TrendingUp } from "lucide-react";
import StepHeader from "../shared/StepHeader";
import ModuleStepShell from "../shared/ModuleStepShell";
import OptionListStep from "../shared/OptionListStep";
import { toggleSelection, useStepNavigation } from "../shared/moduleHelpers";
import { profitOptions, spendOptions } from "../questionnaireData";

const BESTSELLER_FIELDS = [
  {
    field: "bestseller1",
    indexLabel: "1  Primary Bestseller",
    badge: "HIGHEST DEMAND",
    badgeClass: "bg-purple-100 text-purple-700",
    Icon: Star,
    iconFilled: true,
    placeholder: "e.g. Signature Salmon Nigiri Box",
  },
  {
    field: "bestseller2",
    indexLabel: "2  Second Bestseller",
    badge: "VOLUME DRIVER",
    badgeClass: "bg-neutral-100 text-neutral-600",
    Icon: Flame,
    placeholder: "e.g. Spicy Tuna Crunch Roll",
  },
  {
    field: "bestseller3",
    indexLabel: "3  Third Bestseller",
    badge: "HIGH CONVERSION",
    badgeClass: "bg-neutral-100 text-neutral-600",
    Icon: TrendingUp,
    placeholder: "e.g. Chef Omakase Lunch Special",
  },
];

const BREAKDOWN_TIERS = [
  { num: "01", title: "Standard Core Product", subtitle: "Standard customer variant", price: "₹ 450" },
  { num: "02", title: "Enhanced / Bundled Plan", subtitle: "Includes priority support", price: "₹ 650" },
  { num: "03", title: "Full-Suite Retainer / Pack", subtitle: "Comprehensive deployment tier", price: "₹ 1,100" },
];

export default function ProductsServicesModule({ data, setData, onBack, onComplete }) {
  const { step, handlePrev, handleNext } = useStepNavigation(4, onBack, onComplete);

  return (
    <div className="flex flex-col min-h-[640px] px-3 sm:px-6 py-4 animate-in fade-in duration-200">
      <StepHeader title="3. Product & Services" step={step} totalSteps={4} onBack={handlePrev} />

      {step === 1 && (
        <ModuleStepShell
          title="What are your top three bestselling products or services?"
          subtitle="Tell us which offerings drive the highest volume of sales or customer demand."
          onBack={handlePrev}
          onNext={handleNext}
        >
          <div className="space-y-4 pb-6">
            {BESTSELLER_FIELDS.map(({ field, indexLabel, badge, badgeClass, Icon, iconFilled, placeholder }) => (
              <div key={field} className="p-4 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-neutral-500">{indexLabel}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${badgeClass}`}>
                    {badge}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-neutral-200/90 focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
                  <Icon className={`w-4 h-4 text-purple-600 flex-shrink-0 ${iconFilled ? "fill-purple-600" : ""}`} />
                  <input
                    type="text"
                    value={data[field]}
                    onChange={(e) => setData((prev) => ({ ...prev, [field]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full text-xs sm:text-sm font-medium text-ink outline-none bg-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </ModuleStepShell>
      )}

      {step === 2 && (
        <ModuleStepShell
          title="What is the approximate price range of these products or services?"
          subtitle="Provide the typical price bracket or set individual prices for your key offerings."
          onBack={handlePrev}
          onNext={handleNext}
        >
          <div className="space-y-4 pb-6">
            <div
              onClick={() => setData((prev) => ({ ...prev, pricingMethod: "bracket" }))}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                data.pricingMethod === "bracket"
                  ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                  : "border-neutral-200 hover:border-neutral-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      data.pricingMethod === "bracket" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${data.pricingMethod === "bracket" ? "text-purple-950" : "text-ink"}`}>
                      Typical Price Bracket
                    </h4>
                    <p className="text-xs text-neutral-500">Estimated baseline range across all standard orders</p>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                    data.pricingMethod === "bracket" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                  }`}
                >
                  {data.pricingMethod === "bracket" && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { field: "minPrice", label: "Minimum Price", placeholder: "350", hint: "Entry tier or baseline service" },
                  { field: "maxPrice", label: "Maximum Price", placeholder: "1,200", hint: "Premium bespoke offering" },
                ].map(({ field, label, placeholder, hint }) => (
                  <div key={field}>
                    <label className="text-xs font-semibold text-neutral-700">{label}</label>
                    <div className="mt-1 flex items-center px-3 py-2 rounded-xl border border-neutral-200 bg-white">
                      <span className="text-sm font-bold text-neutral-700 mr-2">₹</span>
                      <input
                        type="text"
                        value={data[field]}
                        onChange={(e) => setData((prev) => ({ ...prev, [field]: e.target.value, pricingMethod: "bracket" }))}
                        placeholder={placeholder}
                        className="w-full text-sm font-semibold outline-none bg-transparent text-ink"
                      />
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-1">{hint}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              onClick={() => setData((prev) => ({ ...prev, pricingMethod: "breakdown" }))}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                data.pricingMethod === "breakdown"
                  ? "border-2 border-purple-600 bg-purple-50/20 ring-2 ring-purple-100"
                  : "border-neutral-200 hover:border-neutral-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      data.pricingMethod === "breakdown" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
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
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                      data.pricingMethod === "breakdown" ? "border-purple-600 bg-purple-600 text-white" : "border-neutral-300 bg-white"
                    }`}
                  >
                    {data.pricingMethod === "breakdown" && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 text-xs">
                {BREAKDOWN_TIERS.map((tier) => (
                  <div key={tier.num} className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-50/80">
                    <div>
                      <span className="text-purple-600 font-bold text-[10px] mr-1.5">{tier.num}</span>
                      <span className="font-semibold text-ink">{tier.title}</span>
                      <p className="text-[10px] text-neutral-400 ml-4">{tier.subtitle}</p>
                    </div>
                    <span className="font-bold text-sm text-ink">{tier.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ModuleStepShell>
      )}

      {step === 3 && (
        <OptionListStep
          title="How much does a customer usually spend per order?"
          subtitle="Select the typical spend range per order or visit."
          options={spendOptions}
          selectedValue={data.spendRange}
          onSelect={(id) => setData((prev) => ({ ...prev, spendRange: id }))}
          onBack={handlePrev}
          onNext={handleNext}
        />
      )}

      {step === 4 && (
        <OptionListStep
          title="Which products or services generate the most profit?"
          subtitle="Select the offerings that deliver your highest net margin percentage."
          options={profitOptions}
          selectedValues={data.profitableProducts}
          onSelect={(id) => toggleSelection(setData, "profitableProducts", id)}
          onBack={handlePrev}
          onNext={handleNext}
          isLastStep
        />
      )}
    </div>
  );
}
