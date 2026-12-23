import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Sparkles } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ToggleSwitch from '../../components/common/ToggleSwitch';
import { useBusiness } from '../../context';
import { useToast } from '../../components/common/Toast';
import googleIcon from '../../assets/images/google-icon.png';
import storefrontBanner from '../../assets/images/storefront-banner.png';
import styles from './GoogleProfileCard.module.css';

const LINKS = {
  timings: '/business/timings',
};

export default function GoogleProfileCard() {
  const navigate = useNavigate();
  const { data, toggleAiFeature, setActiveModal, pendingActions } = useBusiness();
  const { showToast } = useToast();
  const profile = data ?? {};
  const reviews = profile.reviews ?? {};
  const automations = profile.aiAutomations ?? {};
  const optimizationScore = profile.profileOptimizationScore ?? 0;

  const handleToggleAutoReply = async (checked) => {
    const updated = await toggleAiFeature('autoReply', checked);
    if (!updated) return;
    showToast(
      checked ? 'AI Auto-reply activated (replies generated within 24h)!' : 'AI Auto-reply paused',
      'success'
    );
  };

  const handleToggleAutoUpdate = async (checked) => {
    const updated = await toggleAiFeature('autoUpdatePage', checked);
    if (!updated) return;
    showToast(
      checked ? 'AI Auto-update activated (Google page synchronized)!' : 'AI Auto-update paused',
      'success'
    );
  };

  return (
    <Card className={styles.connectedListingCard} radius="lg">
      {/* Header */}
      <div className={styles.listingHeader}>
        <div className={styles.googleMarkContainer}>
          <img src={googleIcon} alt="Google" className={styles.googleMarkImg} />
        </div>
        <div className={styles.listingHeaderTitles}>
          <h3 className={styles.listingHeading}>Google business profile</h3>
          <button
            type="button"
            className={styles.viewOnGoogleBtn}
            onClick={() => navigate(LINKS.timings)}
          >
            View on Google
          </button>
        </div>
        <div className={styles.liveBadgeWrapper}>
          <Badge variant="live" dot>Live</Badge>
        </div>
      </div>

      {/* Storefront Image */}
      <div className={styles.merchantIllustrationBox}>
        <img
          src={storefrontBanner}
          alt="Kairo Sushi Storefront & Food Court"
          className={styles.storefrontBannerImg}
        />
      </div>

      {/* Merchant Details */}
      <div className={styles.merchantDetails}>
        <div className={styles.merchantTitleRow}>
          <h2 className={styles.merchantName}>{profile.businessName ?? ''}</h2>
          <button
            type="button"
            className={styles.scheduleLinkBtn}
            onClick={() => navigate(LINKS.timings)}
          >
            {profile.hoursText || 'See hours and schedule'}
          </button>
        </div>

        <div className={styles.merchantMeta}>
          <p className={styles.metaCategory}>{profile.tagline ?? ''}</p>
          <p className={styles.metaAddress}>{profile.address ?? ''}</p>
        </div>

        {/* Profile Optimization Progress Box */}
        <div className={styles.optimizationBox}>
          <div className={styles.optHeader}>
            <span className={styles.optTitle}>PROFILE OPTIMIZATION</span>
          </div>
          <div className={styles.optBody}>
            <div className={styles.scoreRow}>
              <span className={styles.scorePercent}>{optimizationScore}%</span>
            </div>
            <div className={styles.optProgressBar}>
              <div
                className={styles.optProgressFill}
                style={{ width: `${optimizationScore}%` }}
              />
            </div>
            <Button
              variant="primary"
              fullWidth
              size="lg"
              className={styles.optimizeCtaBtn}
              onClick={() => {}}
            >
              Optimize Google Profile
            </Button>
          </div>
        </div>

        {/* Reviews Summary Section */}
        <div className={styles.reviewsSection}>
          <h3 className={styles.reviewsHeading}>Reviews</h3>

          {/* Rating Card */}
          <div className={styles.ratingCard}>
            <div className={styles.ratingInfoLeft}>
              <span className={styles.ratingLabel}>RATING</span>
              <button
                type="button"
                className={styles.viewOnGoogleBtn}
                onClick={() => navigate(LINKS.timings)}
              >
                {reviews.ratingTrend || '0.2↑ from last week'}
              </button>
            </div>
            <div className={styles.ratingScoreRight}>
              <span className={styles.ratingBigNumber}>
                {reviews.rating ?? 0}
              </span>
              <div className={styles.starsWrapper}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={12}
                    className={styles.goldStar}
                    fill="#f59e0b"
                    color="#f59e0b"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Reviews Count Stats Row */}
          <div className={styles.reviewsStatsRow}>
            <div className={styles.reviewsStatCol}>
              <span className={styles.reviewsStatLabel}>Total reviews</span>
              <span className={styles.reviewsStatVal}>{reviews.totalReviews ?? 0}</span>
            </div>
            <div className={styles.reviewsStatCol}>
              <span className={styles.reviewsStatLabel}>Unanswered reviews</span>
              <span className={styles.reviewsStatVal}>{reviews.unansweredReviews ?? 0}</span>
            </div>
          </div>

          {/* View All Reviews Button */}
          <Button
            variant="outline"
            className={styles.viewReviewsBtn}
            onClick={() => {}}
          >
            View 47 reviews
          </Button>
        </div>

        {/* AI Auto-Reply & Page Automation Card */}
        <div className={styles.aiReplyCard}>
          <p className={styles.aiCardTitle}>
            Grow your Google Profile with Purple Business AI
          </p>

          <div className={styles.aiToggleRow}>
            <span className={styles.aiSparkleIcon}>✦</span>
            <div className={styles.aiToggleContent}>
              <p className={styles.aiToggleTitle}>
                AI Auto-reply to reviews within 24 hours
              </p>
            </div>
            <ToggleSwitch
              id="ai-auto-reply"
              checked={automations.autoReply ?? false}
              onChange={() => {}}
              ariaLabel="Toggle AI Auto-reply"
            />
          </div>

          <div className={styles.aiToggleRow}>
            <span className={styles.aiSparkleIcon}>✦</span>
            <div className={styles.aiToggleContent}>
              <p className={styles.aiToggleTitle}>
                AI Auto-update the Google Business Page
              </p>
            </div>
            <ToggleSwitch
              id="ai-auto-update"
              checked={automations.autoUpdatePage ?? false}
              onChange={() => {}}
              ariaLabel="Toggle AI Auto-update"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
