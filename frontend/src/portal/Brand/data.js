import heroBoothImg from './assets/hero-booth.png';
import kairoLogoImg from './assets/kairo-logo.png';
import purpleMarkInner from './assets/purple-mark-inner.svg';
import purpleMarkOuter from './assets/purple-mark-outer.svg';
import headerDivider from './assets/header-divider.svg';
import closeCircleImg from './assets/close-circle.svg';
import swatchRed from './assets/swatch-red.svg';
import swatchBlack from './assets/swatch-black.svg';
import swatchWhite from './assets/swatch-white.svg';
import storeIcon from './assets/store-icon.svg';
import websiteIcon from './assets/website-icon.svg';
import zomatoLogo from './assets/zomato-logo.svg';
import swiggyLogo from './assets/swiggy-logo.svg';
import justdialLogo from './assets/justdial-logo.svg';

const INITIAL_BRAND_DATA = {
  pageTitle: 'Brand details',
  pageSubtitle: 'Official brand identity, palette, typography & storefront channels',
  businessName: 'Kairo Sushi',
  backdrop: {
    brandLine1: 'purple',
    brandLine2: 'business.',
    purpleMarkInner,
    purpleMarkOuter,
    headerDivider,
    heroBoothImg,
    closeCircleImg,
  },
  logo: {
    src: kairoLogoImg,
    alt: 'Kairo Sushi logo',
    fileName: 'kairo-sushi-logo.png',
    dimensions: '512 × 212 px',
  },
  colors: [
    {
      id: 'kairo-crimson',
      name: 'Kairo Crimson',
      hex: '#E71925',
      role: 'Primary Brand Accent',
      swatchImg: swatchRed,
    },
    {
      id: 'sumi-black',
      name: 'Sumi Black',
      hex: '#000000',
      role: 'Ink & Typography',
      swatchImg: swatchBlack,
    },
    {
      id: 'shiro-white',
      name: 'Shiro White',
      hex: '#FFFFFF',
      role: 'Clean Surface Canvas',
      swatchImg: swatchWhite,
      isLight: true,
    },
  ],
  fonts: {
    displayLabel: 'Poppins, Heebo',
    primary: 'Poppins',
    secondary: 'Heebo',
    pairings: [
      {
        name: 'Poppins',
        role: 'Display & Headings',
        weights: '500 Medium • 600 SemiBold • 700 Bold',
        sampleText: 'Handcrafted Maki, Sashimi & Artisan Bento',
      },
      {
        name: 'Heebo',
        role: 'Body & Menu Copy',
        weights: '400 Regular • 500 Medium',
        sampleText: '3rd Floor, Food Court, GSM Mall, ICRISAT Colony, Hyderabad',
      },
    ],
  },
  platformsHeadingPrefix: 'Where can you find',
  platforms: [
    {
      id: 'store',
      name: 'Storefront',
      category: 'Dine-in & Takeaway Counter',
      icon: storeIcon,
      width: 32,
      height: 32,
      connected: true,
      url: '3rd Floor, Food Court, GSM Mall, Hyderabad 500049',
    },
    {
      id: 'website',
      name: 'Website',
      category: 'Official Microsite',
      icon: websiteIcon,
      width: 32,
      height: 32,
      connected: true,
      url: 'https://purplebusiness.in/kairosushi',
    },
    {
      id: 'zomato',
      name: 'Zomato',
      category: 'Food Delivery & Dining',
      icon: zomatoLogo,
      width: 46,
      height: 10,
      connected: true,
      url: 'https://www.zomato.com/hyderabad/kairo-sushi-miyapur',
    },
    {
      id: 'swiggy',
      name: 'Swiggy',
      category: 'Online Ordering',
      icon: swiggyLogo,
      width: 34,
      height: 34,
      connected: true,
      url: 'https://www.swiggy.com/city/hyderabad/kairo-sushi',
    },
    {
      id: 'justdial',
      name: 'Justdial',
      category: 'Local Business Directory',
      icon: justdialLogo,
      width: 46,
      height: 12.05,
      connected: false,
      url: 'https://www.justdial.com/Hyderabad/Kairo-Sushi',
    },
  ],
};

/**
 * Returns a fresh copy of the Brand page data.
 * Replace the body of this function with a backend fetch when integrating an API.
 */
export function getPageData() {
  return {
    ...INITIAL_BRAND_DATA,
    backdrop: { ...INITIAL_BRAND_DATA.backdrop },
    logo: { ...INITIAL_BRAND_DATA.logo },
    colors: INITIAL_BRAND_DATA.colors.map((color) => ({ ...color })),
    fonts: {
      ...INITIAL_BRAND_DATA.fonts,
      pairings: INITIAL_BRAND_DATA.fonts.pairings.map((item) => ({ ...item })),
    },
    platforms: INITIAL_BRAND_DATA.platforms.map((platform) => ({ ...platform })),
  };
}
