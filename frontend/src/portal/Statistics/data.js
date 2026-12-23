import purpleMarkInner from './assets/purple-mark-inner.svg';
import purpleMarkOuter from './assets/purple-mark-outer.svg';
import headerDivider from './assets/header-divider.svg';
import kairoLogo from './assets/kairo-logo.png';
import closeCircle from './assets/close-circle.svg';

/**
 * ============================================================================
 * BACKEND DATA CONTRACT — Statistics Page
 * ============================================================================
 *
 * A) BACKEND-OWNED DATA (grouped by endpoint)
 * ----------------------------------------------------------------------------
 * 1. GET /api/statistics
 *    Accepted Query Parameters:
 *      - range: "today" | "7d" | "mtd" | "custom"
 *      - from:  "YYYY-MM-DD" (when range=custom)
 *      - to:    "YYYY-MM-DD" (when range=custom)
 *
 *    Response JSON:
 *    {
 *      "businessName": "Kairo Sushi",              // string
 *      "range": "today",                           // "today" | "7d" | "mtd" | "custom"
 *      "updatedAt": "2026-12-13T11:20:00Z",        // string (ISO timestamp)
 *      "summary": {
 *        "salesAmount": 38450,                     // number (raw INR)
 *        "totalOrders": 142,                       // number
 *        "avgOrderValue": 270,                     // number (raw INR)
 *        "previousSalesAmount": 34200              // number (optional comparison)
 *      },
 *      "channels": [
 *        {
 *          "id": "dine-in",                        // string
 *          "name": "Dine-in Counter",              // string
 *          "subtitle": "Orders completed",         // string (suffix after count)
 *          "ordersCount": 58,                      // number
 *          "revenue": 16800,                       // number (raw INR)
 *          "sharePercent": 44,                     // number (0 - 100)
 *          "isLive": false,                        // boolean (shows green dot)
 *          "tone": "purple"                        // "purple" | "amber" | "red" | "green"
 *        }
 *      ],
 *      "heatmap": [
 *        {
 *          "id": "slot-11",                        // string
 *          "label": "11 AM",                       // string (axis label)
 *          "orders": 6,                            // number
 *          "revenue": 1620,                        // number (raw INR)
 *          "isPeak": false                         // boolean
 *        }
 *      ]
 *    }
 *
 * B) FRONTEND-ONLY STATE (must NOT come from the backend)
 * ----------------------------------------------------------------------------
 * - Selected range tab & custom date picker inputs: activeRange, customFrom,
 *   customTo, rangeError
 * - Active chart metric & hovered point: chartMetric ("orders" | "revenue"),
 *   hoveredPointIndex
 * - Channel sorting, search & modal UI: channelSort ("revenue" | "orders"),
 *   selectedChannel, isSheetMinimized, isLoading, toast
 * - Static design labels & bundled brand assets: pageTitle ("Business Statistics"),
 *   salesLabel ("Sales"), totalOrdersLabel ("Total Orders"), aovLabel
 *   ("Avg. Order Value"), heatmapTitle ("Order Volume Heatmap"), brandLine1,
 *   brandLine2, bundled SVGs/logo (purpleMarkInner, purpleMarkOuter,
 *   headerDivider, kairoLogo, closeCircle)
 * ============================================================================
 */

export const ENDPOINTS = {
  getStatistics: '/api/statistics',
};

const API_BASE_URL = String(process.env.REACT_APP_API_URL || '')
  .trim()
  .replace(/\/+$/, '');

const STATIC_UI_CONFIG = {
  pageTitle: 'Business Statistics',
  salesLabel: 'Sales',
  totalOrdersLabel: 'Total Orders',
  aovLabel: 'Avg. Order Value',
  heatmapTitle: 'Order Volume Heatmap',
  header: {
    brandLine1: 'purple',
    brandLine2: 'business.',
    purpleMarkInner,
    purpleMarkOuter,
    headerDivider,
    kairoLogo,
    closeCircle,
  },
};

