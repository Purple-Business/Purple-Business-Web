import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";
import { readStorageJson, writeStorageJson } from "@/lib/storage";
import { CATEGORIES } from "@/components/questionnaire/questionnaireData";
import BusinessBasicsModule from "@/components/questionnaire/modules/BusinessBasicsModule";
import CustomersModule from "@/components/questionnaire/modules/CustomersModule";
import ProductsServicesModule from "@/components/questionnaire/modules/ProductsServicesModule";
import MarketingSalesModule from "@/components/questionnaire/modules/MarketingSalesModule";
import GoalsMetricsModule from "@/components/questionnaire/modules/GoalsMetricsModule";
import OperationsModule from "@/components/questionnaire/modules/OperationsModule";
import TechnologyModule from "@/components/questionnaire/modules/TechnologyModule";
import ToolsSystemsModule from "@/components/questionnaire/modules/ToolsSystemsModule";
import PeopleModule from "@/components/questionnaire/modules/PeopleModule";
import FinanceModule from "@/components/questionnaire/modules/FinanceModule";

const MODULE_REGISTRY = {
  "business-basics": BusinessBasicsModule,
  customers: CustomersModule,
  "products-services": ProductsServicesModule,
  "marketing-sales": MarketingSalesModule,
  "goals-metrics": GoalsMetricsModule,
  operations: OperationsModule,
  technology: TechnologyModule,
  "tools-systems": ToolsSystemsModule,
  people: PeopleModule,
  finance: FinanceModule,
};

const INITIAL_MODULE_DATA = {
  "business-basics": { businessType: "", stage: "", description: "", presence: "" },
  customers: { buyerType: "", ageGroup: "", reasons: [], retentionPattern: "" },
  "products-services": {
    pricingMethod: "",
    bestseller1: "",
    bestseller2: "",
    bestseller3: "",
    minPrice: "",
    maxPrice: "",
    spendRange: "",
    profitableProducts: [],
  },
  "marketing-sales": { adPerformance: "", triedPaidAds: "", discoveryChannels: [] },
  "goals-metrics": { mainGoal: "", mainChallenge: "" },
  operations: { timeConsumer: "", automationTask: "" },
  technology: { comfortLevel: "", usePlatforms: "" },
  "tools-systems": { selectedTools: [] },
  people: { teamSize: "", helpAreas: [] },
  finance: { monthlyProfit: "", marketingBudget: "" },
};

const INITIAL_COMPLETED = Object.fromEntries(CATEGORIES.map((c) => [c.id, false]));

const QUESTIONNAIRE_STORAGE_KEY = "purple_business_questionnaire_state";
const ONBOARDING_STORAGE_KEY = "purple_business_onboarding_progress";

const DEFAULT_ROADMAP_MILESTONES = [
  { step: 1, categoryId: "business-basics", status: "completed", label: "Business Basics" },
  { step: 2, categoryId: "customers", status: "completed", label: "Customers" },
  { step: 3, categoryId: "products-services", status: "completed", label: "Products & Services" },
  { step: 4, categoryId: "marketing-sales", status: "locked", label: "Marketing & Sales" },
];

function readSavedQuestionnaireState() {
  const saved = readStorageJson(QUESTIONNAIRE_STORAGE_KEY, null);
  return {
    moduleData: saved?.moduleData
      ? { ...INITIAL_MODULE_DATA, ...saved.moduleData }
      : INITIAL_MODULE_DATA,
    completedMap: saved?.completedMap
      ? { ...INITIAL_COMPLETED, ...saved.completedMap }
      : INITIAL_COMPLETED,
  };
}

function syncOnboardingMilestones(nextCompletedMap) {
  const existing = readStorageJson(ONBOARDING_STORAGE_KEY, null);
  const base = Array.isArray(existing) && existing.length === 4
    ? existing
    : DEFAULT_ROADMAP_MILESTONES.map(({ step, status, label }) => ({ step, status, label }));

  const updated = base.map((item) => {
    const def = DEFAULT_ROADMAP_MILESTONES.find((m) => m.step === item.step);
    if (def && nextCompletedMap[def.categoryId]) {
      return { ...item, status: "completed" };
    }
    return item;
  });

  writeStorageJson(ONBOARDING_STORAGE_KEY, updated);
}

