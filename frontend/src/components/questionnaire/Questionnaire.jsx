import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, MoreVertical, ChevronRight } from "lucide-react";
import { CATEGORIES } from "./questionnaireData";

// Modular question components
import BusinessBasicsModule from "./modules/BusinessBasicsModule";
import CustomersModule from "./modules/CustomersModule";
import ProductsServicesModule from "./modules/ProductsServicesModule";
import MarketingSalesModule from "./modules/MarketingSalesModule";
import GoalsMetricsModule from "./modules/GoalsMetricsModule";
import OperationsModule from "./modules/OperationsModule";
import TechnologyModule from "./modules/TechnologyModule";
import ToolsSystemsModule from "./modules/ToolsSystemsModule";
import PeopleModule from "./modules/PeopleModule";
import FinanceModule from "./modules/FinanceModule";

export default function Questionnaire() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState(null);

    // Module answers state (all unticked/empty initially)
    const [basicsData, setBasicsData] = useState({
        businessType: "",
        stage: "",
        description: "",
        presence: ""
    });

    const [customersData, setCustomersData] = useState({
        buyerType: "",
        ageGroup: "",
        reasons: [],
        retentionPattern: ""
    });

    const [productsData, setProductsData] = useState({
        pricingMethod: "",
        bestseller1: "",
        bestseller2: "",
        bestseller3: "",
        minPrice: "",
        maxPrice: "",
        spendRange: "",
        profitableProducts: []
    });

    const [marketingData, setMarketingData] = useState({
        adPerformance: "",
        triedPaidAds: "",
        discoveryChannels: []
    });

    const [goalsData, setGoalsData] = useState({
        mainGoal: "",
        mainChallenge: ""
    });

    const [operationsData, setOperationsData] = useState({
        timeConsumer: "",
        automationTask: ""
    });

    const [technologyData, setTechnologyData] = useState({
        comfortLevel: "",
        usePlatforms: ""
    });

    const [toolsData, setToolsData] = useState({
        selectedTools: []
    });

    const [peopleData, setPeopleData] = useState({
        teamSize: "",
        helpAreas: []
    });

    const [financeData, setFinanceData] = useState({
        monthlyProfit: "",
        marketingBudget: ""
    });

    // Completed modules map
    const [completedMap, setCompletedMap] = useState({
        "business-basics": false,
        "customers": false,
        "products-services": false,
        "marketing-sales": false,
        "goals-metrics": false,
        "operations": false,
        "technology": false,
        "tools-systems": false,
        "people": false,
        "finance": false
    });

    const handleCategoryClick = (cat) => {
        setActiveCategory(cat);
    };

    const handleFinish = (catId) => {
        setCompletedMap(prev => ({ ...prev, [catId]: true }));
        setActiveCategory(null);
    };

    const renderActiveModule = () => {
        if (!activeCategory) return null;

        const commonProps = {
            onBack: () => setActiveCategory(null)
        };

        switch (activeCategory.id) {
            case "business-basics":
                return (
                    <BusinessBasicsModule
                        {...commonProps}
                        data={basicsData}
                        setData={setBasicsData}
                        onComplete={() => handleFinish("business-basics")}
                    />
                );
            case "customers":
                return (
                    <CustomersModule
                        {...commonProps}
                        data={customersData}
                        setData={setCustomersData}
                        onComplete={() => handleFinish("customers")}
                    />
                );
            case "products-services":
                return (
                    <ProductsServicesModule
                        {...commonProps}
                        data={productsData}
                        setData={setProductsData}
                        onComplete={() => handleFinish("products-services")}
                    />
                );
            case "marketing-sales":
                return (
                    <MarketingSalesModule
                        {...commonProps}
                        data={marketingData}
                        setData={setMarketingData}
                        onComplete={() => handleFinish("marketing-sales")}
                    />
                );
            case "goals-metrics":
                return (
                    <GoalsMetricsModule
                        {...commonProps}
                        data={goalsData}
                        setData={setGoalsData}
                        onComplete={() => handleFinish("goals-metrics")}
                    />
                );
            case "operations":
                return (
                    <OperationsModule
                        {...commonProps}
                        data={operationsData}
                        setData={setOperationsData}
                        onComplete={() => handleFinish("operations")}
                    />
                );
            case "technology":
                return (
                    <TechnologyModule
                        {...commonProps}
                        data={technologyData}
                        setData={setTechnologyData}
                        onComplete={() => handleFinish("technology")}
                    />
                );
            case "tools-systems":
                return (
                    <ToolsSystemsModule
                        {...commonProps}
                        data={toolsData}
                        setData={setToolsData}
                        onComplete={() => handleFinish("tools-systems")}
                    />
                );
            case "people":
                return (
                    <PeopleModule
                        {...commonProps}
                        data={peopleData}
                        setData={setPeopleData}
                        onComplete={() => handleFinish("people")}
                    />
                );
            case "finance":
                return (
                    <FinanceModule
                        {...commonProps}
                        data={financeData}
                        setData={setFinanceData}
                        onComplete={() => handleFinish("finance")}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#F6F5F2] text-[#0B0812] font-body flex flex-col items-center">
            {/* Outer Container */}
            <div className="w-full py-6 sm:py-10 px-4 sm:px-6 flex justify-center max-w-4xl">
                <div className="w-full bg-white rounded-3xl shadow-sm p-6 sm:p-10">

                    {/* Active Module View */}
                    {activeCategory ? (
                        renderActiveModule()
                    ) : (
                        /* Main Questionnaire 10-Module Dashboard Overview */
                        <>
                            {/* App Bar Header */}
                            <div className="px-5 pt-6 pb-2 flex items-center justify-between">
                                <button
                                    onClick={() => navigate("/")}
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

                            {/* Winding Milestones Roadmap Trail (Visual Header from Figma: 410.29 x 279 Hug) */}
                            <div className="w-full flex justify-center px-2 sm:px-6 pt-3 pb-2 overflow-hidden select-none">
                                <img
                                    src={`${process.env.PUBLIC_URL}/assets/questionnaire/Question%20Framing%20%26%20Headline_margin.svg`}
                                    alt="Question Framing & Milestones"
                                    className="w-full max-w-[390px] sm:max-w-[420px] h-auto object-contain select-none"
                                />
                            </div>

                            {/* Headline and Intro Copy */}
                            <div className="px-5 sm:px-6 pt-2 pb-6">
                                <h2 className="font-display font-bold text-[28px] sm:text-[34px] text-[#0B0812] tracking-[-0.03em] leading-[1.18]">
                                    Let's understand your<br className="hidden sm:inline" /> business from the inside.
                                </h2>
                                <p className="mt-2 text-[14px] sm:text-[15px] text-neutral-500 font-medium leading-relaxed max-w-xl">
                                    We'll ask a few questions to map your processes, people, tools and goals.
                                </p>
                            </div>

                            {/* 10 Assessment Modules Grid */}
                            <div className="px-4 sm:px-6 pb-8 grid grid-cols-1 md:grid-cols-2 gap-3.5 justify-items-center max-w-[730px] mx-auto">
                                {CATEGORIES.map((cat) => {
                                    const IconComponent = cat.icon;
                                    const isDone = completedMap[cat.id];

                                    return (
                                        <div
                                            key={cat.id}
                                            onClick={() => handleCategoryClick(cat)}
                                            className={`group flex items-center justify-between w-full max-w-[350px] h-[68px] p-[14px] rounded-[12px] border border-solid transition-all duration-200 cursor-pointer opacity-100 ${
                                                isDone
                                                    ? "border-emerald-200/80 bg-emerald-50/20 hover:border-emerald-300 hover:shadow-sm"
                                                    : "border-neutral-150 bg-white hover:border-purple-400 hover:shadow-md"
                                            }`}
                                            style={{
                                                width: "350px",
                                                maxWidth: "100%",
                                                height: "68px",
                                                borderRadius: "12px",
                                                borderWidth: "1px",
                                                padding: "14px",
                                                justifyContent: "space-between",
                                                opacity: 1
                                            }}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                {cat.iconSvg && !isDone ? (
                                                    <img
                                                        src={`${process.env.PUBLIC_URL}${cat.iconSvg}`}
                                                        alt={cat.title}
                                                        className="w-10 h-10 rounded-[10px] object-contain flex-shrink-0"
                                                    />
                                                ) : (
                                                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                                        isDone
                                                            ? "bg-emerald-100 text-emerald-700"
                                                            : "bg-[#EEF0FF] text-[#6366F1] group-hover:bg-[#E0E4FF]"
                                                    }`}>
                                                        <IconComponent className="w-5 h-5 stroke-[2]" />
                                                    </div>
                                                )}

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