const MOCK_BY_RANGE = {
  today: {
    businessName: 'Kairo Sushi',
    range: 'today',
    updatedAt: '2026-12-13T11:20:00Z',
    summary: {
      salesAmount: 38450,
      totalOrders: 142,
      avgOrderValue: 270,
      previousSalesAmount: 34200,
    },
    channels: [
      {
        id: 'dine-in',
        name: 'Dine-in Counter',
        subtitle: 'Orders completed',
        ordersCount: 58,
        revenue: 16800,
        sharePercent: 44,
        isLive: false,
        tone: 'purple',
      },
      {
        id: 'swiggy',
        name: 'Swiggy Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 48,
        revenue: 12400,
        sharePercent: 32,
        isLive: true,
        tone: 'amber',
      },
      {
        id: 'zomato',
        name: 'Zomato Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 28,
        revenue: 7250,
        sharePercent: 19,
        isLive: true,
        tone: 'red',
      },
      {
        id: 'google-wa',
        name: 'Google & WhatsApp',
        subtitle: 'Direct Pickups',
        ordersCount: 8,
        revenue: 2000,
        sharePercent: 5,
        isLive: false,
        tone: 'green',
      },
    ],
    heatmap: [
      { id: 'h1', label: '11 AM', orders: 4, revenue: 1080, isPeak: false },
      { id: 'h2', label: '', orders: 8, revenue: 2160, isPeak: false },
      { id: 'h3', label: '1:30 PM', orders: 14, revenue: 3780, isPeak: false },
      { id: 'h4', label: '', orders: 36, revenue: 9720, isPeak: true },
      { id: 'h5', label: '4 PM', orders: 12, revenue: 3240, isPeak: false },
      { id: 'h6', label: '6 PM', orders: 15, revenue: 4050, isPeak: false },
      { id: 'h7', label: '', orders: 29, revenue: 7830, isPeak: false },
      { id: 'h8', label: '8:30 PM', orders: 42, revenue: 11340, isPeak: true },
      { id: 'h9', label: '', orders: 26, revenue: 7020, isPeak: false },
      { id: 'h10', label: '11 PM', orders: 14, revenue: 3780, isPeak: false },
    ],
  },
  '7d': {
    businessName: 'Kairo Sushi',
    range: '7d',
    updatedAt: '2026-12-13T11:20:00Z',
    summary: {
      salesAmount: 248900,
      totalOrders: 894,
      avgOrderValue: 278,
      previousSalesAmount: 221400,
    },
    channels: [
      {
        id: 'dine-in',
        name: 'Dine-in Counter',
        subtitle: 'Orders completed',
        ordersCount: 372,
        revenue: 109500,
        sharePercent: 44,
        isLive: false,
        tone: 'purple',
      },
      {
        id: 'swiggy',
        name: 'Swiggy Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 286,
        revenue: 77160,
        sharePercent: 31,
        isLive: true,
        tone: 'amber',
      },
      {
        id: 'zomato',
        name: 'Zomato Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 184,
        revenue: 47290,
        sharePercent: 19,
        isLive: true,
        tone: 'red',
      },
      {
        id: 'google-wa',
        name: 'Google & WhatsApp',
        subtitle: 'Direct Pickups',
        ordersCount: 52,
        revenue: 14950,
        sharePercent: 6,
        isLive: false,
        tone: 'green',
      },
    ],
    heatmap: [
      { id: 'd1', label: 'Mon', orders: 98, revenue: 27240, isPeak: false },
      { id: 'd2', label: 'Tue', orders: 106, revenue: 29460, isPeak: false },
      { id: 'd3', label: 'Wed', orders: 118, revenue: 32800, isPeak: false },
      { id: 'd4', label: 'Thu', orders: 124, revenue: 34470, isPeak: false },
      { id: 'd5', label: 'Fri', orders: 152, revenue: 42250, isPeak: true },
      { id: 'd6', label: 'Sat', orders: 164, revenue: 45590, isPeak: true },
      { id: 'd7', label: 'Sun', orders: 132, revenue: 37090, isPeak: false },
    ],
  },
  mtd: {
    businessName: 'Kairo Sushi',
    range: 'mtd',
    updatedAt: '2026-12-13T11:20:00Z',
    summary: {
      salesAmount: 984200,
      totalOrders: 3480,
      avgOrderValue: 283,
      previousSalesAmount: 892000,
    },
    channels: [
      {
        id: 'dine-in',
        name: 'Dine-in Counter',
        subtitle: 'Orders completed',
        ordersCount: 1460,
        revenue: 433048,
        sharePercent: 44,
        isLive: false,
        tone: 'purple',
      },
      {
        id: 'swiggy',
        name: 'Swiggy Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 1110,
        revenue: 314944,
        sharePercent: 32,
        isLive: true,
        tone: 'amber',
      },
      {
        id: 'zomato',
        name: 'Zomato Delivery',
        subtitle: 'Orders delivered',
        ordersCount: 682,
        revenue: 177156,
        sharePercent: 18,
        isLive: true,
        tone: 'red',
      },
      {
        id: 'google-wa',
        name: 'Google & WhatsApp',
        subtitle: 'Direct Pickups',
        ordersCount: 228,
        revenue: 59052,
        sharePercent: 6,
        isLive: false,
        tone: 'green',
      },
    ],
    heatmap: [
      { id: 'w1', label: 'Wk 1', orders: 740, revenue: 209420, isPeak: false },
      { id: 'w2', label: 'Wk 2', orders: 860, revenue: 243380, isPeak: false },
      { id: 'w3', label: 'Wk 3', orders: 990, revenue: 280170, isPeak: true },
      { id: 'w4', label: 'Wk 4', orders: 890, revenue: 251230, isPeak: false },
    ],
  },
};

