import React from 'react';
import {
  Sparkles,
  Share2,
  ExternalLink,
  Download,
  RefreshCw,
  TrendingUp,
  Star,
  ShoppingBag,
  ShieldCheck
} from 'lucide-react';
import { useBusiness } from '../../context';
import { useToast } from '../../components/common/Toast';
import { copyToClipboard } from '../../utils/helpers';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import styles from './WelcomeBanner.module.css';

export default function WelcomeBanner() {
  const { data, syncPos, setActiveModal, pendingActions } = useBusiness();
  const { showToast } = useToast();
  const profile = data ?? {};
  const reviews = profile.reviews ?? {};
  const businessName = profile.businessName ?? '';
  const optimizationScore = profile.profileOptimizationScore ?? 0;
  const organicImpressions = profile.searchConsole?.organicImpressions ?? '';

  const handleShare = async () => {
    try {
      await copyToClipboard(profile.fullUrl ?? '');
      showToast('Storefront link copied to clipboard!', 'success');
    } catch (err) {
      showToast('Failed to copy link', 'error');
    }
  };

  const handleQuickSync = async () => {
    showToast('Syncing real-time records with Petpooja POS and Google...', 'info');
    const updated = await syncPos();
    if (updated) showToast('Telemetry updated with latest counter records!', 'success');
  };

  return (
    <div className={styles.welcomeContainer}>
      {/* Top Welcome Action Bar */}
      <div className={styles.topBar}>
        <div className={styles.welcomeTextGroup}>
          <div className={styles.titleRow}>
            <h1 className={styles.welcomeHeading}>Welcome back, {businessName}</h1>
            <Badge variant="live" dot size="sm">
              Operational
            </Badge>
          </div>
          <p className={styles.welcomeSub}>
            Merchant ID: <strong>KS-HYD-500049</strong> · Food Court, GSM Mall, Hyderabad · Omnichannel Active
          </p>
        </div>

        <div className={styles.quickActions}>
          <Button
            variant="outline"
            size="sm"
            icon={<Share2 size={13} />}
            onClick={() => {}}
          >
            Share Page
          </Button>
          <Button
            variant="secondary"
            size="sm"
            icon={<ExternalLink size={13} />}
            onClick={() => {}}
          >
            Live Preview
          </Button>
          <Button
            variant="outline"
            size="sm"
            icon={<Download size={13} />}
            onClick={() => {}}
          >
            QR Standee
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={<RefreshCw size={13} />}
            onClick={() => {}}
          >
            Sync POS
          </Button>
        </div>
      </div>

      {/* 4 Executive KPI Cards across Desktop */}
      <div className={styles.kpiGrid}>
        {/* KPI 1: Optimization Score */}
        <div
          className={styles.kpiCard}
          onClick={() => {}}
        >
          <div className={styles.kpiTop}>
            <span className={styles.kpiLabel}>PROFILE OPTIMIZATION</span>
            <span className={styles.kpiBadgeAlert}>Needs Boost</span>
          </div>
          <div className={styles.kpiValueRow}>
            <span className={styles.kpiBigNumber}>{optimizationScore}%</span>
            <Sparkles size={20} className={styles.kpiIconAlert} />
          </div>
          <div className={styles.kpiProgressBar}>
            <div
              className={styles.kpiProgressFill}
              style={{ width: `${optimizationScore}%` }}
            />
          </div>
          <span className={styles.kpiHint}>+35% boost available from pending tasks</span>
        </div>

        {/* KPI 2: Total Impressions */}
        <div
          className={styles.kpiCard}
          onClick={() => {}}
        >
          <div className={styles.kpiTop}>
            <span className={styles.kpiLabel}>ORGANIC IMPRESSIONS (28D)</span>
            <span className={styles.kpiBadgeGreen}>+14.2%</span>
          </div>
          <div className={styles.kpiValueRow}>
            <span className={styles.kpiBigNumber}>{organicImpressions}</span>
            <TrendingUp size={20} className={styles.kpiIconGreen} />
          </div>
          <span className={styles.kpiHint}>Top query: <strong>sushi near me kondapur</strong></span>
        </div>

        {/* KPI 3: Google Rating */}
        <div
          className={styles.kpiCard}
          onClick={() => {}}
        >
          <div className={styles.kpiTop}>
            <span className={styles.kpiLabel}>GOOGLE REVIEWS</span>
            <span className={styles.kpiBadgePurple}>4.8 / 5.0</span>
          </div>
          <div className={styles.kpiValueRow}>
            <span className={styles.kpiBigNumber}>{reviews.totalReviews ?? 0} Total</span>
            <div className={styles.starsCluster}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
          </div>
          <span className={styles.kpiHint}>
            <strong>{reviews.unansweredReviews ?? 0} unanswered</strong> · AI auto-reply available
          </span>
        </div>

        {/* KPI 4: POS & Billing */}
        <div
          className={styles.kpiCard}
          onClick={() => {}}
        >
          <div className={styles.kpiTop}>
            <span className={styles.kpiLabel}>TODAY'S ORDERS & SALES</span>
            <span className={styles.kpiBadgeGreen}>Petpooja Live</span>
          </div>
          <div className={styles.kpiValueRow}>
            <span className={styles.kpiBigNumber}>₹27,840</span>
            <ShoppingBag size={20} className={styles.kpiIconPurple} />
          </div>
          <span className={styles.kpiHint}>68 completed counter &amp; dine-in orders</span>
        </div>
      </div>
    </div>
  );
}
