import { readStorageJson, writeStorageJson } from "@/lib/storage";

export const WALLET_KEY = "purple-business-video-ads-wallet";

// Wallet costs used across the AI video ads studio. They match the top-up estimates on the plans board.
export const COST_NEW_AD = 3;
export const COST_REMIX = 1;

// Free accounts start with 6 credits: enough for 2 new ads (3 credits each).
export const FREE_START_CREDITS = 6;

export const DEFAULT_WALLET = {
    plan: "free",
    credits: FREE_START_CREDITS,
    planStartedAt: null,
};

export const PLAN_DETAILS = {
    trial: {
        id: "trial",
        name: "7-Day Free Trial",
        planLabel: "Professional · 7-day trial",
        credits: 200,
        creditsLine: "200 monthly credits on paid plan",
        exportsLine: "Standard exports with Purple watermark",
        hdUnlocked: false,
    },
    pro: {
        id: "pro",
        name: "Purple Pro",
        planLabel: "Professional · Purple Pro",
        credits: 200,
        creditsLine: "200 credits every month",
        exportsLine: "1080p & 4K watermark-free exports",
        hdUnlocked: true,
    },
    starter: {
        id: "starter",
        name: "Starter",
        planLabel: "Starter",
        credits: 60,
        creditsLine: "60 credits every month",
        exportsLine: "Standard exports with Purple watermark",
        hdUnlocked: false,
    },
};

export const TOPUP_PACKS = [
    { id: "starter", name: "Starter Pack", credits: 10, note: "Approx. 3 new ads or 10 remixes", priceLabel: "₹ TBD" },
    { id: "campaign", name: "Campaign Pack", credits: 25, note: "Approx. 8 new ads", priceLabel: "₹ TBD", popular: true },
    { id: "festival", name: "Festival Pack", credits: 60, note: "Approx. 20 new ads", priceLabel: "₹ TBD" },
];

export function readWallet() {
    const raw = readStorageJson(WALLET_KEY, null);
    if (!raw || typeof raw !== "object") return { ...DEFAULT_WALLET };
    const plan = PLAN_DETAILS[raw.plan] ? raw.plan : "free";
    const storedCredits = Number.isFinite(raw.credits) ? Math.max(0, Math.floor(raw.credits)) : null;
    // Wallets saved before the free starting credits existed get the grant once.
    const needsFreeGrant = plan === "free" && raw.freeGranted !== true;
    return {
        plan,
        credits: needsFreeGrant ? FREE_START_CREDITS : storedCredits ?? DEFAULT_WALLET.credits,
        planStartedAt: typeof raw.planStartedAt === "string" ? raw.planStartedAt : null,
        freeGranted: true,
    };
}

export function writeWallet(wallet) {
    writeStorageJson(WALLET_KEY, wallet);
}

export function applyPlan(wallet, planId) {
    const details = PLAN_DETAILS[planId];
    if (!details) return wallet;
    return {
        ...wallet,
        plan: planId,
        credits: details.credits,
        planStartedAt: new Date().toISOString(),
    };
}

export function addTopUp(wallet, pack) {
    if (!pack) return wallet;
    return { ...wallet, credits: wallet.credits + pack.credits };
}

export function spendCredits(wallet, amount) {
    return { ...wallet, credits: Math.max(0, wallet.credits - amount) };
}

export function hdExportsUnlocked(wallet) {
    return Boolean(PLAN_DETAILS[wallet?.plan]?.hdUnlocked);
}
