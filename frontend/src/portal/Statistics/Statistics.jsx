import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  Download,
  Info,
  MessageSquare,
  Receipt,
  RefreshCw,
  RotateCcw,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  computeGrowthPercent,
  formatCompactNumber,
  formatCurrency,
  getEmptyPageData,
  getPageData,
  isBackendMode,
} from './data';
import { OrderHeatmapChart } from './Charts';
import styles from './Statistics.module.css';

function StatsToast({ toast, onDismiss }) {
  if (!toast) return null;
  const isSuccess = toast.variant === 'success';

  return (
    <div className={styles.toastWrapper} role="status" aria-live="polite">
      <div className={styles.toastCard}>
        {isSuccess ? (
          <CheckCircle2 size={18} className={styles.toastSuccessIcon} aria-hidden="true" />
        ) : (
          <Info size={18} className={styles.toastInfoIcon} aria-hidden="true" />
        )}
        <span className={styles.toastMsg}>{toast.message}</span>
        <button
          type="button"
          className={styles.toastCloseBtn}
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

function getChannelIcon(tone) {
  if (tone === 'amber') return <Bike size={18} aria-hidden="true" />;
  if (tone === 'red') return <UtensilsCrossed size={18} aria-hidden="true" />;
  if (tone === 'green') return <MessageSquare size={18} aria-hidden="true" />;
  return <Receipt size={18} aria-hidden="true" />;
}

function getToneClasses(tone) {
  if (tone === 'amber') return { iconBox: styles.toneAmber, share: styles.shareAmber };
  if (tone === 'red') return { iconBox: styles.toneRed, share: styles.shareRed };
  if (tone === 'green') return { iconBox: styles.toneGreen, share: styles.shareGreen };
  return { iconBox: styles.tonePurple, share: styles.sharePurple };
}

const LINKS = { back: -1, home: '/business' };

export default function Statistics() {
  const navigate = useNavigate();
  const [data, setData] = useState(() =>
    isBackendMode() ? getEmptyPageData() : getPageData({ range: 'today' })
  );
  const [activeRange, setActiveRange] = useState('today');
  const [customFrom, setCustomFrom] = useState('2026-12-01');
  const [customTo, setCustomTo] = useState('2026-12-13');
  const [chartMetric, setChartMetric] = useState('orders');
  const [hoveredPointIndex, setHoveredPointIndex] = useState(null);
  const [channelSort, setChannelSort] = useState('revenue');
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [isSheetMinimized, setIsSheetMinimized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const requestSeqRef = useRef(0);

  const loadRangeData = async (range, from = customFrom, to = customTo, showSuccess = false) => {
    const reqId = ++requestSeqRef.current;
    if (isBackendMode()) {
      setIsLoading(true);
    }

    try {
      const next = await Promise.resolve(getPageData({ range, from, to }));
      if (reqId !== requestSeqRef.current) return;
      setData(next);
      if (showSuccess) {
        setToast({ message: 'Statistics refreshed', variant: 'success', id: Date.now() });
      }
    } catch (error) {
      if (reqId !== requestSeqRef.current) return;
      if (isBackendMode()) {
        setData(getEmptyPageData());
      }
      setToast({
        message: error?.message || 'Failed to load statistics',
        variant: 'info',
        id: Date.now(),
      });
    } finally {
      if (reqId === requestSeqRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!isBackendMode()) return undefined;
    loadRangeData('today');
    return undefined;
    // Run only on mount; reloading on customFrom/customTo changes would reset the range.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, variant = 'info') => {
    setToast({ message, variant, id: Date.now() });
  };

  const handleComingSoon = (label) => {
    showToast(`${label} — Coming soon`, 'info');
  };

  const handleRangeChange = (nextRange) => {
    setActiveRange(nextRange);
    setHoveredPointIndex(null);
    if (nextRange !== 'custom') {
      loadRangeData(nextRange);
    }
  };

  const handleApplyCustomRange = (event) => {
    event.preventDefault();
    if (!customFrom || !customTo || customFrom > customTo) {
      showToast('Please select a valid start and end date', 'info');
      return;
    }
    loadRangeData('custom', customFrom, customTo, true);
  };

  const handleExportCsv = () => {
    const summary = data?.summary ?? {};
    const channels = data?.channels ?? [];
    const heatmap = data?.heatmap ?? [];

    const rows = [
      ['Section', 'Label', 'Orders', 'Revenue (INR)', 'Share (%)'],
      ['Summary', `Sales (${activeRange})`, summary.totalOrders ?? 0, summary.salesAmount ?? 0, 100],
      ...channels.map((c) => ['Channel', c.name, c.ordersCount, c.revenue, c.sharePercent]),
      ...heatmap.map((h) => ['Heatmap', h.label || h.id, h.orders, h.revenue, '']),
    ];

    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `statistics-${activeRange}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported statistics CSV', 'success');
  };

  const header = data?.header ?? {};
  const summary = data?.summary ?? {};
  const channels = [...(data?.channels ?? [])].sort((a, b) =>
    channelSort === 'orders'
      ? (b.ordersCount ?? 0) - (a.ordersCount ?? 0)
      : (b.revenue ?? 0) - (a.revenue ?? 0)
  );
  const growthPct = computeGrowthPercent(summary.salesAmount, summary.previousSalesAmount);

  return (
    <main className={styles.pageRoot}>
      {/* Desktop / Tablet Website Navigation Bar */}
      <header className={styles.desktopNavbar}>
        <div className={styles.desktopNavbarInner}>
          <div className={styles.desktopNavLeft}>
            <button
              type="button"
              className={styles.brandBtn}
              onClick={() => handleComingSoon('Purple Business Portal')}
              aria-label="Purple Business Home"
            >
              <span className={styles.purpleSquare}>
                <img
                  src={header.purpleMarkInner}
                  alt=""
                  className={styles.purpleMarkInner}
                  width={18}
                  height={13}
                />
                <img
                  src={header.purpleMarkOuter}
                  alt=""
                  className={styles.purpleMarkOuter}
                  width={20}
                  height={16}
                />
              </span>
              <span className={styles.purpleWordmark}>
                <span>{header.brandLine1}</span>
                <span>{header.brandLine2}</span>
              </span>
            </button>

            <img
              src={header.headerDivider}
              alt=""
              className={styles.headerDivider}
              width={1}
              height={37}
            />

            <button
              type="button"
              className={styles.partnerBtn}
              onClick={() => handleComingSoon('Merchant Switcher')}
              aria-label={data?.businessName || 'Merchant'}
            >
              <span className={styles.headerLogoCrop}>
                <img src={header.kairoLogo} alt="" className={styles.headerLogoImg} />
              </span>
            </button>
          </div>

          <div className={styles.desktopNavRight}>
            <span className={styles.liveStatusPill}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>
                {formatCompactNumber(summary.totalOrders ?? 0)} Orders •{' '}
                {growthPct >= 0 ? `+${growthPct}%` : `${growthPct}%`} vs prev
              </span>
            </span>

            <button
              type="button"
              className={styles.desktopBackBtn}
              onClick={() => {
                if (window.history.state && window.history.state.idx > 0) {
                  navigate(LINKS.back);
                } else {
                  navigate(LINKS.home);
                }
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop Layer */}
      <div className={styles.backdropStage} aria-hidden={isSheetMinimized ? undefined : true}>
        <div className={styles.backdropHeader}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={() => handleComingSoon('Purple Business Portal')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label="Purple Business Home"
          >
            <span className={styles.purpleSquare}>
              <img
                src={header.purpleMarkInner}
                alt=""
                className={styles.purpleMarkInner}
                width={18}
                height={13}
              />
              <img
                src={header.purpleMarkOuter}
                alt=""
                className={styles.purpleMarkOuter}
                width={20}
                height={16}
              />
            </span>
            <span className={styles.purpleWordmark}>
              <span>{header.brandLine1}</span>
              <span>{header.brandLine2}</span>
            </span>
          </button>

          <img
            src={header.headerDivider}
            alt=""
            className={styles.headerDivider}
            width={1}
            height={37}
          />

          <button
            type="button"
            className={styles.partnerBtn}
            onClick={() => handleComingSoon('Merchant Switcher')}
            tabIndex={isSheetMinimized ? 0 : -1}
            aria-label={data?.businessName || 'Merchant'}
          >
            <span className={styles.headerLogoCrop}>
              <img src={header.kairoLogo} alt="" className={styles.headerLogoImg} />
            </span>
          </button>
        </div>

        {!isSheetMinimized && (
          <div
            className={styles.dimOverlay}
            onClick={() => {
              if (window.history.state && window.history.state.idx > 0) {
                navigate(LINKS.back);
              } else {
                navigate(LINKS.home);
              }
            }}
          />
        )}

        {isSheetMinimized && (
          <div className={styles.reopenContainer}>
            <button
              type="button"
              className={styles.reopenBtn}
              onClick={() => setIsSheetMinimized(false)}
            >
              <RotateCcw size={16} />
              <span>Reopen Statistics</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      {!isSheetMinimized && (
        <section className={styles.sheetContainer} aria-label="Business Statistics">
          <button
            type="button"
            className={styles.floatingCloseBtn}
            onClick={() => {
              if (window.history.state && window.history.state.idx > 0) {
                navigate(LINKS.back);
              } else {
                navigate(LINKS.home);
              }
            }}
            aria-label="Close statistics"
          >
            <img
              src={header.closeCircle}
              alt=""
              className={styles.closeCircleBg}
              width={49}
              height={49}
            />
            <span className={styles.closeXText} aria-hidden="true">
              X
            </span>
          </button>

          <div className={styles.sheetCard}>
            {/* Desktop Header Actions */}
            <div className={styles.desktopHeaderBlock}>
              <h1 className={styles.desktopPageTitle}>{data?.pageTitle}</h1>
              <div className={styles.desktopHeaderActions}>
                <select
                  className={styles.dateInput}
                  value={channelSort}
                  onChange={(e) => setChannelSort(e.target.value)}
                  aria-label="Sort channels"
                >
                  <option value="revenue">Sort Channels: Revenue</option>
                  <option value="orders">Sort Channels: Orders</option>
                </select>
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  disabled={isLoading}
                  onClick={() => loadRangeData(activeRange, customFrom, customTo, true)}
                >
                  <RefreshCw size={15} />
                  <span>Refresh</span>
                </button>
                <button type="button" className={styles.primaryBtn} onClick={handleExportCsv}>
                  <Download size={15} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Date Range Tabs */}
            <div className={styles.tabsTrack} role="tablist" aria-label="Date range">
              <button
                type="button"
                role="tab"
                aria-selected={activeRange === 'today'}
                disabled={isLoading}
                className={`${styles.tabBtn} ${activeRange === 'today' ? styles.tabBtnActive : ''
                  }`}
                onClick={() => handleRangeChange('today')}
              >
                Today (Live)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeRange === '7d'}
                disabled={isLoading}
                className={`${styles.tabBtn} ${activeRange === '7d' ? styles.tabBtnActive : ''
                  }`}
                onClick={() => handleRangeChange('7d')}
              >
                Last 7 Days
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeRange === 'mtd'}
                disabled={isLoading}
                className={`${styles.tabBtn} ${activeRange === 'mtd' ? styles.tabBtnActive : ''
                  }`}
                onClick={() => handleRangeChange('mtd')}
              >
                Month to Date
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeRange === 'custom'}
                disabled={isLoading}
                className={`${styles.tabBtn} ${styles.desktopCustomTab} ${activeRange === 'custom' ? styles.tabBtnActive : ''
                  }`}
                onClick={() => handleRangeChange('custom')}
              >
                Custom
              </button>
            </div>

            {activeRange === 'custom' && (
              <form onSubmit={handleApplyCustomRange} className={styles.customRangeBar}>
                <input
                  type="date"
                  className={styles.dateInput}
                  value={customFrom}
                  onChange={(e) => setCustomFrom(e.target.value)}
                  aria-label="Start date"
                />
                <span>to</span>
                <input
                  type="date"
                  className={styles.dateInput}
                  value={customTo}
                  onChange={(e) => setCustomTo(e.target.value)}
                  aria-label="End date"
                />
                <button type="submit" className={styles.primaryBtn} disabled={isLoading}>
                  Apply Range
                </button>
              </form>
            )}

            <div className={styles.layoutGrid}>
              {/* Left Column: Purple Sales Card + Channel Breakdown */}
              <div className={styles.leftColumn}>
                <div className={styles.heroSalesCard}>
                  <div className={styles.heroTopRow}>
                    <div>
                      <span className={styles.heroEyebrow}>{data?.salesLabel}</span>
                      <p className={styles.heroAmount}>
                        {formatCurrency(summary.salesAmount ?? 0)}
                      </p>
                    </div>
                  </div>

                  <div className={styles.heroMetricsGrid}>
                    <div className={styles.heroSubCard}>
                      <span className={styles.heroSubLabel}>{data?.totalOrdersLabel}</span>
                      <div className={styles.heroSubValRow}>
                        <strong className={styles.heroSubVal}>
                          {summary.totalOrders ?? 0}
                        </strong>
                        <span className={styles.heroSubUnit}>orders</span>
                      </div>
                    </div>

                    <div className={styles.heroSubCard}>
                      <span className={styles.heroSubLabel}>{data?.aovLabel}</span>
                      <div className={styles.heroSubValRow}>
                        <strong className={styles.heroSubVal}>
                          {formatCurrency(summary.avgOrderValue ?? 0)}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.channelsList}>
                  {channels.map((ch) => {
                    const tone = getToneClasses(ch.tone);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        className={styles.channelRowBtn}
                        onClick={() => setSelectedChannel(ch)}
                      >
                        <div className={styles.channelLeft}>
                          <div className={`${styles.channelIconBox} ${tone.iconBox}`}>
                            {getChannelIcon(ch.tone)}
                          </div>
                          <div className={styles.channelTextCol}>
                            <div className={styles.channelNameRow}>
                              <span className={styles.channelName}>{ch.name}</span>
                              {ch.isLive && (
                                <span className={styles.liveDotSmall} aria-label="Live" />
                              )}
                            </div>
                            <span className={styles.channelSub}>
                              {ch.ordersCount} {ch.subtitle}
                            </span>
                          </div>
                        </div>

                        <div className={styles.channelRight}>
                          <span className={styles.channelRev}>
                            {formatCurrency(ch.revenue)}
                          </span>
                          <span className={`${styles.channelShare} ${tone.share}`}>
                            {ch.sharePercent}% share
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Order Volume Heatmap */}
              <div className={styles.rightColumn}>
                <div className={styles.heatmapCard}>
                  <div className={styles.heatmapHeader}>
                    <h2 className={styles.heatmapTitle}>{data?.heatmapTitle}</h2>
                    <div className={styles.desktopChartExtras}>
                      <button
                        type="button"
                        className={`${styles.metricChip} ${chartMetric === 'orders' ? styles.metricChipActive : ''
                          }`}
                        onClick={() => setChartMetric('orders')}
                      >
                        Orders
                      </button>
                      <button
                        type="button"
                        className={`${styles.metricChip} ${chartMetric === 'revenue' ? styles.metricChipActive : ''
                          }`}
                        onClick={() => setChartMetric('revenue')}
                      >
                        Revenue
                      </button>
                    </div>
                  </div>

                  <OrderHeatmapChart
                    points={data?.heatmap ?? []}
                    metric={chartMetric}
                    hoveredIndex={hoveredPointIndex}
                    onHoverIndex={setHoveredPointIndex}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Channel Detail Modal */}
      {selectedChannel && (
        <div
          className={styles.modalBackdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedChannel(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="channel-modal-title"
        >
          <div className={styles.modalDialog}>
            <div className={styles.modalHeader}>
              <h2 id="channel-modal-title" className={styles.modalTitle}>
                {selectedChannel.name}
              </h2>
              <button
                type="button"
                className={styles.modalCloseBtn}
                onClick={() => setSelectedChannel(null)}
                aria-label="Close channel details"
              >
                <X size={18} />
              </button>
            </div>
            <div className={styles.detailStack}>
              <div className={styles.detailRow}>
                <span>Orders</span>
                <strong>
                  {selectedChannel.ordersCount} {selectedChannel.subtitle}
                </strong>
              </div>
              <div className={styles.detailRow}>
                <span>Revenue</span>
                <strong>{formatCurrency(selectedChannel.revenue)}</strong>
              </div>
              <div className={styles.detailRow}>
                <span>Share of Total Sales</span>
                <strong>{selectedChannel.sharePercent}%</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      <StatsToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
