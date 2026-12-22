import purpleMarkInner from './assets/purple-mark-inner.svg';
import purpleMarkOuter from './assets/purple-mark-outer.svg';
import headerDivider from './assets/header-divider.svg';
import kairoLogo from './assets/kairo-logo.png';
import heroBooth from './assets/hero-booth.png';
import closeCircle from './assets/close-circle.svg';

/**
 * ============================================================================
 * BACKEND DATA CONTRACT — Timings Page
 * ============================================================================
 *
 * A) BACKEND-OWNED DATA (grouped by endpoint)
 * ----------------------------------------------------------------------------
 * 1. GET /api/timings
 *    Response JSON:
 *    {
 *      "businessName": "Kairo Sushi",              // string
 *      "isOpenNow": true,                          // boolean
 *      "currentHoursSummary": "11AM to 11PM",      // string
 *      "days": [
 *        {
 *          "id": "mon",                            // string ("mon".."sun")
 *          "shortLabel": "Mon",                    // string
 *          "fullName": "Monday",                   // string
 *          "isOpen": true,                         // boolean
 *          "isSplit": true,                        // boolean
 *          "note": "",                             // string (e.g. "(Continuous)")
 *          "tag": "Split Shift",                   // string (e.g. "Split Shift", "Late", "Weekend")
 *          "tagVariant": "green",                  // "green" | "purple" | "amber" | "neutral"
 *          "isWeekend": false,                     // boolean
 *          "slots": [                              // array of time slot objects
 *            {
 *              "id": "lunch",                      // string
 *              "label": "Lunch Service",           // string
 *              "start": "11:30",                   // string ("HH:MM" 24h)
 *              "end": "15:30"                      // string ("HH:MM" 24h)
 *            }
 *          ]
 *        }
 *      ],
 *      "holidays": [
 *        {
 *          "id": "hol-1",                          // string
 *          "date": "2026-12-25",                   // string ("YYYY-MM-DD")
 *          "title": "Christmas Day",               // string
 *          "isClosed": false,                      // boolean
 *          "start": "12:00",                       // string ("HH:MM" 24h)
 *          "end": "22:00"                          // string ("HH:MM" 24h)
 *        }
 *      ]
 *    }
 *
 * 2. PATCH /api/timings/days/:id/toggle
 *    Request Body: { "isOpen": false }             // boolean
 *    Response JSON: Full GET /api/timings payload (or { ok: true }, triggering re-fetch).
 *
 * 3. PUT /api/timings/days/:id
 *    Request Body:
 *    {
 *      "isOpen": true,                             // boolean
 *      "slots": [                                  // array of { id, label, start, end }
 *        { "id": "lunch", "label": "Lunch Service", "start": "11:30", "end": "15:30" }
 *      ]
 *    }
 *    Response JSON: Full GET /api/timings payload (or { ok: true }, triggering re-fetch).
 *
 * 4. POST /api/timings/copy-all
 *    Request Body: { "sourceDayId": "mon" }        // string
 *    Response JSON: Full GET /api/timings payload (or { ok: true }, triggering re-fetch).
 *
 * 5. POST /api/timings/holidays
 *    Request Body:
 *    {
 *      "date": "2026-12-31",                       // string ("YYYY-MM-DD")
 *      "title": "New Year's Eve",                  // string
 *      "isClosed": false,                          // boolean
 *      "start": "11:00",                           // string ("HH:MM")
 *      "end": "23:30"                              // string ("HH:MM")
 *    }
 *    Response JSON: Full GET /api/timings payload (or { ok: true }, triggering re-fetch).
 *
 * 6. DELETE /api/timings/holidays/:id
 *    Request Body: none
 *    Response JSON: Full GET /api/timings payload (or { ok: true }, triggering re-fetch).
 *
 * B) FRONTEND-ONLY STATE (must NOT come from the backend)
 * ----------------------------------------------------------------------------
 * - Sheet & accordion visibility: isSheetMinimized, isWeekendExpanded
 * - Modals & form drafts: activeModal, editingDayId, draftIsOpen, draftSlots,
 *   dayFormError, holidayDate, holidayTitle, holidayClosed, holidayStart,
 *   holidayEnd, holidayError, toast
 * - Async UI states: isLoading, pendingDayIds, isSavingDay, isCopyingAll,
 *   isSavingHoliday, deletingHolidayIds
 * - Static design headings & bundled brand assets: pageTitle ("Standard Schedule"),
 *   pageSubtitle ("Configure standard dine-in and pickup cycles"), brandLine1,
 *   brandLine2, bundled SVGs/images (purpleMarkInner, purpleMarkOuter,
 *   headerDivider, kairoLogo, heroBooth, closeCircle)
 * ============================================================================
 */

