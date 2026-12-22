import purpleMarkInner from './assets/purple-mark-inner.svg';
import purpleMarkOuter from './assets/purple-mark-outer.svg';
import headerDivider from './assets/header-divider.svg';
import kairoLogo from './assets/kairo-logo.png';
import closeCircle from './assets/close-circle.svg';
import starIcon from './assets/star-icon.svg';
import aiBotIcon from './assets/ai-bot-icon.svg';
import reviewPhoto1 from './assets/review-photo-1.png';
import reviewPhoto2 from './assets/review-photo-2.png';

/**
 * ============================================================================
 * BACKEND DATA CONTRACT — Reviews Page
 * ============================================================================
 *
 * A) BACKEND-OWNED DATA (grouped by endpoint)
 * ----------------------------------------------------------------------------
 * 1. GET /api/reviews
 *    Response JSON:
 *    {
 *      "businessName": "Kairo Sushi",              // string
 *      "summary": {
 *        "rating": 4.8,                            // number (0 - 5)
 *        "totalReviews": 47,                       // number
 *        "ratingDelta": "+0.2 this month",         // string
 *        "responseRate": 21,                       // number (0 - 100)
 *        "avgReplyTime": "18m",                    // string
 *        "aiAutoReplyEnabled": true                // boolean
 *      },
 *      "reviews": [
 *        {
 *          "id": "rev-1",                          // string
 *          "author": "Ananya R.",                  // string
 *          "initials": "AR",                       // string
 *          "avatarVariant": "purple",              // "purple" | "amber"
 *          "rating": 5,                            // number (1 - 5)
 *          "timeAgo": "Yesterday",                 // string
 *          "timestampOrder": 1,                    // number (sort index)
 *          "body": "Best spicy salmon maki...",    // string
 *          "helpfulCount": 6,                      // number
 *          "isHelpful": false,                     // boolean
 *          "photos": [                             // array of photo objects
 *            {
 *              "id": "p1",                         // string
 *              "label": "Photo 1",                 // string
 *              "src": "https://.../photo-1.png",   // string (image URL)
 *              "alt": "Takeaway sushi platter"     // string
 *            }
 *          ],
 *          "reply": {                              // object | null
 *            "isAi": true,                         // boolean
 *            "timeAgo": "10m ago",                 // string
 *            "text": "Thank you Ananya!..."        // string
 *          }
 *        }
 *      ]
 *    }
 *
 * 2. POST /api/reviews/:id/reply
 *    Request Body:
 *    {
 *      "text": "Thank you for visiting Kairo Sushi!" // string
 *    }
 *    Response JSON:
 *    Full updated GET /api/reviews payload (or { ok: true }, triggering re-fetch).
 *
 * 3. POST /api/reviews/:id/helpful
 *    Request Body:
 *    {
 *      "helpful": true                             // boolean
 *    }
 *    Response JSON:
 *    Full updated GET /api/reviews payload (or { ok: true }, triggering re-fetch).
 *
 * 4. PATCH /api/reviews/ai-auto-reply
 *    Request Body:
 *    {
 *      "enabled": false                            // boolean
 *    }
 *    Response JSON:
 *    Full updated GET /api/reviews payload (or { ok: true }, triggering re-fetch).
 *
 * B) FRONTEND-ONLY STATE (must NOT come from the backend)
 * ----------------------------------------------------------------------------
 * - Sheet visibility: isSheetMinimized
 * - Search, filter & sort controls: searchQuery, filterMode, sortOrder
 * - Dropdown & modal UI state: openMenuId, replyTarget, replyDraft, replyError,
 *   lightboxState ({ photos, index }), toast ({ message, variant, id })
 * - Async UI states: isLoading, isSavingReply, isTogglingAi, pendingHelpfulIds
 * - Static design text & bundled brand assets: pageTitle, pageSubtitle,
 *   searchPlaceholder, brandLine1 ("purple"), brandLine2 ("business."),
 *   bundled SVGs/images (purpleMarkInner, purpleMarkOuter, headerDivider,
 *   kairoLogo, closeCircle, starIcon, aiBotIcon)
 * ============================================================================
 */

export const ENDPOINTS = {
  getPageData: '/api/reviews',
  replyToReview: (reviewId) => `/api/reviews/${encodeURIComponent(reviewId)}/reply`,
  toggleHelpful: (reviewId) => `/api/reviews/${encodeURIComponent(reviewId)}/helpful`,
  toggleAiAutoReply: '/api/reviews/ai-auto-reply',
};

