export const BRAND_ASSETS_BASE = `${process.env.PUBLIC_URL || ""}/assets/app/business/brand-details`;

export const DEFAULT_BRAND_DETAILS = {
  name: "Kairo Sushi",
  logoSrc: `${BRAND_ASSETS_BASE}/brand-logo-card.svg`,
  logoHasCardFrame: true,
  colors: [
    { name: "Brand Red", hex: "#ED1B2A", bordered: false },
    { name: "Brand Black", hex: "#000000", bordered: false },
    { name: "Brand White", hex: "#FFFFFF", bordered: true },
  ],
  fonts: "Poppins, Heebo",
  platforms: [
    {
      id: "store",
      label: "Storefront",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-store.svg`,
      url: null,
    },
    {
      id: "website",
      label: "Website",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-website.svg`,
      url: null,
    },
    {
      id: "zomato",
      label: "Zomato",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-zomato.svg`,
      url: null,
    },
    {
      id: "swiggy",
      label: "Swiggy",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-swiggy.svg`,
      url: null,
    },
    {
      id: "justdial",
      label: "Justdial",
      iconSrc: `${BRAND_ASSETS_BASE}/platform-justdial.svg`,
      url: null,
    },
  ],
};
