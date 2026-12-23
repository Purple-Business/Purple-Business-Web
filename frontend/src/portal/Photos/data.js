import purpleMarkInner from './assets/purple-mark-inner.svg';
import purpleMarkOuter from './assets/purple-mark-outer.svg';
import headerDivider from './assets/header-divider.svg';
import kairoLogo from './assets/kairo-logo.png';
import closeCircle from './assets/close-circle.svg';
import photoStorefront from './assets/photo-storefront.png';
import photoCounter from './assets/photo-counter.png';
import photoHygiene from './assets/photo-hygiene.png';
import photoPackaging from './assets/photo-packaging.png';

/**
 * ============================================================================
 * BACKEND DATA CONTRACT — Photos Page
 * ============================================================================
 *
 * A) BACKEND-OWNED DATA (grouped by endpoint)
 * ----------------------------------------------------------------------------
 * 1. GET /api/photos
 *    Response JSON:
 *    {
 *      "businessName": "Kairo Sushi",              // string
 *      "categories": [                             // array of category strings
 *        "Storefront", "Counter", "Hygiene", "Packaging"
 *      ],
 *      "photos": [
 *        {
 *          "id": "ph-1",                           // string
 *          "url": "https://.../front.jpg",         // string (full image URL)
 *          "thumbnail_url": "https://.../sm.jpg",  // string (thumbnail URL)
 *          "caption": "GSM Mall Front",            // string
 *          "category": "Storefront",               // string
 *          "views_count": 14200,                   // number
 *          "views_label": "14.2k views",           // string (optional display label)
 *          "is_verified": true,                    // boolean
 *          "is_cover": true,                       // boolean
 *          "created_at": "2026-11-20T10:15:00Z"    // string (ISO timestamp)
 *        }
 *      ]
 *    }
 *
 * 2. POST /api/photos/upload (multipart/form-data)
 *    Request FormData:
 *      - file: File (jpg | png | webp, max 5 MB)
 *      - caption: string
 *      - category: string
 *    Response JSON:
 *      Full GET /api/photos payload OR { photo: { id, url, thumbnail_url, caption, category, is_cover, created_at } }
 *
 * 3. DELETE /api/photos/:id
 *    Request Body: none
 *    Response JSON: Full GET /api/photos payload (or { ok: true }, triggering re-fetch).
 *
 * 4. PATCH /api/photos/:id/cover
 *    Request Body: { "is_cover": true }            // boolean
 *    Response JSON: Full GET /api/photos payload (or { ok: true }, triggering re-fetch).
 *
 * 5. PATCH /api/photos/:id
 *    Request Body: { "caption": "New Caption" }    // string
 *    Response JSON: Full GET /api/photos payload (or { ok: true }, triggering re-fetch).
 *
 * 6. PATCH /api/photos/reorder
 *    Request Body: { "ordered_ids": ["ph-2", "ph-1", ...] } // string[]
 *    Response JSON: Full GET /api/photos payload (or { ok: true }, triggering re-fetch).
 *
 * B) FRONTEND-ONLY STATE (must NOT come from the backend)
 * ----------------------------------------------------------------------------
 * - Filter, search & sort UI controls: activeCategory, searchQuery, sortOrder
 * - Multi-select & lightbox controls: selectedIds, isSelectMode, lightboxIndex
 * - Menus & modal drafts: openMenuId, uploadDraft ({ file, previewUrl, caption,
 *   category }), renameTarget, renameInput, renameError, deleteTarget, toast
 * - Async UI states: isUploading, isRenaming, isDeleting, isReordering,
 *   pendingCoverIds
 * - Static design labels & bundled brand assets: uploadTitle, uploadSubtitle,
 *   takePhotoLabel, browseFilesLabel, sectionTitle, brandLine1, brandLine2,
 *   bundled SVGs/logo (purpleMarkInner, purpleMarkOuter, headerDivider,
 *   kairoLogo, closeCircle)
 * ============================================================================
 */

