export const DEFAULT_SEARCH_CONSOLE = {
  connected: false,
  siteLabel: "kairo-japan.menu microsite",
  periodLabel: "28d",
  impressions: 42800,
  isSampleData: true,
  bars: [
    { height: 16, opacity: 0.2 },
    { height: 24, opacity: 0.3 },
    { height: 20, opacity: 0.4 },
    { height: 32, opacity: 0.6 },
    { height: 26, opacity: 0.7 },
    { height: 40, opacity: 1 },
  ],
  queries: [
    {
      rankIndex: 1,
      query: "sushi near me kondapur",
      rankText: "Rank #1 on Google",
      rankTone: "green",
      clicks: 1420,
    },
    {
      rankIndex: 2,
      query: "best sushi food court gsm mall",
      rankText: "Rank #1 on Google",
      rankTone: "green",
      clicks: 980,
    },
    {
      rankIndex: 3,
      query: "japanese food gsm mall hyderabad",
      rankText: "Rank #2 on Google",
      rankTone: "purple",
      clicks: 610,
    },
  ],
};

export const DEFAULT_GA4 = {
  streamId: "G-8X94W9271",
  connected: false,
};