function toStr(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function toNum(value, fallback = 0) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function toBool(value, fallback = false) {
  return typeof value === 'boolean' ? value : fallback;
}

function toObj(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

export function formatCurrency(amount) {
  const num = Math.max(0, toNum(amount, 0));
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

export function formatCompactNumber(value) {
  const num = toNum(value, 0);
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(Math.round(num));
}

export function computeGrowthPercent(current, previous) {
  const curr = toNum(current, 0);
  const prev = toNum(previous, 0);
  if (prev <= 0) return 0;
  return Math.round(((curr - prev) / prev) * 100);
}

function normalizeChannel(rawChannel, index, totalRevenue) {
  const ch = toObj(rawChannel);
  const revenue = Math.max(0, toNum(ch.revenue, 0));
  const rawShare = toNum(ch.sharePercent, -1);
  const derivedShare =
    rawShare >= 0
      ? Math.min(100, rawShare)
      : totalRevenue > 0
      ? Math.round((revenue / totalRevenue) * 100)
      : 0;
  const validTone = ['purple', 'amber', 'red', 'green'].includes(ch.tone)
    ? ch.tone
    : 'purple';

  return {
    id: toStr(ch.id, `channel-${index}`),
    name: toStr(ch.name),
    subtitle: toStr(ch.subtitle),
    ordersCount: Math.max(0, toNum(ch.ordersCount, 0)),
    revenue,
    sharePercent: derivedShare,
    isLive: toBool(ch.isLive, false),
    tone: validTone,
  };
}

function normalizeHeatmapPoint(rawPoint, index) {
  const pt = toObj(rawPoint);
  return {
    id: toStr(pt.id, `pt-${index}`),
    label: toStr(pt.label),
    orders: Math.max(0, toNum(pt.orders, 0)),
    revenue: Math.max(0, toNum(pt.revenue, 0)),
    isPeak: toBool(pt.isPeak, false),
  };
}

/**
 * Converts any raw backend payload (including null, undefined, partial, or extra
 * unknown fields) into the exact normalized shape expected by Statistics.jsx.
 */
export function normalize(raw) {
  const source = toObj(raw?.data && typeof raw.data === 'object' ? raw.data : raw);
  const rawSummary = toObj(source.summary);
  const rawChannels = Array.isArray(source.channels) ? source.channels : [];
  const rawHeatmap = Array.isArray(source.heatmap) ? source.heatmap : [];

  const salesAmount = Math.max(0, toNum(rawSummary.salesAmount, 0));
  const totalOrders = Math.max(0, toNum(rawSummary.totalOrders, 0));
  const avgOrderValue =
    toNum(rawSummary.avgOrderValue, -1) >= 0
      ? Math.max(0, toNum(rawSummary.avgOrderValue, 0))
      : totalOrders > 0
      ? Math.round(salesAmount / totalOrders)
      : 0;

  return {
    ...STATIC_UI_CONFIG,
    header: { ...STATIC_UI_CONFIG.header },
    businessName: toStr(source.businessName),
    range: toStr(source.range, 'today'),
    updatedAt: toStr(source.updatedAt),
    summary: {
      salesAmount,
      totalOrders,
      avgOrderValue,
      previousSalesAmount: Math.max(0, toNum(rawSummary.previousSalesAmount, 0)),
    },
    channels: rawChannels.map((ch, idx) => normalizeChannel(ch, idx, salesAmount)),
    heatmap: rawHeatmap.map(normalizeHeatmapPoint),
  };
}

export function isBackendMode() {
  return Boolean(API_BASE_URL);
}

export function getEmptyPageData() {
  return normalize(null);
}

function getAuthToken() {
  try {
    const stored = window.localStorage?.getItem('auth_token');
    if (stored) return stored;
  } catch {
    // Ignore storage access errors.
  }
  return String(process.env.REACT_APP_DEV_TOKEN || '').trim();
}

function buildQueryString({ range = 'today', from = '', to = '' } = {}) {
  const params = new URLSearchParams();
  params.set('range', range);
  if (range === 'custom' && from && to) {
    params.set('from', from);
    params.set('to', to);
  }
  return params.toString();
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let serverMessage = `Request failed (${response.status})`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) serverMessage = String(errorBody.message);
    } catch {
      // Ignore non-JSON error responses.
    }
    throw new Error(serverMessage);
  }

  if (response.status === 204) return null;
  return response.json();
}