const API_BASE_URL = String(process.env.REACT_APP_API_URL || '')
  .trim()
  .replace(/\/+$/, '');

const STATIC_UI_CONFIG = {
  pageTitle: 'Customer Reviews',
  pageSubtitle: 'Monitor Google customer feedback, dish photos & AI auto-replies',
  searchPlaceholder: 'Search dish, keyword or reviewer...',
  header: {
    brandLine1: 'purple',
    brandLine2: 'business.',
    purpleMarkInner,
    purpleMarkOuter,
    headerDivider,
    kairoLogo,
    closeCircle,
  },
  icons: {
    starIcon,
    aiBotIcon,
  },
};

const INITIAL_MOCK_BACKEND_DATA = {
  businessName: 'Kairo Sushi',
  summary: {
    rating: 4.8,
    totalReviews: 47,
    ratingDelta: '+0.2 this month',
    responseRate: 21,
    avgReplyTime: '18m',
    aiAutoReplyEnabled: true,
  },
  reviews: [
    {
      id: 'rev-1',
      author: 'Ananya R.',
      initials: 'AR',
      avatarVariant: 'purple',
      rating: 5,
      timeAgo: 'Yesterday',
      timestampOrder: 1,
      body: 'Best spicy salmon maki in Hyderabad! The GSM mall kiosk is clean and service is super quick. Loved the packaging too!',
      photos: [],
      helpfulCount: 6,
      isHelpful: false,
      reply: {
        isAi: true,
        timeAgo: '10m ago',
        text: 'Thank you Ananya! We are thrilled you loved our salmon rolls. See you soon at Kairo Sushi GSM Mall!',
      },
    },
    {
      id: 'rev-2',
      author: 'Sneha M.',
      initials: 'SM',
      avatarVariant: 'amber',
      rating: 5,
      timeAgo: '1 week ago',
      timestampOrder: 2,
      body: 'Fresh ingredients and lovely packaging for takeaway. The crunch on the tempura rolls was still crisp after a 20 min drive home. Will be ordering regularly!',
      photos: [
        {
          id: 'p1',
          label: 'Photo 1',
          src: reviewPhoto1,
          alt: 'Takeaway sushi platter from Kairo Sushi',
        },
        {
          id: 'p2',
          label: 'Photo 2',
          src: reviewPhoto2,
          alt: 'Crispy tempura rolls packed in takeaway box',
        },
      ],
      helpfulCount: 11,
      isHelpful: true,
      reply: {
        isAi: true,
        timeAgo: '1w ago',
        text: 'Arigato Sneha! Delighted that our thermal takeaway pack kept your tempura crunch intact! Looking forward to your next order!',
      },
    },
    {
      id: 'rev-3',
      author: 'Karthik V.',
      initials: 'KV',
      avatarVariant: 'purple',
      rating: 4,
      timeAgo: '2 weeks ago',
      timestampOrder: 3,
      body: 'Really enjoyed the Salmon Sashimi Bento Box and Matcha Iced Latte. Seating near the food court gets busy on weekends, otherwise great value.',
      photos: [],
      helpfulCount: 3,
      isHelpful: false,
      reply: null,
    },
  ],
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

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function deriveInitials(author) {
  const parts = toStr(author).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function normalizePhoto(rawPhoto, index) {
  const photo = toObj(rawPhoto);
  return {
    id: toStr(photo.id, `photo-${index}`),
    label: toStr(photo.label),
    src: toStr(photo.src),
    alt: toStr(photo.alt),
  };
}

function normalizeReply(rawReply) {
  if (!rawReply || typeof rawReply !== 'object' || Array.isArray(rawReply)) {
    return null;
  }
  const text = toStr(rawReply.text);
  if (!text) return null;
  return {
    isAi: toBool(rawReply.isAi, false),
    timeAgo: toStr(rawReply.timeAgo),
    text,
  };
}

function normalizeReview(rawReview, index) {
  const item = toObj(rawReview);
  const author = toStr(item.author);
  const photosRaw = Array.isArray(item.photos) ? item.photos : [];
  const rating = clamp(toNum(item.rating, 0), 0, 5);

  return {
    id: toStr(item.id, `review-${index}`),
    author,
    initials: toStr(item.initials) || deriveInitials(author),
    avatarVariant: item.avatarVariant === 'amber' ? 'amber' : 'purple',
    rating,
    timeAgo: toStr(item.timeAgo),
    timestampOrder: toNum(item.timestampOrder, index),
    body: toStr(item.body),
    photos: photosRaw.map(normalizePhoto).filter((photo) => photo.src !== ''),
    helpfulCount: Math.max(0, toNum(item.helpfulCount, 0)),
    isHelpful: toBool(item.isHelpful, false),
    reply: normalizeReply(item.reply),
  };
}

/**
 * Converts any raw backend payload (including null, undefined, partial, or extra
 * unknown fields) into the exact normalized shape expected by Reviews.jsx.
 */
export function normalize(raw) {
  const source = toObj(raw?.data && typeof raw.data === 'object' ? raw.data : raw);
  const rawSummary = toObj(source.summary);
  const rawReviews = Array.isArray(source.reviews) ? source.reviews : [];

  return {
    ...STATIC_UI_CONFIG,
    header: { ...STATIC_UI_CONFIG.header },
    icons: { ...STATIC_UI_CONFIG.icons },
    businessName: toStr(source.businessName),
    summary: {
      rating: clamp(toNum(rawSummary.rating, 0), 0, 5),
      totalReviews: Math.max(0, toNum(rawSummary.totalReviews, 0)),
      ratingDelta: toStr(rawSummary.ratingDelta),
      responseRate: clamp(toNum(rawSummary.responseRate, 0), 0, 100),
      avgReplyTime: toStr(rawSummary.avgReplyTime),
      aiAutoReplyEnabled: toBool(rawSummary.aiAutoReplyEnabled, false),
    },
    reviews: rawReviews.map(normalizeReview),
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
    // Ignore storage access errors in restricted browsing contexts.
  }
  return String(process.env.REACT_APP_DEV_TOKEN || '').trim();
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
      if (errorBody?.message) {
        serverMessage = String(errorBody.message);
      }
    } catch {
      // Ignore non-JSON error responses.
    }
    throw new Error(serverMessage);
  }

  if (response.status === 204) return null;
  return response.json();
}

