import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Check,
  ImagePlus,
  MapPin,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  User,
  X,
} from "lucide-react";
import { FEATURED } from "@/components/site/businessCityData";
import { readStorageJson, writeStorageJson } from "@/lib/storage";

const CityScene = lazy(() => import("@/components/site/BusinessCityScene"));

const SIGNUP_KEY = "purple_business_signup";
const CLAIM_KEY = "purple_business_city_claim";
const BUILDING_KEY = "purple_business_city_building";
const MAX_PHOTO_SIDE = 1280;

const BUILDING_STYLES = [
  { id: "shop", label: "Shop" },
  { id: "studio", label: "Studio" },
  { id: "tower", label: "Tower" },
];

const BUILDING_COLORS = [
  { id: "purple", label: "Purple", value: "#7A60E2" },
  { id: "ink", label: "Ink", value: "#2B2440" },
  { id: "paper", label: "Paper", value: "#F5F4F1" },
  { id: "indigo", label: "Indigo", value: "#4F5BD5" },
  { id: "saffron", label: "Saffron", value: "#D9862B" },
  { id: "emerald", label: "Emerald", value: "#2E7D5B" },
  { id: "rose", label: "Rose", value: "#C2477D" },
];

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const prefersCoarsePointer = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(pointer: coarse)").matches;

const readSignup = () => {
  const stored = readStorageJson(SIGNUP_KEY, {});
  return stored && stored.completed && stored.businessName ? stored : null;
};

const readSavedBuilding = () => {
  const stored = readStorageJson(BUILDING_KEY, {});
  return stored && typeof stored === "object" ? stored : {};
};

// Shrink the uploaded photo and turn it into a small data URL so it can be
// saved in this browser without hitting the storage limit.
const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(src);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      } catch (err) {
        URL.revokeObjectURL(src);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(src);
      reject(new Error("Could not read that image."));
    };
    img.src = src;
  });