export const ENDPOINTS = {
  getPhotos: '/api/photos',
  uploadPhoto: '/api/photos/upload',
  deletePhoto: (id) => `/api/photos/${encodeURIComponent(id)}`,
  setCover: (id) => `/api/photos/${encodeURIComponent(id)}/cover`,
  renamePhoto: (id) => `/api/photos/${encodeURIComponent(id)}`,
  reorderPhotos: '/api/photos/reorder',
};

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const API_BASE_URL = String(process.env.REACT_APP_API_URL || '')
  .trim()
  .replace(/\/+$/, '');

const STATIC_UI_CONFIG = {
  uploadTitle: 'Upload Storefront or Dish Photos',
  uploadSubtitle: 'Auto-compressed, watermarked & geotagged for optimal Google Search rank',
  takePhotoLabel: 'Take Photo',
  browseFilesLabel: 'Browse Files',
  sectionTitle: 'Store Media Assets',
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

const INITIAL_MOCK_BACKEND_DATA = {
  businessName: 'Kairo Sushi',
  categories: ['Storefront', 'Counter', 'Hygiene', 'Packaging'],
  photos: [
    {
      id: 'ph-1',
      url: photoStorefront,
      thumbnail_url: photoStorefront,
      caption: 'GSM Mall Front',
      category: 'Storefront',
      views_count: 14200,
      views_label: '14.2k views',
      is_verified: true,
      is_cover: true,
      created_at: '2026-11-18T09:00:00Z',
    },
    {
      id: 'ph-2',
      url: photoCounter,
      thumbnail_url: photoCounter,
      caption: 'Counter 120 sq ft',
      category: 'Counter',
      views_count: 9800,
      views_label: '9.8k views',
      is_verified: true,
      is_cover: false,
      created_at: '2026-11-19T11:30:00Z',
    },
    {
      id: 'ph-3',
      url: photoHygiene,
      thumbnail_url: photoHygiene,
      caption: 'Prep Station',
      category: 'Hygiene',
      views_count: 6400,
      views_label: '6.4k views',
      is_verified: true,
      is_cover: false,
      created_at: '2026-11-21T14:15:00Z',
    },
    {
      id: 'ph-4',
      url: photoPackaging,
      thumbnail_url: photoPackaging,
      caption: 'Eco Bento Box',
      category: 'Packaging',
      views_count: 18100,
      views_label: '18.1k views',
      is_verified: true,
      is_cover: false,
      created_at: '2026-11-22T17:45:00Z',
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

function formatViewsLabel(viewsCount, explicitLabel) {
  if (explicitLabel) return explicitLabel;
  if (viewsCount >= 1000) {
    return `${(viewsCount / 1000).toFixed(1).replace(/\.0$/, '')}k views`;
  }
  return `${viewsCount} views`;
}

function normalizePhoto(rawPhoto, index) {
  const item = toObj(rawPhoto);
  const url = toStr(item.url);
  const thumbnailUrl = toStr(item.thumbnail_url ?? item.thumbnailUrl) || url;
  const viewsCount = Math.max(0, toNum(item.views_count ?? item.viewsCount, 0));
  const explicitViewsLabel = toStr(item.views_label ?? item.viewsLabel);

  return {
    id: toStr(item.id, `photo-${index}`),
    url,
    thumbnailUrl,
    caption: toStr(item.caption),
    category: toStr(item.category),
    viewsCount,
    viewsLabel: formatViewsLabel(viewsCount, explicitViewsLabel),
    isVerified: toBool(item.is_verified ?? item.isVerified, true),
    isCover: toBool(item.is_cover ?? item.isCover, false),
    createdAt: toStr(item.created_at ?? item.createdAt),
  };
}

/**
 * Converts any raw backend payload (including null, undefined, partial, or extra
 * unknown fields) into the exact normalized shape expected by Photos.jsx.
 */
export function normalize(raw) {
  const source = toObj(raw?.data && typeof raw.data === 'object' ? raw.data : raw);
  const rawPhotos = Array.isArray(source.photos) ? source.photos : [];
  const rawCategories = Array.isArray(source.categories) ? source.categories : [];

  return {
    ...STATIC_UI_CONFIG,
    header: { ...STATIC_UI_CONFIG.header },
    businessName: toStr(source.businessName),
    categories: rawCategories.filter((c) => typeof c === 'string' && c.trim() !== ''),
    photos: rawPhotos.map(normalizePhoto),
  };
}

export function isBackendMode() {
  return Boolean(API_BASE_URL);
}

export function getEmptyPageData() {
  return normalize(null);
}

export function validateUploadFile(file) {
  if (!file) return 'Please choose an image file.';
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Only JPG, PNG, and WebP images are allowed.';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'File size must be 5 MB or less.';
  }
  return '';
}

function getAuthToken() {
  try {
    const stored = window.localStorage?.getItem('auth_token');
    if (stored) return stored;
  } catch {
    // Ignore storage access errors in restricted contexts.
  }
  return String(process.env.REACT_APP_DEV_TOKEN || '').trim();
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    Accept: 'application/json',
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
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
  return Boolean(candidate && typeof candidate === 'object' && Array.isArray(candidate.photos));
}

export function getPageData() {
  if (!isBackendMode()) {
    return normalize(INITIAL_MOCK_BACKEND_DATA);
  }
  return request(ENDPOINTS.getPhotos, { method: 'GET' }).then((payload) => normalize(payload));
}

export async function uploadPhoto({ file, caption, category }, currentData) {
  const validationError = validateUploadFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  if (!isBackendMode()) {
    const objectUrl = URL.createObjectURL(file);
    const newPhoto = normalizePhoto(
      {
        id: `ph-${Date.now()}`,
        url: objectUrl,
        thumbnail_url: objectUrl,
        caption: toStr(caption).trim() || file.name,
        category: toStr(category) || 'Storefront',
        views_count: 0,
        views_label: '0 views',
        is_verified: true,
        is_cover: false,
        created_at: new Date().toISOString(),
      },
      0
    );
    const categories = currentData?.categories ?? [];
    const nextCategories = categories.includes(newPhoto.category)
      ? categories
      : [...categories, newPhoto.category];
    return {
      ...currentData,
      categories: nextCategories,
      photos: [newPhoto, ...(currentData?.photos ?? [])],
    };
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('caption', toStr(caption).trim());
  formData.append('category', toStr(category));

  const payload = await request(ENDPOINTS.uploadPhoto, {
    method: 'POST',
    body: formData,
  });

  if (hasFullPayload(payload)) return normalize(payload);
  const singlePhoto = payload?.photo || payload?.data?.photo;
  if (singlePhoto && typeof singlePhoto === 'object') {
    const normalized = normalizePhoto(singlePhoto, 0);
    return {
      ...currentData,
      photos: [normalized, ...(currentData?.photos ?? [])],
    };
  }
  return getPageData();
}

export async function deletePhoto(photoId, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      photos: (currentData?.photos ?? []).filter((p) => p.id !== photoId),
    };
  }

  const payload = await request(ENDPOINTS.deletePhoto(photoId), { method: 'DELETE' });
  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function setCoverPhoto(photoId, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      photos: (currentData?.photos ?? []).map((p) => ({
        ...p,
        isCover: p.id === photoId,
      })),
    };
  }

  const payload = await request(ENDPOINTS.setCover(photoId), {
    method: 'PATCH',
    body: JSON.stringify({ is_cover: true }),
  });
  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function renamePhoto(photoId, caption, currentData) {
  const cleanCaption = toStr(caption).trim();
  if (!isBackendMode()) {
    return {
      ...currentData,
      photos: (currentData?.photos ?? []).map((p) =>
        p.id === photoId ? { ...p, caption: cleanCaption } : p
      ),
    };
  }

  const payload = await request(ENDPOINTS.renamePhoto(photoId), {
    method: 'PATCH',
    body: JSON.stringify({ caption: cleanCaption }),
  });
  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function reorderPhotos(orderedIds, currentData) {
  if (!isBackendMode()) {
    const map = new Map((currentData?.photos ?? []).map((p) => [p.id, p]));
    const reordered = orderedIds.map((id) => map.get(id)).filter(Boolean);
    return { ...currentData, photos: reordered };
  }

  const payload = await request(ENDPOINTS.reorderPhotos, {
    method: 'PATCH',
    body: JSON.stringify({ ordered_ids: orderedIds }),
  });
  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}
