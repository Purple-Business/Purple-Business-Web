import React from 'react';
import { Search, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useBusiness } from '../../context';
import styles from './SearchConsoleCard.module.css';

export default function SearchConsoleCard() {
  const { data, setActiveModal, setModalData } = useBusiness();
  const gsc = data?.searchConsole ?? {};
  const ga4 = data?.googleAnalytics ?? {};
  const sparkline = gsc.sparkline ?? [];
  const queries = gsc.queries ?? [];

  return (
    <div className={styles.container}>
      {/* Search Console Card */}
      <Card className={styles.searchConsoleCard} radius="lg">
        <div className={styles.gscHeader}>
          <div className={styles.gscIconBox}>
            <Search size={16} color="#5d38ff" />
          </div>
          <div className={styles.gscTitleCol}>
            <h4 className={styles.gscTitle}>Google Search Console</h4>
            <p className={styles.gscSub}>{gsc.microsite ?? ''}</p>
          </div>
        </div>

        {/* Impressions Callout */}
        <div className={styles.impressionsCallout}>
          <div className={styles.impressionsText}>
            <span className={styles.impressionsLabel}>Organic Impressions (28d)</span>
            <span className={styles.impressionsNumber}>
              {gsc.organicImpressions ?? ''}
            </span>
          </div>
          {/* Mini Sparkline Bar Chart */}
          <div className={styles.miniSparkline}>
            {sparkline.map((val, idx) => (
              <div
                key={idx}
                className={styles.sparkBar}
                style={{ height: `${val}%` }}
                title={`Week ${idx + 1}: ${val * 120} impressions`}
              />
            ))}
          </div>
        </div>

        {/* Top Search Queries List */}
        <div className={styles.topQueriesSection}>
          <p className={styles.topQueriesHeading}>TOP SEARCH QUERIES DRIVING FOOTFALLS</p>
          <div className={styles.queriesList}>
            {queries.map((q) => (
              <div key={q.rank} className={styles.queryRow}>
                <div className={styles.queryLeft}>
                  <span className={styles.rankBadge}>{q.rank}</span>
                  <div className={styles.queryInfo}>
                    <p className={styles.queryTerm}>{q.query}</p>
                    <p className={styles.querySub}>{q.subtext}</p>
                  </div>
                </div>
                <span className={styles.queryClicks}>{q.clicks}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Google Analytics 4 Card */}
      <Card className={styles.ga4Card} radius="lg">
        <div className={styles.ga4Header}>
          <div className={styles.ga4IconBox}>
            <TrendingUp size={16} color="#5d38ff" />
          </div>
          <div className={styles.ga4TitleCol}>
            <h4 className={styles.ga4Title}>Google Analytics 4</h4>
            <p className={styles.ga4Sub}>Stream: {ga4.stream ?? ''}</p>
          </div>
          <Badge
            variant="notConnected"
            size="sm"
            className={styles.ga4BadgeClickable}
            onClick={() => {}}
          >
            Not connected
          </Badge>
        </div>
      </Card>
    </div>
  );
}
