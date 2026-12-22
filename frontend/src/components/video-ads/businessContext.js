import { readStorageJson, writeStorageJson } from "@/lib/storage";

export const AD_CONTEXT_KEY = "purple-business-ad-context";
export const MAX_BUSINESS_IMAGES = 4;

const SIGNUP_KEY = "purple_business_signup";
const ASSET = process.env.PUBLIC_URL || "";

// Sample media used for the simulated website reader. Replace with the live extractor when it is connected.
const SAMPLE_IMAGES = {
    product: {
        name: "Product photo (sample)",
        src: `${ASSET}/assets/app/business/catalog/product-1.jpg`,
        source: "website",
    },
    logo: {
        name: "Brand logo (sample)",
        src: `${ASSET}/assets/app/business/showcase/kairo-sushi-logo.svg`,
        source: "website",
    },
    storefront: {
        name: "Storefront (sample)",
        src: `${ASSET}/assets/app/business/showcase/kairo-sushi-storefront.svg`,
        source: "website",
    },
    flowers: {
        name: "Flowers (sample)",
        src: `${ASSET}/assets/video-ads/backgrounds/banana-grove.jpg`,
        source: "website",
    },
};

const SAMPLE_SITES = {
    "kairosushi.in": {
        business: "Kairo Sushi",
        city: "Jubilee Hills, Hyderabad",
        offer: "20% off your first sushi platter",
        context: {
            category: "Japanese restaurant",
            description: "Neighbourhood sushi kitchen with fresh rolls, ramen and sharing platters, made to order.",
            audience: "Young professionals and families in Jubilee Hills who eat out on weekends",
            tone: "Warm, premium and playful",
            colors: [
                { name: "Brand Red", hex: "#ED1B2A" },
                { name: "Ink", hex: "#111318" },
                { name: "Cream", hex: "#FDF6EC" },
            ],
        },
        images: ["product", "logo", "storefront"],
    },
    "sundayflowerstudio.in": {
        business: "Sunday Flower Studio",
        city: "Indiranagar, Bengaluru",
        offer: "Complimentary first consultation this month",
        context: {
            category: "Florist and flower styling studio",
            description: "Hand-tied bouquets and event styling with seasonal, locally sourced flowers.",
            audience: "Couples, gift buyers and offices around Indiranagar",
            tone: "Soft, cheerful and handcrafted",
            colors: [
                { name: "Petal Pink", hex: "#E86A92" },
                { name: "Leaf Green", hex: "#2F6B4F" },
                { name: "Cream", hex: "#FFF7EF" },
            ],
        },
        images: ["flowers", "product"],
    },
};

const EMPTY_SNAPSHOT = {
    business: "",
    city: "",
    offer: "",
    website: "",
    businessContext: null,
    images: [],
};

export function normalizeWebsite(raw) {
    const value = (raw || "").trim().toLowerCase();
    if (!value) return null;
    const withProtocol = /^https?:\/\//.test(value) ? value : `https://${value}`;
    try {
        const url = new URL(withProtocol);
        const domain = url.hostname.replace(/^www\./, "");
        if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain)) return null;
        return { website: domain, domain };
    } catch {
        return null;
    }
}

const titleCase = (value) =>
    value
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
        .trim();

// Simulated website reader: returns sample business context for the entered domain.
export function extractBusinessFromWebsite(raw) {
    const normalized = normalizeWebsite(raw);
    if (!normalized) {
        return { ok: false, error: "Enter a valid website address, like purplebusiness.in." };
    }
    const { domain } = normalized;
    const fetchedAt = new Date().toISOString();
    const site = SAMPLE_SITES[domain];

    if (site) {
        return {
            ok: true,
            website: domain,
            data: {
                business: site.business,
                city: site.city,
                offer: site.offer,
                website: domain,
                businessContext: {
                    ...site.context,
                    source: "website",
                    fetchedAt,
                    website: domain,
                },
                images: site.images.map((key, index) => ({
                    ...SAMPLE_IMAGES[key],
                    id: `web-${domain}-${index}`,
                })),
            },
        };
    }

    const label = titleCase(domain.split(".")[0]);
    return {
        ok: true,
        website: domain,
        data: {
            business: label,
            city: "",
            offer: "",
            website: domain,
            businessContext: {
                category: "Local business",
                description: `Sample summary for ${domain}. Connect the live website reader to pull the real description, offerings and brand identity.`,
                audience: "Local customers near you",
                tone: "Friendly and clear",
                colors: [
                    { name: "Brand Purple", hex: "#6D28D9" },
                    { name: "Ink", hex: "#111318" },
                    { name: "Soft Lilac", hex: "#F5F3FF" },
                ],
                source: "website",
                fetchedAt,
                website: domain,
            },
            images: [{ ...SAMPLE_IMAGES.product, id: `web-${domain}-0` }],
        },
    };
}

export function readSignupDetails() {
    const signup = readStorageJson(SIGNUP_KEY, {}) || {};
    return {
        business: typeof signup.businessName === "string" ? signup.businessName.trim() : "",
        city: typeof signup.location === "string" ? signup.location.trim() : "",
    };
}

export function readBusinessSnapshot() {
    const saved = readStorageJson(AD_CONTEXT_KEY, null);
    const signup = readSignupDetails();
    if (!saved || typeof saved !== "object") {
        return { ...EMPTY_SNAPSHOT, business: signup.business, city: signup.city, images: [] };
    }
    return {
        business: typeof saved.business === "string" && saved.business.trim() ? saved.business : signup.business,
        city: typeof saved.city === "string" && saved.city.trim() ? saved.city : signup.city,
        offer: typeof saved.offer === "string" ? saved.offer : "",
        website: typeof saved.website === "string" ? saved.website : "",
        businessContext:
            saved.businessContext && typeof saved.businessContext === "object" ? saved.businessContext : null,
        images: Array.isArray(saved.images)
            ? saved.images
                  .filter((image) => image && typeof image.src === "string")
                  .slice(0, MAX_BUSINESS_IMAGES)
                  .map((image) => ({ ...image }))
            : [],
    };
}

export function writeBusinessSnapshot(draft) {
    writeStorageJson(AD_CONTEXT_KEY, {
        business: draft.business || "",
        city: draft.city || "",
        offer: draft.offer || "",
        website: draft.website || "",
        businessContext: draft.businessContext || null,
        images: (draft.images || []).slice(0, MAX_BUSINESS_IMAGES),
    });
}