function buildCustomMockData(from, to) {
  const fromMs = Date.parse(from);
  const toMs = Date.parse(to);
  const diffDays =
    Number.isFinite(fromMs) && Number.isFinite(toMs) && toMs >= fromMs
      ? Math.max(1, Math.round((toMs - fromMs) / 86400000) + 1)
      : 3;
  const factor = Math.min(30, diffDays);
  const base = MOCK_BY_RANGE.today;
  const salesAmount = base.summary.salesAmount * factor;
  const totalOrders = base.summary.totalOrders * factor;

  return {
    ...base,
    range: 'custom',
    summary: {
      salesAmount,
      totalOrders,
      avgOrderValue: totalOrders > 0 ? Math.round(salesAmount / totalOrders) : 0,
      previousSalesAmount: Math.round(salesAmount * 0.9),
    },
    channels: base.channels.map((ch) => ({
      ...ch,
      ordersCount: ch.ordersCount * factor,
      revenue: ch.revenue * factor,
    })),
    heatmap: base.heatmap.map((pt) => ({
      ...pt,
      orders: pt.orders * factor,
      revenue: pt.revenue * factor,
    })),
  };
}

export function getPageData(params = { range: 'today' }) {
  const { range = 'today', from = '', to = '' } = params;

  if (!isBackendMode()) {
    if (range === 'custom') {
      return normalize(buildCustomMockData(from, to));
    }
    return normalize(MOCK_BY_RANGE[range] || MOCK_BY_RANGE.today);
  }

  const query = buildQueryString({ range, from, to });
  return request(`${ENDPOINTS.getStatistics}?${query}`, { method: 'GET' }).then((payload) =>
    normalize(payload)
  );
}