export const ENDPOINTS = {
  getPageData: '/api/timings',
  toggleDay: (dayId) => `/api/timings/days/${encodeURIComponent(dayId)}/toggle`,
  updateDay: (dayId) => `/api/timings/days/${encodeURIComponent(dayId)}`,
  copyToAllDays: '/api/timings/copy-all',
  addHoliday: '/api/timings/holidays',
  deleteHoliday: (holidayId) => `/api/timings/holidays/${encodeURIComponent(holidayId)}`,
};

const API_BASE_URL = String(process.env.REACT_APP_API_URL || '')
  .trim()
  .replace(/\/+$/, '');

const STATIC_UI_CONFIG = {
  pageTitle: 'Standard Schedule',
  pageSubtitle: 'Configure standard dine-in and pickup cycles',
  header: {
    brandLine1: 'purple',
    brandLine2: 'business.',
    purpleMarkInner,
    purpleMarkOuter,
    headerDivider,
    kairoLogo,
    heroBooth,
    closeCircle,
  },
};

const INITIAL_MOCK_BACKEND_DATA = {
  businessName: 'Kairo Sushi',
  isOpenNow: true,
  currentHoursSummary: '11AM to 11PM',
  days: [
    {
      id: 'mon',
      shortLabel: 'Mon',
      fullName: 'Monday',
      isOpen: true,
      isSplit: true,
      note: '',
      tag: 'Split Shift',
      tagVariant: 'green',
      isWeekend: false,
      slots: [
        { id: 'lunch', label: 'Lunch Service', start: '11:30', end: '15:30' },
        { id: 'dinner', label: 'Dinner Service', start: '18:30', end: '23:00' },
      ],
    },
    {
      id: 'tue',
      shortLabel: 'Tue',
      fullName: 'Tuesday',
      isOpen: true,
      isSplit: false,
      note: '(Continuous)',
      tag: '',
      tagVariant: 'neutral',
      isWeekend: false,
      slots: [{ id: 'main', label: 'Continuous Service', start: '11:00', end: '23:00' }],
    },
    {
      id: 'wed',
      shortLabel: 'Wed',
      fullName: 'Wednesday',
      isOpen: true,
      isSplit: false,
      note: '',
      tag: '',
      tagVariant: 'neutral',
      isWeekend: false,
      slots: [{ id: 'main', label: 'Standard Service', start: '11:00', end: '23:00' }],
    },
    {
      id: 'thu',
      shortLabel: 'Thu',
      fullName: 'Thursday',
      isOpen: true,
      isSplit: false,
      note: '',
      tag: '',
      tagVariant: 'neutral',
      isWeekend: false,
      slots: [{ id: 'main', label: 'Standard Service', start: '11:00', end: '23:00' }],
    },
    {
      id: 'fri',
      shortLabel: 'Fri',
      fullName: 'Friday',
      isOpen: true,
      isSplit: false,
      note: '',
      tag: 'Late',
      tagVariant: 'purple',
      isWeekend: false,
      slots: [{ id: 'main', label: 'Extended Service', start: '11:00', end: '23:30' }],
    },
    {
      id: 'sat',
      shortLabel: 'Sat',
      fullName: 'Saturday',
      isOpen: true,
      isSplit: false,
      note: '',
      tag: 'Weekend',
      tagVariant: 'amber',
      isWeekend: true,
      slots: [{ id: 'main', label: 'Weekend Service', start: '11:00', end: '23:30' }],
    },
    {
      id: 'sun',
      shortLabel: 'Sun',
      fullName: 'Sunday',
      isOpen: true,
      isSplit: false,
      note: '',
      tag: 'Weekend',
      tagVariant: 'amber',
      isWeekend: true,
      slots: [{ id: 'main', label: 'Weekend Service', start: '11:00', end: '23:30' }],
    },
  ],
  holidays: [
    {
      id: 'hol-1',
      date: '2026-12-25',
      title: 'Christmas Day',
      isClosed: false,
      start: '12:00',
      end: '22:00',
    },
  ],
};