const BuildingGlyph = ({ style }) => (
  <svg viewBox="0 0 40 32" className="h-7 w-9" fill="none" aria-hidden="true">
    {style === "shop" && (
      <>
        <rect x="7" y="12" width="26" height="17" rx="2" fill="currentColor" opacity="0.15" />
        <rect x="7" y="12" width="26" height="17" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M5 12 8 5h24l3 7Z" fill="currentColor" />
        <rect x="12" y="18" width="7" height="8" rx="1" fill="currentColor" opacity="0.5" />
      </>
    )}
    {style === "studio" && (
      <>
        <rect x="9" y="5" width="22" height="24" rx="2" fill="currentColor" opacity="0.15" />
        <rect x="9" y="5" width="22" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M6 5h28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        {[11, 17, 23].map((y) => (
          <path key={y} d={`M14 ${y}h5M22 ${y}h4`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        ))}
      </>
    )}
    {style === "tower" && (
      <>
        <rect x="12" y="2" width="16" height="27" rx="2" fill="currentColor" opacity="0.15" />
        <rect x="12" y="2" width="16" height="27" rx="2" stroke="currentColor" strokeWidth="2" />
        {[7, 12, 17, 22].map((y) => (
          <path key={y} d={`M16 ${y}h8`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        ))}
      </>
    )}
  </svg>
);

export default function CityPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [style, setStyle] = useState(() => {
    const saved = readSavedBuilding();
    return BUILDING_STYLES.some((s) => s.id === saved.style) ? saved.style : "shop";
  });
  const [color, setColor] = useState(() => {
    const saved = readSavedBuilding();
    return BUILDING_COLORS.some((c) => c.value === saved.color) ? saved.color : BUILDING_COLORS[0].value;
  });
  const [photo, setPhoto] = useState(() => {
    const saved = readSavedBuilding();
    return saved.photo ? { url: saved.photo, name: saved.photoName || "Your storefront", dataUrl: saved.photo } : null;
  });
  const [photoError, setPhotoError] = useState("");
  const [signup, setSignup] = useState(readSignup);
  const [claimed, setClaimed] = useState(() => {
    const saved = readSignup();
    const claim = readStorageJson(CLAIM_KEY, {});
    return Boolean(saved && claim && claim.businessName === saved.businessName);
  });
  const [zoom, setZoom] = useState(1);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024
  );

  const photoUrl = useRef(null);
  const plotLabelRef = useRef(null);
  const searchRef = useRef(null);

  const webgl = useMemo(supportsWebGL, []);
  const reduced = useMemo(prefersReducedMotion, []);
  const touch = useMemo(prefersCoarsePointer, []);

  useEffect(() => {
    setSignup(readSignup());
  }, []);

  // Save the building look in this browser so the photo, style and colour
  // stay after a reload or after coming back from signup.
  useEffect(() => {
    writeStorageJson(BUILDING_KEY, {
      style,
      color,
      photo: photo ? photo.dataUrl || null : null,
      photoName: photo ? photo.name : "",
    });
  }, [style, color, photo]);

  useEffect(
    () => () => {
      if (photoUrl.current) URL.revokeObjectURL(photoUrl.current);
    },
    []
  );

  const onPhoto = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file, such as JPG or PNG.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("That image is larger than 8 MB. Choose a smaller one.");
      return;
    }
    if (photoUrl.current) URL.revokeObjectURL(photoUrl.current);
    const url = URL.createObjectURL(file);
    photoUrl.current = url;
    setPhotoError("");
    setPhoto({ url, name: file.name, dataUrl: null });
    fileToDataUrl(file)
      .then((dataUrl) =>
        setPhoto((p) => (p && p.url === url ? { ...p, dataUrl } : p))
      )
      .catch(() => {});
  };

  const clearPhoto = () => {
    if (photoUrl.current) URL.revokeObjectURL(photoUrl.current);
    photoUrl.current = null;
    setPhoto(null);
  };

  // Remove the claimed business (and its saved building look) from this browser
  // so the user can start again with a new business.
  const removeBusiness = () => {
    if (photoUrl.current) URL.revokeObjectURL(photoUrl.current);
    photoUrl.current = null;
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CLAIM_KEY);
      window.localStorage.removeItem(BUILDING_KEY);
      window.localStorage.removeItem(SIGNUP_KEY);
    }
    setClaimed(false);
    setSignup(null);
    setPhoto(null);
    setPhotoError("");
    setStyle("shop");
    setColor(BUILDING_COLORS[0].value);
    setConfirmRemove(false);
    toast.success("Removed from this building. You can add a new business now.");
  };

  const claimBuilding = useCallback(() => {
    const saved = signup || readSignup();
    if (!saved) {
      navigate("/onboarding");
      return;
    }
    writeStorageJson(CLAIM_KEY, {
      businessName: saved.businessName,
      claimedAt: new Date().toISOString(),
    });
    setSignup(saved);
    setClaimed(true);
    toast.success(`${saved.businessName} now has a building in Purple Business City.`);
  }, [signup, navigate]);

  const onPlotPill = () => {
    if (claimed) {
      navigate("/business");
      return;
    }
    claimBuilding();
  };

  const yourBuilding = useMemo(
    () => ({
      style,
      color,
      name: signup ? signup.businessName : "",
      imageUrl: photo ? photo.url : (signup && signup.logo) || null,
    }),
    [style, color, photo, signup]
  );

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    return FEATURED.map((b, i) => ({ b, i })).filter(({ b }) =>
      `${b.name} ${b.city} ${b.zone} ${b.category}`.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const pickShop = (i) => {
    setActive(i);
    setQuery("");
    setSearchOpen(false);
    if (searchRef.current) searchRef.current.blur();
  };

  const plotLabel = claimed
    ? signup
      ? `${signup.businessName} is here`
      : "Your building"
    : signup
      ? "Claim your building"
      : "Add your business";

  return (
    <main
      data-testid="city-page"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-[#EFEAF8] font-body text-ink"
    >
      <h1 className="sr-only">Purple Business City — a virtual city for small businesses</h1>

      {/* 3D city */}
      <div className="absolute inset-0">
        {webgl ? (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-neutral-500">
                Loading Purple City…
              </div>
            }
          >
            <CityScene
              active={active}
              onSelect={setActive}
              reducedMotion={reduced}
              touch={touch}
              yourBuilding={yourBuilding}
              zoom={zoom}
              plotLabelRef={plotLabelRef}
            />
          </Suspense>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="max-w-md text-sm font-semibold text-neutral-600">
              Your browser cannot show the 3D city. Here are some of the businesses in it.
            </p>
            <div className="grid w-full max-w-lg grid-cols-2 gap-2 sm:grid-cols-3">
              {FEATURED.slice(0, 6).map((b) => (
                <div key={b.id} className="rounded-2xl border border-neutral-200 bg-white px-3 py-2 text-left">
                  <p className="truncate text-sm font-bold text-ink">{b.name}</p>
                  <p className="truncate text-[11px] text-neutral-500">
                    {b.city} · {b.zone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Top bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          data-testid="city-topbar"
          className="pointer-events-auto flex w-full max-w-[1120px] items-center gap-2 rounded-full border border-white/70 bg-white/95 px-2.5 py-2 shadow-[0_14px_36px_rgba(44,32,80,0.14)] backdrop-blur-xl sm:gap-3 sm:px-4"
        >
          <button
            type="button"
            data-testid="city-topbar-logo"
            onClick={() => navigate("/explore")}
            aria-label="Purple Business — open the full site"
            className="flex shrink-0 items-center rounded-full transition-opacity hover:opacity-80"
          >
            <img src="/assets/brand/logo-dark.png" alt="purple business." className="h-7 w-auto sm:h-8" />
          </button>

          <span className="hidden h-6 w-px shrink-0 bg-neutral-200 sm:block" aria-hidden="true" />

          <button
            type="button"
            data-testid="city-topbar-explore"
            onClick={() => navigate("/explore")}
            className="shrink-0 rounded-full bg-[#7A60E2] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#6846E8]"
          >
            Explore
          </button>

          <button
            type="button"
            data-testid="city-topbar-my-business"
            onClick={() => navigate("/business")}
            className="hidden shrink-0 rounded-full px-3 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper sm:inline-flex"
          >
            My business
          </button>

          <div className="relative ml-auto min-w-0 flex-1 sm:mx-1 sm:max-w-[340px]">
            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F6F4FA] px-3 py-2 focus-within:border-neutral-400">
              <Search className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <input
                ref={searchRef}
                data-testid="city-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => {
                  window.setTimeout(() => setSearchOpen(false), 120);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && matches.length) pickShop(matches[0].i);
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                placeholder="Search businesses"
                aria-label="Search businesses in Purple City"
                className="w-full min-w-0 bg-transparent text-sm font-semibold text-ink placeholder:font-medium placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
            {searchOpen && trimmed && (
              <div
                data-testid="city-search-results"
                className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-[0_18px_40px_rgba(44,32,80,0.18)]"
              >
                {matches.length ? (
                  matches.slice(0, 5).map(({ b, i }) => (
                    <button
                      key={b.id}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => pickShop(i)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-paper"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-ink">{b.name}</span>
                        <span className="block truncate text-[11px] text-neutral-500">
                          {b.city} · {b.zone}
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] font-bold text-[#7A60E2]">Show</span>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2.5 text-sm text-neutral-500">No sample business matches that name.</p>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            data-testid="city-avatar"
            onClick={() => navigate("/business")}
            aria-label={signup ? `${signup.businessName} — open your dashboard` : "Open your business dashboard"}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-[#F1ECFB] text-sm font-bold text-[#5B46B8] transition-colors hover:border-[#7A60E2]"
          >
            {signup ? signup.businessName.trim().charAt(0).toUpperCase() : <User className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Pill anchored on your plot */}
      <button
        ref={plotLabelRef}
        type="button"
        data-testid="city-plot-pill"
        onClick={onPlotPill}
        style={{ opacity: 0, pointerEvents: "none" }}
        className="absolute left-0 top-0 z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#E7DCCB] bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[0_12px_28px_rgba(44,32,80,0.22)] transition-transform hover:scale-[1.03]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7A60E2] text-white">
          {claimed ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-4 w-4" />}
        </span>
        {plotLabel}
      </button>

      {/* Your building panel */}
      {panelOpen && (
        <section
          data-testid="city-panel"
          className="absolute bottom-[4.6rem] left-3 right-3 z-30 max-h-[calc(100dvh-8.5rem)] overflow-y-auto rounded-[1.75rem] border border-white/70 bg-white/95 p-4 shadow-[0_18px_44px_rgba(44,32,80,0.2)] backdrop-blur-xl sm:left-4 sm:right-auto sm:w-[336px] sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold leading-tight tracking-[-0.02em] text-ink">
                Make it your building
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">Live preview on the plot with the dashed purple border.</p>
            </div>
            <button
              type="button"
              data-testid="city-panel-close"
              aria-label="Close building panel"
              onClick={() => setPanelOpen(false)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:border-ink hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">1 · Style</p>
          <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Building style">
            {BUILDING_STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                data-testid={`city-style-${s.id}`}
                aria-pressed={style === s.id}
                onClick={() => setStyle(s.id)}
                className={`flex flex-col items-center gap-1 rounded-2xl border bg-white px-2 py-2.5 transition-colors ${
                  style === s.id
                    ? "border-ink text-ink shadow-sm"
                    : "border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-ink"
                }`}
              >
                <BuildingGlyph style={s.id} />
                <span className="text-xs font-bold">{s.label}</span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">2 · Colour</p>
          <div className="mt-2 flex flex-wrap gap-2.5" role="group" aria-label="Building colour">
            {BUILDING_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={c.label}
                aria-label={c.label}
                aria-pressed={color === c.value}
                data-testid={`city-color-${c.id}`}
                onClick={() => setColor(c.value)}
                className={`h-8 w-8 rounded-full border transition-transform ${
                  color === c.value
                    ? "scale-110 border-ink ring-2 ring-ink ring-offset-2 ring-offset-white"
                    : "border-neutral-300 hover:scale-105"
                }`}
                style={{ backgroundColor: c.value }}
              />
            ))}
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
            3 · Storefront photo
          </p>
          {photo ? (
            <>
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-paper p-2">
                <img src={photo.url} alt="Your storefront preview" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink">{photo.name}</p>
                  <p className="text-[11px] text-neutral-500">Shown across the front of your building.</p>
                </div>
                <button
                  type="button"
                  aria-label="Remove storefront photo"
                  data-testid="city-photo-remove"
                  onClick={clearPhoto}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:border-ink hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <label
                data-testid="city-photo-change"
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-ink"
              >
                <ImagePlus className="h-3.5 w-3.5 text-[#7A60E2]" aria-hidden="true" />
                Change photo
                <input type="file" accept="image/*" className="sr-only" onChange={onPhoto} />
              </label>
            </>
          ) : (
            <label
              data-testid="city-photo-upload"
              className="mt-2 flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-neutral-300 bg-paper px-3 py-2.5 transition-colors hover:border-ink"
            >
              <ImagePlus className="h-5 w-5 shrink-0 text-[#7A60E2]" />
              <span>
                <span className="block text-sm font-bold text-ink">Upload your storefront photo</span>
                <span className="block text-[11px] text-neutral-500">JPG or PNG, up to 8 MB. Stays in your browser.</span>
              </span>
              <input type="file" accept="image/*" className="sr-only" onChange={onPhoto} />
            </label>
          )}
          {photoError && (
            <p className="mt-2 text-xs font-semibold text-red-600" role="alert">
              {photoError}
            </p>
          )}

          <div className="mt-4 border-t border-neutral-200 pt-4">
            {claimed ? (
              <>
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  Your building is claimed.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  {signup ? signup.businessName : "Your business"} has a place in the city. Saved in this browser.
                </p>
                <button
                  type="button"
                  data-testid="business-city-dashboard"
                  onClick={() => navigate("/business")}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700"
                >
                  Open your dashboard
                  <span aria-hidden="true">→</span>
                </button>
                {confirmRemove ? (
                  <div className="mt-3 rounded-2xl border border-neutral-200 bg-paper p-3" data-testid="business-city-remove-confirm-box">
                    <p className="text-xs leading-relaxed text-neutral-600">
                      Remove <span className="font-bold text-ink">{signup ? signup.businessName : "this business"}</span> and its building from this browser? This deletes the photo and building look saved here.
                    </p>
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        data-testid="business-city-remove-confirm"
                        onClick={removeBusiness}
                        className="flex-1 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-neutral-700"
                      >
                        Yes, remove
                      </button>
                      <button
                        type="button"
                        data-testid="business-city-remove-cancel"
                        onClick={() => setConfirmRemove(false)}
                        className="flex-1 rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-ink"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    data-testid="business-city-remove"
                    onClick={() => setConfirmRemove(true)}
                    className="mt-2 w-full text-center text-xs font-semibold text-neutral-500 underline-offset-2 transition-colors hover:text-ink hover:underline"
                  >
                    Remove {signup ? signup.businessName : "this business"} from the city
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  data-testid="business-city-cta"
                  onClick={claimBuilding}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700"
                >
                  {signup ? "Claim your building" : "Add your business"}
                  <span aria-hidden="true">→</span>
                </button>
                {signup && (
                  <p className="mt-2 text-[11px] text-neutral-500">
                    Signed in as <span className="font-bold text-ink">{signup.businessName}</span> on this browser.
                  </p>
                )}
              </>
            )}
          </div>
          <p className="mt-3 text-[10px] leading-relaxed text-neutral-400">
            Sample city. Every business shown is example data. Nothing is uploaded.
          </p>
        </section>
      )}

      {/* Bottom-left: location and panel toggle */}
      <div className="absolute bottom-4 left-3 z-20 flex items-center gap-2 sm:left-4">
        <div
          data-testid="city-location-pill"
          className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-sm font-bold text-ink shadow-[0_10px_24px_rgba(44,32,80,0.16)] backdrop-blur"
        >
          <MapPin className="h-4 w-4 text-[#7A60E2]" aria-hidden="true" />
          Purple City
        </div>
        {!panelOpen && (
          <button
            type="button"
            data-testid="city-panel-open"
            onClick={() => setPanelOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-sm font-bold text-ink shadow-[0_10px_24px_rgba(44,32,80,0.16)] backdrop-blur transition-colors hover:border-[#7A60E2]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#7A60E2]" aria-hidden="true" />
            Customise your building
          </button>
        )}
      </div>

      {/* Bottom-right: zoom */}
      <div className="absolute bottom-4 right-3 z-20 flex flex-col gap-2 sm:right-4">
        <button
          type="button"
          data-testid="city-zoom-in"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(1.9, +(z * 1.18).toFixed(3)))}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/95 text-ink shadow-[0_10px_24px_rgba(44,32,80,0.16)] backdrop-blur transition-colors hover:text-[#7A60E2]"
        >
          <Plus className="h-5 w-5" />
        </button>
        <button
          type="button"
          data-testid="city-zoom-out"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.75, +(z / 1.18).toFixed(3)))}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/95 text-ink shadow-[0_10px_24px_rgba(44,32,80,0.16)] backdrop-blur transition-colors hover:text-[#7A60E2]"
        >
          <Minus className="h-5 w-5" />
        </button>
      </div>
    </main>
  );
}