function hasFullPayload(payload) {
  const candidate = payload?.data && typeof payload.data === 'object' ? payload.data : payload;
  return Boolean(
    candidate &&
    typeof candidate === 'object' &&
    (Array.isArray(candidate.reviews) ||
      (candidate.summary && typeof candidate.summary === 'object'))
  );
}

/**
 * Fetches reviews page data from the backend when VITE_API_URL is configured,
 * or returns normalized mock data synchronously when VITE_API_URL is unset.
 */
export function getPageData() {
  if (!isBackendMode()) {
    return normalize(INITIAL_MOCK_BACKEND_DATA);
  }

  return request(ENDPOINTS.getPageData, { method: 'GET' }).then((payload) => normalize(payload));
}

export async function replyToReview(reviewId, text, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      reviews: (currentData?.reviews ?? []).map((item) =>
        item.id === reviewId
          ? { ...item, reply: { isAi: false, timeAgo: 'Just now', text } }
          : item
      ),
    };
  }

  const payload = await request(ENDPOINTS.replyToReview(reviewId), {
    method: 'POST',
    body: JSON.stringify({ text }),
  });

  if (hasFullPayload(payload)) {
    return normalize(payload);
  }
  return getPageData();
}

export async function toggleHelpful(reviewId, currentData) {
  const target = (currentData?.reviews ?? []).find((item) => item.id === reviewId);
  const nextHelpful = !target?.isHelpful;

  if (!isBackendMode()) {
    return {
      ...currentData,
      reviews: (currentData?.reviews ?? []).map((item) => {
        if (item.id !== reviewId) return item;
        return {
          ...item,
          isHelpful: nextHelpful,
          helpfulCount: nextHelpful
            ? toNum(item.helpfulCount, 0) + 1
            : Math.max(0, toNum(item.helpfulCount, 0) - 1),
        };
      }),
    };
  }

  const payload = await request(ENDPOINTS.toggleHelpful(reviewId), {
    method: 'POST',
    body: JSON.stringify({ helpful: nextHelpful }),
  });

  if (hasFullPayload(payload)) {
    return normalize(payload);
  }
  return getPageData();
}

export async function toggleAiAutoReply(nextEnabled, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      summary: {
        ...currentData.summary,
        aiAutoReplyEnabled: Boolean(nextEnabled),
      },
    };
  }

  const payload = await request(ENDPOINTS.toggleAiAutoReply, {
    method: 'PATCH',
    body: JSON.stringify({ enabled: Boolean(nextEnabled) }),
  });

  if (hasFullPayload(payload)) {
    return normalize(payload);
  }
  return getPageData();
}