function toStr(value, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function toBool(value, fallback = false) {
  return typeof value === 'boolean' ? value : fallback;
}

function toObj(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

export function isValidTime24(value) {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value.trim());
}

/**
 * Safely normalizes 24h ("14:30") or 12h ("02:30 PM") strings into "HH:MM".
 * Returns "" if missing or invalid so UI never crashes or renders NaN.
 */
export function normalizeTime24(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (isValidTime24(trimmed)) return trimmed;

  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match12) return '';

  let hours = Number(match12[1]);
  const minutes = Number(match12[2]);
  const period = match12[3].toUpperCase();
  if (!Number.isFinite(hours) || !Number.isFinite(minutes) || hours < 1 || hours > 12 || minutes > 59) {
    return '';
  }

  if (period === 'AM' && hours === 12) hours = 0;
  if (period === 'PM' && hours !== 12) hours += 12;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function formatTime12(time24) {
  const valid = normalizeTime24(time24);
  if (!valid) return '';
  const [hStr, mStr] = valid.split(':');
  const hNum = Number(hStr);
  const period = hNum >= 12 ? 'PM' : 'AM';
  const hour12 = hNum % 12 === 0 ? 12 : hNum % 12;
  return `${String(hour12).padStart(2, '0')}:${mStr} ${period}`;
}

export function formatSlotRange(start, end, separator = ' – ') {
  const s = formatTime12(start);
  const e = formatTime12(end);
  if (!s || !e) return '';
  return `${s}${separator}${e}`;
}

function normalizeSlot(rawSlot, index) {
  const slot = toObj(rawSlot);
  return {
    id: toStr(slot.id, `slot-${index}`),
    label: toStr(slot.label, `Shift ${index + 1}`),
    start: normalizeTime24(slot.start),
    end: normalizeTime24(slot.end),
  };
}

function normalizeDay(rawDay, index) {
  const day = toObj(rawDay);
  const slotsRaw = Array.isArray(day.slots) ? day.slots : [];
  const slots = slotsRaw.map(normalizeSlot);
  const validVariant = ['green', 'purple', 'amber', 'neutral'].includes(day.tagVariant)
    ? day.tagVariant
    : 'neutral';

  return {
    id: toStr(day.id, `day-${index}`),
    shortLabel: toStr(day.shortLabel),
    fullName: toStr(day.fullName),
    isOpen: toBool(day.isOpen, false),
    isSplit: typeof day.isSplit === 'boolean' ? day.isSplit : slots.length > 1,
    note: toStr(day.note),
    tag: toStr(day.tag),
    tagVariant: validVariant,
    isWeekend: toBool(day.isWeekend, false),
    slots,
  };
}

function normalizeHoliday(rawHoliday, index) {
  const hol = toObj(rawHoliday);
  return {
    id: toStr(hol.id, `holiday-${index}`),
    date: toStr(hol.date),
    title: toStr(hol.title),
    isClosed: toBool(hol.isClosed, false),
    start: normalizeTime24(hol.start),
    end: normalizeTime24(hol.end),
  };
}

/**
 * Converts any raw backend payload (including null, undefined, partial, or extra
 * unknown fields) into the exact normalized shape expected by Timings.jsx.
 */
export function normalize(raw) {
  const source = toObj(raw?.data && typeof raw.data === 'object' ? raw.data : raw);
  const rawDays = Array.isArray(source.days) ? source.days : [];
  const rawHolidays = Array.isArray(source.holidays) ? source.holidays : [];

  return {
    ...STATIC_UI_CONFIG,
    header: { ...STATIC_UI_CONFIG.header },
    businessName: toStr(source.businessName),
    isOpenNow: toBool(source.isOpenNow, false),
    currentHoursSummary: toStr(source.currentHoursSummary),
    days: rawDays.map(normalizeDay),
    holidays: rawHolidays.map(normalizeHoliday),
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
  return Boolean(candidate && typeof candidate === 'object' && Array.isArray(candidate.days));
}

export function getPageData() {
  if (!isBackendMode()) {
    return normalize(INITIAL_MOCK_BACKEND_DATA);
  }
  return request(ENDPOINTS.getPageData, { method: 'GET' }).then((payload) => normalize(payload));
}

export async function toggleDayStatus(dayId, nextIsOpen, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      days: (currentData?.days ?? []).map((day) =>
        day.id === dayId ? { ...day, isOpen: Boolean(nextIsOpen) } : day
      ),
    };
  }

  const payload = await request(ENDPOINTS.toggleDay(dayId), {
    method: 'PATCH',
    body: JSON.stringify({ isOpen: Boolean(nextIsOpen) }),
  });

  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function updateDaySchedule(dayId, nextIsOpen, nextSlots, currentData) {
  const cleanSlots = (Array.isArray(nextSlots) ? nextSlots : []).map((slot, idx) => ({
    id: toStr(slot.id, `slot-${idx}`),
    label: toStr(slot.label, `Shift ${idx + 1}`),
    start: normalizeTime24(slot.start),
    end: normalizeTime24(slot.end),
  }));

  if (!isBackendMode()) {
    const isSplit = cleanSlots.length > 1;
    return {
      ...currentData,
      days: (currentData?.days ?? []).map((day) => {
        if (day.id !== dayId) return day;
        return {
          ...day,
          isOpen: Boolean(nextIsOpen),
          isSplit,
          tag: isSplit ? 'Split Shift' : day.isWeekend ? 'Weekend' : '',
          tagVariant: isSplit ? 'green' : day.isWeekend ? 'amber' : 'neutral',
          note: isSplit ? '' : day.note,
          slots: cleanSlots,
        };
      }),
    };
  }

  const payload = await request(ENDPOINTS.updateDay(dayId), {
    method: 'PUT',
    body: JSON.stringify({ isOpen: Boolean(nextIsOpen), slots: cleanSlots }),
  });

  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function copyDayToAllDays(sourceDayId, currentData) {
  if (!isBackendMode()) {
    const sourceDay = (currentData?.days ?? []).find((d) => d.id === sourceDayId);
    if (!sourceDay) return currentData;
    return {
      ...currentData,
      days: (currentData?.days ?? []).map((day) => ({
        ...day,
        isOpen: sourceDay.isOpen,
        isSplit: sourceDay.isSplit,
        note: sourceDay.isSplit ? '' : '(Continuous)',
        tag: sourceDay.isSplit ? 'Split Shift' : day.isWeekend ? 'Weekend' : '',
        tagVariant: sourceDay.isSplit ? 'green' : day.isWeekend ? 'amber' : 'neutral',
        slots: sourceDay.slots.map((s) => ({ ...s })),
      })),
    };
  }

  const payload = await request(ENDPOINTS.copyToAllDays, {
    method: 'POST',
    body: JSON.stringify({ sourceDayId }),
  });

  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function addHoliday(holidayInput, currentData) {
  const newHoliday = {
    id: `hol-${Date.now()}`,
    date: toStr(holidayInput?.date),
    title: toStr(holidayInput?.title),
    isClosed: Boolean(holidayInput?.isClosed),
    start: holidayInput?.isClosed ? '' : normalizeTime24(holidayInput?.start),
    end: holidayInput?.isClosed ? '' : normalizeTime24(holidayInput?.end),
  };

  if (!isBackendMode()) {
    return {
      ...currentData,
      holidays: [...(currentData?.holidays ?? []), newHoliday],
    };
  }

  const payload = await request(ENDPOINTS.addHoliday, {
    method: 'POST',
    body: JSON.stringify({
      date: newHoliday.date,
      title: newHoliday.title,
      isClosed: newHoliday.isClosed,
      start: newHoliday.start,
      end: newHoliday.end,
    }),
  });

  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}

export async function deleteHoliday(holidayId, currentData) {
  if (!isBackendMode()) {
    return {
      ...currentData,
      holidays: (currentData?.holidays ?? []).filter((h) => h.id !== holidayId),
    };
  }

  const payload = await request(ENDPOINTS.deleteHoliday(holidayId), {
    method: 'DELETE',
  });

  if (hasFullPayload(payload)) return normalize(payload);
  return getPageData();
}
