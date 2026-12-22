import { useMemo, useState } from "react";
import {
  Bookmark,
  ChevronDown,
  Image as ImageIcon,
  MoreHorizontal,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  COMPETITOR_ADS,
  FORMAT_OPTIONS,
  INDUSTRY_OPTIONS,
  INITIAL_SEARCH_QUERY,
  PLATFORM_OPTIONS,
  SORT_OPTIONS,
} from "./competitorAdsData";

/**
 * Renders an advertiser avatar from `logoSrc` or falls back cleanly to a tinted initial badge.
 */
function AdvertiserAvatar({ ad }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (ad.logoSrc && !imgFailed) {
    return (
      <img
        src={ad.logoSrc}
        alt={`${ad.advertiser} logo`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-7 w-7 shrink-0 rounded-full border border-[#E5E7EB] object-cover"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${ad.logoBg} ${ad.logoText}`}
    >
      {ad.logoInitial}
    </span>
  );
}

/**
 * Renders the advertisement creative image or a neutral aspect-preserving placeholder.
 */
function AdvertisementImagePlaceholder({ ad, compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (ad.creativeSrc && !imgFailed) {
    return (
      <img
        src={ad.creativeSrc}
        alt={`${ad.advertiser} — ${ad.headline}`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full ${ad.creativeAspect} object-cover`}
      />
    );
  }

  return (
    <div
      data-testid={`ad-placeholder-${ad.id}`}
      className={`flex w-full ${ad.creativeAspect} flex-col justify-between overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-[#F3F4F6] ${
        compact ? "items-center justify-center p-2 text-center" : "p-3"
      }`}
    >
      {compact ? (
        <div className="flex flex-col items-center gap-1 text-[#9CA3AF]">
          <ImageIcon className="h-4 w-4" strokeWidth={1.8} />
          <span className="text-[9px] font-semibold uppercase tracking-wide">
            4:3 Ad
          </span>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#6B7280]">
              Creative Preview
            </span>
            <ImageIcon className="h-3.5 w-3.5 text-[#9CA3AF]" strokeWidth={1.8} />
          </div>
          <div className="my-auto py-2">
            <p className="line-clamp-3 font-display text-[12px] font-bold leading-snug text-[#1F2937]">
              {ad.headline}
            </p>
            <p className="mt-1 line-clamp-2 text-[10px] font-medium leading-snug text-[#6B7280]">
              {ad.description}
            </p>
          </div>
          {ad.ctaLabel && (
            <span className="inline-flex w-fit rounded-md bg-[#111827]/10 px-2 py-1 text-[9.5px] font-bold text-[#374151]">
              {ad.ctaLabel}
            </span>
          )}
        </>
      )}
    </div>
  );
}

/**
 * Search input bar with purple outline, search icon, and clear button.
 */
function AdSearchBar({ query, onChange, onClear }) {
  return (
    <div className="relative mt-4 flex h-11 items-center rounded-[14px] border-[1.5px] border-[#6846E8] bg-white px-3.5 focus-within:ring-2 focus-within:ring-[#6846E8]/20">
      <Search className="h-4 w-4 shrink-0 text-[#4B5563]" aria-hidden="true" />
      <label htmlFor="competitor-ad-search-input" className="sr-only">
        Search competitor advertisements
      </label>
      <input
        id="competitor-ad-search-input"
        data-testid="competitor-search-input"
        type="text"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search advertiser, headline, or keyword"
        className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-[13.5px] font-semibold text-[#111827] placeholder:font-medium placeholder:text-[#9CA3AF] outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={onClear}
          data-testid="competitor-search-clear"
          aria-label="Clear search"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

/**
 * Compact horizontal filter pills with expandable selector menu.
 */
function AdFilterToolbar({
  industry,
  format,
  platform,
  activeFilterCount,
  openPanel,
  onTogglePanel,
  onSelectIndustry,
  onSelectFormat,
  onSelectPlatform,
  onClearFilters,
}) {
  const pillBase =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8]";

  return (
    <div className="mt-3">
      <div
        role="toolbar"
        aria-label="Advertisement filters"
        className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          type="button"
          data-testid="filter-pill-all"
          onClick={() => onTogglePanel("all")}
          aria-expanded={openPanel === "all"}
          className={`${pillBase} ${
            openPanel === "all" || activeFilterCount > 0
              ? "border-[#6846E8]/40 bg-[#F7F5FF] text-[#111827]"
              : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB]"
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#4B5563]" aria-hidden="true" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span
              data-testid="active-filter-count"
              className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#6846E8] px-1 text-[10px] font-bold text-white"
            >
              {activeFilterCount}
            </span>
          )}
        </button>

        <button
          type="button"
          data-testid="filter-pill-industry"
          onClick={() => onTogglePanel("industry")}
          aria-expanded={openPanel === "industry"}
          className={`${pillBase} ${
            industry !== "All" || openPanel === "industry"
              ? "border-[#6846E8] bg-[#F7F5FF] text-[#4F31C5]"
              : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB]"
          }`}
        >
          <span>{industry === "All" ? "Industry" : industry}</span>
          <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-testid="filter-pill-format"
          onClick={() => onTogglePanel("format")}
          aria-expanded={openPanel === "format"}
          className={`${pillBase} ${
            format !== "All" || openPanel === "format"
              ? "border-[#6846E8] bg-[#F7F5FF] text-[#4F31C5]"
              : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB]"
          }`}
        >
          <span>{format === "All" ? "Ad Format" : format}</span>
          <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-testid="filter-pill-platform"
          onClick={() => onTogglePanel("platform")}
          aria-expanded={openPanel === "platform"}
          className={`${pillBase} ${
            platform !== "All" || openPanel === "platform"
              ? "border-[#6846E8] bg-[#F7F5FF] text-[#4F31C5]"
              : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB]"
          }`}
        >
          <span>{platform === "All" ? "Platform" : platform}</span>
          <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
        </button>
      </div>

      {openPanel && (
        <div
          data-testid="filter-dropdown-panel"
          className="mt-2 rounded-[14px] border border-[#E5E7EB] bg-[#FAFAFC] p-3"
        >
          {(openPanel === "all" || openPanel === "industry") && (
            <div className="mb-2 last:mb-0">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                Industry
              </p>
              <div className="flex flex-wrap gap-1.5">
                {INDUSTRY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    data-testid={`industry-option-${option}`}
                    onClick={() => onSelectIndustry(option)}
                    className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                      industry === option
                        ? "bg-[#6846E8] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6846E8]/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(openPanel === "all" || openPanel === "format") && (
            <div className="mb-2 last:mb-0">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                Ad Format
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FORMAT_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    data-testid={`format-option-${option}`}
                    onClick={() => onSelectFormat(option)}
                    className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                      format === option
                        ? "bg-[#6846E8] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6846E8]/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(openPanel === "all" || openPanel === "platform") && (
            <div className="mb-2 last:mb-0">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                Platform
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PLATFORM_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    data-testid={`platform-option-${option}`}
                    onClick={() => onSelectPlatform(option)}
                    className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                      platform === option
                        ? "bg-[#6846E8] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#6846E8]/50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeFilterCount > 0 && (
            <div className="mt-2.5 border-t border-[#E5E7EB] pt-2 text-right">
              <button
                type="button"
                data-testid="clear-all-filters"
                onClick={onClearFilters}
                className="text-[11.5px] font-bold text-[#6846E8] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Displays dynamic matching creative count and right-aligned sorting selector.
 */
function AdResultsToolbar({ count, sortBy, onChangeSort, showBookmarkedOnly, onShowAll }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 text-[11.5px]">
      <div className="flex items-center gap-2">
        <span data-testid="results-count" className="font-semibold text-[#6B7280]">
          {count} {count === 1 ? "ad creative" : "ad creatives"} found
        </span>
        {showBookmarkedOnly && (
          <button
            type="button"
            data-testid="return-all-ads"
            onClick={onShowAll}
            className="font-bold text-[#6846E8] hover:underline"
          >
            Show all
          </button>
        )}
      </div>

      <label className="inline-flex items-center gap-1 text-[#6B7280]">
        <span>Sort:</span>
        <select
          aria-label="Sort advertisements"
          data-testid="sort-select"
          value={sortBy}
          onChange={(event) => onChangeSort(event.target.value)}
          className="cursor-pointer bg-transparent font-bold text-[#111827] outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8]"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

/**
 * Two-column grid advertisement card with advertiser header, creative placeholder/image, and bookmark footer.
 */
function CompetitorAdCard({ ad, isBookmarked, onToggleBookmark }) {
  return (
    <article
      data-testid={`ad-grid-card-${ad.id}`}
      className="flex flex-col rounded-[16px] border border-[#E5E7EB] bg-white p-2.5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
    >
      <div className="mb-2 flex items-center justify-between gap-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <AdvertiserAvatar ad={ad} />
          <div className="min-w-0">
            <h2 className="truncate font-display text-[12px] font-bold leading-tight text-[#111827]">
              {ad.advertiser}
            </h2>
            <p className="truncate text-[10px] font-semibold text-[#9CA3AF]">
              {ad.meta}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          data-testid={`ad-menu-icon-${ad.id}`}
          className="shrink-0 text-[#9CA3AF]"
        >
          <MoreHorizontal className="h-4 w-4" />
        </span>
      </div>

      <AdvertisementImagePlaceholder ad={ad} />

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold ${
            ad.badgeStyle || "bg-[#F3F4F6] text-[#4B5563]"
          }`}
        >
          {ad.format}
        </span>
        <button
          type="button"
          onClick={() => onToggleBookmark(ad.id)}
          data-testid={`bookmark-button-${ad.id}`}
          aria-label={
            isBookmarked
              ? `Remove ${ad.advertiser} bookmark`
              : `Bookmark ${ad.advertiser} ad`
          }
          aria-pressed={isBookmarked}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] ${
            isBookmarked
              ? "bg-[#F3EEFF] text-[#6846E8]"
              : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
          }`}
        >
          <Bookmark
            className="h-3.5 w-3.5"
            fill={isBookmarked ? "currentColor" : "none"}
          />
        </button>
      </div>
    </article>
  );
}

/**
 * Horizontal list advertisement card matching the lower feed section.
 */
function CompetitorAdListCard({ ad, isBookmarked, onToggleBookmark }) {
  return (
    <article
      data-testid={`ad-list-card-${ad.id}`}
      className="rounded-[16px] border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <AdvertiserAvatar ad={ad} />
          <div className="min-w-0">
            <h2 className="truncate font-display text-[13px] font-bold leading-tight text-[#111827]">
              {ad.advertiser}
            </h2>
            <p className="truncate text-[10.5px] font-semibold text-[#9CA3AF]">
              {ad.meta}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          data-testid={`ad-menu-icon-${ad.id}`}
          className="shrink-0 text-[#9CA3AF]"
        >
          <MoreHorizontal className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[13.5px] font-bold leading-snug text-[#4F46E5]">
            {ad.headline}
          </h3>
          <p className="mt-1 text-[12px] font-medium leading-snug text-[#6B7280]">
            {ad.description}
          </p>
        </div>

        <div className="w-[82px] shrink-0 min-[360px]:w-[92px]">
          <AdvertisementImagePlaceholder ad={ad} compact />
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-semibold text-[#9CA3AF]">
          {ad.seenLabel}
        </span>
        <button
          type="button"
          onClick={() => onToggleBookmark(ad.id)}
          data-testid={`bookmark-button-${ad.id}`}
          aria-label={
            isBookmarked
              ? `Remove ${ad.advertiser} bookmark`
              : `Bookmark ${ad.advertiser} ad`
          }
          aria-pressed={isBookmarked}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] ${
            isBookmarked
              ? "bg-[#F3EEFF] text-[#6846E8]"
              : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
          }`}
        >
          <Bookmark
            className="h-3.5 w-3.5"
            fill={isBookmarked ? "currentColor" : "none"}
          />
        </button>
      </div>
    </article>
  );
}

/**
 * Checks whether an ad matches the user's case-insensitive search query.
 */
function matchesSearch(ad, rawQuery) {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    ad.advertiser,
    ad.headline,
    ad.description,
    ad.industry,
    ad.format,
    ad.platform,
    ...(ad.keywords || []),
  ]
    .join(" ")
    .toLowerCase();

  if (haystack.includes(normalized)) return true;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return tokens.every((token) => haystack.includes(token));
}

/**
 * Competitor Ad Search screen supporting local search, filters, sorting, and bookmarks.
 */
export default function CompetitorAdSearchScreen({ onContinue }) {
  const [query, setQuery] = useState(INITIAL_SEARCH_QUERY);
  const [hasModifiedQuery, setHasModifiedQuery] = useState(false);
  const [industry, setIndustry] = useState("All");
  const [format, setFormat] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [openPanel, setOpenPanel] = useState(null);
  const [sortBy, setSortBy] = useState("relevant");
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const activeFilterCount = [
    industry !== "All",
    format !== "All",
    platform !== "All",
  ].filter(Boolean).length;

  const togglePanel = (panel) => {
    setOpenPanel((prev) => (prev === panel ? null : panel));
  };

  const clearFilters = () => {
    setIndustry("All");
    setFormat("All");
    setPlatform("All");
    setOpenPanel(null);
  };

  const handleQueryChange = (nextQuery) => {
    setHasModifiedQuery(true);
    setQuery(nextQuery);
  };

  const handleClearSearch = () => {
    setHasModifiedQuery(true);
    setQuery("");
  };

  const toggleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredAds = useMemo(() => {
    const matched = COMPETITOR_ADS.filter((ad) => {
      if (showBookmarkedOnly && !bookmarkedIds.includes(ad.id)) return false;
      if (industry !== "All" && ad.industry !== industry) return false;
      if (format !== "All" && ad.format !== format) return false;
      if (platform !== "All" && ad.platform !== platform) return false;
      return matchesSearch(ad, query);
    });

    const sorted = [...matched];
    if (sortBy === "seen") {
      sorted.sort((a, b) => b.seenCount - a.seenCount);
    } else if (sortBy === "az") {
      sorted.sort((a, b) => a.advertiser.localeCompare(b.advertiser));
    } else {
      sorted.sort((a, b) => a.relevanceRank - b.relevanceRank);
    }
    return sorted;
  }, [query, industry, format, platform, sortBy, showBookmarkedOnly, bookmarkedIds]);

  const gridAds = filteredAds.filter((ad) => ad.layout === "grid");
  const matchedListAds = filteredAds.filter((ad) => ad.layout === "list");

  const showPreviewHorizontalFeed =
    !hasModifiedQuery &&
    !showBookmarkedOnly &&
    activeFilterCount === 0 &&
    matchedListAds.length === 0;

  const listAds = showPreviewHorizontalFeed
    ? COMPETITOR_ADS.filter((ad) => ad.layout === "list")
    : matchedListAds;

  const isEmpty = filteredAds.length === 0;

  return (
    <main className="flex min-h-[100dvh] w-full justify-center bg-white sm:bg-[#F3F4F6] sm:px-4 sm:py-6">
      <section
        aria-labelledby="competitor-ad-search-heading"
        data-testid="competitor-ad-search-screen"
        className="flex min-h-[100dvh] w-full flex-col bg-white px-4 pt-[max(1.25rem,calc(env(safe-area-inset-top)+0.75rem))] pb-[max(1.5rem,env(safe-area-inset-bottom))] min-[360px]:px-5 sm:min-h-[820px] sm:max-w-[440px] sm:rounded-[28px] sm:shadow-[0_20px_70px_rgba(15,23,42,0.08)] md:max-w-[480px]"
      >
        <header>
          <div className="flex items-start justify-between gap-3">
            <h1
              id="competitor-ad-search-heading"
              className="font-display text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#111827] min-[360px]:text-[24px]"
            >
              Competitor Ad Search
            </h1>
            <button
              type="button"
              onClick={() => setShowBookmarkedOnly((prev) => !prev)}
              data-testid="header-bookmarks-toggle"
              aria-label={
                showBookmarkedOnly
                  ? "Show all advertisements"
                  : `View bookmarked advertisements (${bookmarkedIds.length})`
              }
              aria-pressed={showBookmarkedOnly}
              className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] ${
                showBookmarkedOnly
                  ? "bg-[#F3EEFF] text-[#6846E8]"
                  : "text-[#374151] hover:bg-[#F3F4F6]"
              }`}
            >
              <Bookmark
                className="h-5 w-5"
                fill={showBookmarkedOnly ? "currentColor" : "none"}
              />
              {bookmarkedIds.length > 0 && (
                <span
                  data-testid="header-bookmarks-count"
                  className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#6846E8] px-1 text-[9.5px] font-bold text-white"
                >
                  {bookmarkedIds.length}
                </span>
              )}
            </button>
          </div>
          <p className="mt-1 text-[13px] font-medium leading-snug text-[#6B7280]">
            Discover winning ad creatives from your competitors.
          </p>
        </header>

        <AdSearchBar
          query={query}
          onChange={handleQueryChange}
          onClear={handleClearSearch}
        />

        <AdFilterToolbar
          industry={industry}
          format={format}
          platform={platform}
          activeFilterCount={activeFilterCount}
          openPanel={openPanel}
          onTogglePanel={togglePanel}
          onSelectIndustry={(val) => {
            setIndustry(val);
            setOpenPanel(null);
          }}
          onSelectFormat={(val) => {
            setFormat(val);
            setOpenPanel(null);
          }}
          onSelectPlatform={(val) => {
            setPlatform(val);
            setOpenPanel(null);
          }}
          onClearFilters={clearFilters}
        />

        <AdResultsToolbar
          count={filteredAds.length}
          sortBy={sortBy}
          onChangeSort={setSortBy}
          showBookmarkedOnly={showBookmarkedOnly}
          onShowAll={() => setShowBookmarkedOnly(false)}
        />

        {isEmpty ? (
          <div
            data-testid="competitor-empty-state"
            className="mt-8 flex flex-col items-center rounded-[18px] border border-[#E5E7EB] bg-[#FAFAFC] px-5 py-10 text-center"
          >
            <Bookmark className="h-7 w-7 text-[#9CA3AF]" strokeWidth={1.7} />
            <h2 className="mt-3 font-display text-[15px] font-bold text-[#111827]">
              {showBookmarkedOnly
                ? "No bookmarked ads yet"
                : "No matching ad creatives found"}
            </h2>
            <p className="mt-1 max-w-[260px] text-[12.5px] font-medium text-[#6B7280]">
              {showBookmarkedOnly
                ? "Save competitor ad creatives with the bookmark icon to review them here."
                : "Try a different keyword or reset your active filters."}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {showBookmarkedOnly ? (
                <button
                  type="button"
                  data-testid="empty-show-all-ads"
                  onClick={() => setShowBookmarkedOnly(false)}
                  className="rounded-full bg-[#111827] px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#374151]"
                >
                  Browse all ads
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="empty-reset-search"
                  onClick={() => {
                    handleClearSearch();
                    clearFilters();
                  }}
                  className="rounded-full bg-[#6846E8] px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#5535D4]"
                >
                  Reset search &amp; filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {gridAds.length > 0 && (
              <div
                data-testid="competitor-ad-grid"
                className="mt-3 grid grid-cols-1 gap-3 min-[340px]:grid-cols-2"
              >
                {gridAds.map((ad) => (
                  <CompetitorAdCard
                    key={ad.id}
                    ad={ad}
                    isBookmarked={bookmarkedIds.includes(ad.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            )}

            {listAds.length > 0 && (
              <div
                data-testid="competitor-ad-list"
                className="mt-4 space-y-3"
              >
                {listAds.map((ad) => (
                  <CompetitorAdListCard
                    key={ad.id}
                    ad={ad}
                    isBookmarked={bookmarkedIds.includes(ad.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-5 border-t border-[#F0F1F5] pt-4">
          <button
            type="button"
            data-testid="competitor-continue"
            onClick={() => {
              if (typeof onContinue === "function") onContinue();
            }}
            className="flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-[#111318] px-5 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] text-white transition-colors hover:bg-[#1E222B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6846E8] focus-visible:ring-offset-2"
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  );
}
