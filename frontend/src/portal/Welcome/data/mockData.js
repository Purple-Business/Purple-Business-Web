// Mock data extracted directly from Figma design
import tempuraMakiImg from '../assets/images/tempura-maki.png';
import salmonMakiImg from '../assets/images/salmon-maki.png';
import asparagusRollImg from '../assets/images/asparagus-roll.png';
import bentoBoxImg from '../assets/images/bento-box.png';
import matchaLatteImg from '../assets/images/matcha-latte.png';

export const merchantData = {
  businessName: "Kairo Sushi",
  brandId: "kairosushi",
  tagline: "Restaurant · ₹200–400 · Open",
  hoursText: "See hours and schedule",
  address: "3rd Floor, Food Court, GSM Mall, ICRISAT Colony, Hyderabad, 500049",
  profileOptimizationScore: 21,
  googleProfileLive: true,
  pageUrl: "purplebusiness.in/kairosushi",
  fullUrl: "https://purplebusiness.in/kairosushi",
  stats: {
    views: 147,
    clicks: 14,
    avgTime: "1 min"
  },
  reviews: {
    rating: 4.8,
    ratingTrend: "0.2↑ from last week",
    totalReviews: 47,
    unansweredReviews: 4,
  },
  aiAutomations: {
    autoReply: false,
    autoUpdatePage: false,
  },
  advantages: [
    {
      id: "reviews",
      title: "Collect Google reviews",
      description: "Build trust with customer feedback.",
      iconName: "Star"
    },
    {
      id: "ai-content",
      title: "AI automatically writes the review content for your customers",
      description: "Make it easy for customers to leave a review.",
      iconName: "Sparkles"
    },
    {
      id: "all-links",
      title: "One page with all your online links",
      description: "Keep all your links in one place.",
      iconName: "Link"
    },
    {
      id: "story",
      title: "Share your story and connect with customers",
      description: "Show what makes your business unique.",
      iconName: "Heart"
    }
  ],
  products: [
    {
      id: "item-1",
      name: "Crunchy Tempura Maki",
      price: 349,
      formattedPrice: "₹349",
      image: tempuraMakiImg,
      status: "available",
      category: "Sushi Maki"
    },
    {
      id: "item-2",
      name: "Spicy Salmon Maki",
      price: 389,
      formattedPrice: "₹389",
      image: salmonMakiImg,
      status: "available",
      category: "Sushi Maki"
    },
    {
      id: "item-3",
      name: "Truffle Asparagus Roll",
      price: 319,
      formattedPrice: "₹319",
      image: asparagusRollImg,
      status: "paused",
      statusLabel: "Paused / 86-ed",
      category: "Vegetarian Sushi"
    },
    {
      id: "item-4",
      name: "Salmon Sashimi Bento Box",
      price: 449,
      formattedPrice: "₹449",
      image: bentoBoxImg,
      status: "available",
      category: "Bento Sets"
    },
    {
      id: "item-5",
      name: "Matcha Iced Latte",
      price: 199,
      formattedPrice: "₹199",
      image: matchaLatteImg,
      status: "available",
      category: "Beverages"
    }
  ],
  metaBusinessSuite: {
    status: "Active Workspace Linked",
    isVerified: true,
    instagramHandle: "@kairosushihyd",
    facebookPage: "Kairo Sushi GSM Mall",
    followerReach: "4.2k local followers",
    followerRegion: "82% in Hyderabad (Kondapur / Hitec City)"
  },
  integrations: [
    {
      id: "whatsapp",
      name: "WhatsApp Business",
      subtitle: "Customer chats, order updates",
      status: "disconnected",
      buttonText: "Connect >"
    },
    {
      id: "payments",
      name: "Payments & QR Gateways",
      subtitle: "Pine Labs, UPI",
      status: "disconnected",
      buttonText: "Connect >"
    },
    {
      id: "pos",
      name: "POS / Billing",
      subtitle: "Integrate POS and get insights",
      status: "connected",
      statusBadge: "✓ Connected",
      buttonText: "View Statistics"
    },
    {
      id: "accounting",
      name: "Accounting & Tally",
      subtitle: "Revenue, overheads & monthly",
      status: "disconnected",
      buttonText: "Connect >"
    }
  ],
  searchConsole: {
    microsite: "kairo-japan.menu microsite",
    organicImpressions: "42,800",
    period: "28d",
    sparkline: [24, 40, 32, 56, 44, 70],
    queries: [
      {
        rank: 1,
        query: "sushi near me kondapur",
        subtext: "Rank #1 on Google",
        clicks: "1,420 clicks"
      },
      {
        rank: 2,
        query: "best sushi food court gsm m",
        subtext: "Rank #1 on Google",
        clicks: "980 clicks"
      },
      {
        rank: 3,
        query: "japanese food gsm mall hyder",
        subtext: "Rank #2 on Google",
        clicks: "610 clicks"
      }
    ]
  },
  googleAnalytics: {
    stream: "G-8X94W9271",
    status: "Not connected"
  },
  legal: {
    entity: "Kairo Sushi Hospitality LLP",
    brandTradeName: "Kairo Sushi",
    fssaiLicense: "13623014000492",
    fssaiValidity: "Valid until Nov 2026",
    gstin: "36AABCK7012L1Z8"
  },
  journeyStages: [
    { step: 1, status: "completed" },
    { step: 2, status: "completed" },
    { step: 3, status: "current" },
    { step: 4, status: "locked" },
    { step: 5, status: "locked" }
  ]
};