export default function QuestionnairePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(null);
  const [initialState] = useState(readSavedQuestionnaireState);
  const [moduleData, setModuleData] = useState(initialState.moduleData);
  const [completedMap, setCompletedMap] = useState(initialState.completedMap);

  useEffect(() => {
    writeStorageJson(QUESTIONNAIRE_STORAGE_KEY, { moduleData, completedMap });
  }, [moduleData, completedMap]);

  const updateCategoryData = (categoryId, updater) => {
    setModuleData((prev) => ({
      ...prev,
      [categoryId]: typeof updater === "function" ? updater(prev[categoryId]) : updater,
    }));
  };

  const handleFinish = (categoryId) => {
    const nextCompleted = { ...completedMap, [categoryId]: true };
    setCompletedMap(nextCompleted);
    syncOnboardingMilestones(nextCompleted);
    setActiveCategory(null);
  };

  const ActiveModuleComponent = activeCategory ? MODULE_REGISTRY[activeCategory.id] : null;
  const returnPath = location.state?.from || "/business";

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#0B0812] font-body flex flex-col items-center">
      <div className="w-full py-6 sm:py-10 px-4 sm:px-6 flex justify-center max-w-4xl">
        <div className="w-full bg-white rounded-3xl shadow-sm p-6 sm:p-10">
          {ActiveModuleComponent && activeCategory ? (
            <ActiveModuleComponent
              data={moduleData[activeCategory.id]}
              setData={(updater) => updateCategoryData(activeCategory.id, updater)}
              onBack={() => setActiveCategory(null)}
              onComplete={() => handleFinish(activeCategory.id)}
            />
          ) : (
            <>
              <div className="px-5 pt-6 pb-2 flex items-center justify-between">
                <button
                  onClick={() => navigate(returnPath)}
                  className="w-10 h-10 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-800 transition-colors"
                  aria-label="Back"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>
                <h1 className="font-display font-bold text-lg sm:text-xl text-[#0B0812] tracking-tight">
                  Questionnaire
                </h1>
                <button
                  className="w-10 h-10 rounded-full bg-neutral-100/80 hover:bg-neutral-200/70 flex items-center justify-center text-neutral-800 transition-colors"
                  aria-label="Options"
                >
                  <MoreVertical className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              <div className="w-full flex justify-center px-2 sm:px-6 pt-3 pb-2 overflow-hidden select-none">
                <img
                  src={`${process.env.PUBLIC_URL}/assets/app/questionnaire/question-framing-roadmap.svg`}
                  alt="Question Framing & Milestones"
                  className="w-full max-w-[390px] sm:max-w-[420px] h-auto object-contain select-none"
                />
              </div>

              <div className="px-5 sm:px-6 pt-2 pb-6">
                <h2 className="font-display font-bold text-[28px] sm:text-[34px] text-[#0B0812] tracking-[-0.03em] leading-[1.18]">
                  Let&apos;s understand your
                  <br className="hidden sm:inline" /> business from the inside.
                </h2>
                <p className="mt-2 text-[14px] sm:text-[15px] text-neutral-500 font-medium leading-relaxed max-w-xl">
                  We&apos;ll ask a few questions to map your processes, people, tools and goals.
                </p>
              </div>

              <div className="px-4 sm:px-6 pb-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 justify-items-center max-w-[730px] mx-auto">
                {CATEGORIES.map((cat) => {
                  const IconComponent = cat.icon;
                  const isDone = completedMap[cat.id];

                  return (
                    <div
                      key={cat.id}
                      onClick={() => setActiveCategory(cat)}
                      className={`group flex items-center justify-between w-full max-w-[350px] h-[68px] p-[14px] rounded-[12px] border border-solid transition-all duration-200 cursor-pointer opacity-100 ${
                        isDone
                          ? "border-emerald-200/80 bg-emerald-50/20 hover:border-emerald-300 hover:shadow-sm"
                          : "border-neutral-150 bg-white hover:border-purple-400 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-colors ${
                            isDone
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-[#EEF0FF] text-[#6366F1] group-hover:bg-[#E0E4FF]"
                          }`}
                        >
                          {cat.iconSvg && !isDone ? (
                            <img
                              src={`${process.env.PUBLIC_URL}${cat.iconSvg}`}
                              alt={cat.title}
                              className="w-10 h-10 object-contain pointer-events-none"
                            />
                          ) : (
                            <IconComponent className="w-5 h-5 stroke-[2]" />
                          )}
                        </div>

                        <div className="truncate min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-bold text-[14px] text-[#0B0812] tracking-tight truncate leading-tight">
                              {cat.title}
                            </h3>
                            {isDone && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                Done
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-neutral-400 group-hover:text-neutral-500 font-normal truncate mt-0.5 leading-tight">
                            {cat.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="w-7 h-7 rounded-full bg-neutral-100/70 group-hover:bg-purple-50 flex items-center justify-center text-neutral-400 group-hover:text-purple-600 transition-colors flex-shrink-0 ml-2">
                        <ChevronRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
