import React, { useState } from 'react';
import {
  Link as LinkIcon,
  Copy,
  Check,
  Eye,
  Edit2,
  Star,
  Sparkles,
  Heart,
  Download
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { useBusiness } from '../../context';
import { useToast } from '../../components/common/Toast';
import { copyToClipboard } from '../../utils/helpers';
import qrCodeImg from '../../assets/images/qr-code.png';
import styles from './UrlHubCard.module.css';

export default function UrlHubCard() {
  const { data, setActiveModal } = useBusiness();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const profile = data ?? {};
  const stats = profile.stats ?? {};
  const advantages = profile.advantages ?? [];

  const handleCopyUrl = async () => {
    try {
      await copyToClipboard(profile.fullUrl ?? '');
      setCopied(true);
      showToast('Page link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      showToast('Failed to copy link', 'error');
    }
  };

  return (
    <Card className={styles.urlHubCard} radius="2xl">
      <div className={styles.urlHubHeader}>
        <div className={styles.googleMarkContainer}>
          <div className={styles.purpleLogoTiny}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <polygon points="12 3 21 19 3 19" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="11" r="1.5" fill="#ffffff" />
            </svg>
          </div>
        </div>
        <h3 className={styles.urlHubHeading}>Purple Business page</h3>
        <Badge variant="live" dot>Live</Badge>
      </div>

      {/* URL Box with Copy Button */}
      <div className={styles.urlContainerBox}>
        <div className={styles.urlTextSide}>
          <LinkIcon size={12} className={styles.linkIconSmall} />
          <span className={styles.urlPrefix}>purplebusiness.in/</span>
          <span className={styles.urlSlug}>{profile.brandId ?? ''}</span>
        </div>
        <button
          type="button"
          className={styles.copyBtn}
          onClick={() => {}}
          aria-label="Copy website URL"
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Preview Page & Edit Page Action Buttons */}
      <div className={styles.hubActionBtnsRow}>
        <Button
          variant="secondary"
          icon={<Eye size={12} />}
          className={styles.previewPageBtn}
          onClick={() => {}}
        >
          Preview Page
        </Button>
        <Button
          variant="pill"
          icon={<Edit2 size={12} />}
          className={styles.editPageBtn}
          onClick={() => {}}
        >
          Edit Page
        </Button>
      </div>

      {/* URL Analytics Stats Row */}
      <div className={styles.statsContainerBox}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Views</span>
          <span className={styles.statValue}>{stats.views ?? 0}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Clicks</span>
          <span className={styles.statValue}>{stats.clicks ?? 0}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Avg Time</span>
          <span className={styles.statValue}>{stats.avgTime ?? ''}</span>
        </div>
      </div>

      {/* Advantages List */}
      <div className={styles.advantagesList}>
        {advantages.map((adv) => (
          <div
            key={adv.id}
            className={styles.advantageItem}
            onClick={() => {}}
          >
            <div className={styles.advantageIconOverlay}>
              {adv.id === 'reviews' && <Star size={18} color="#5d38ff" />}
              {adv.id === 'ai-content' && <Sparkles size={18} color="#5d38ff" />}
              {adv.id === 'all-links' && <LinkIcon size={18} color="#5d38ff" />}
              {adv.id === 'story' && <Heart size={18} color="#5d38ff" />}
            </div>
            <div className={styles.advantageCopy}>
              <p className={styles.advantageTitle}>{adv.title}</p>
              <p className={styles.advantageDesc}>{adv.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* QR Code Standee Card */}
      <div className={styles.qrCardContainer}>
        <div className={styles.qrBox}>
          <img src={qrCodeImg} alt="QR Code" className={styles.qrImg} />
        </div>
        <div className={styles.qrTextCol}>
          <p className={styles.qrTitle}>
            QR for customers to scan and leave a 5 star Google review
          </p>
          <Button
            variant="outline"
            size="sm"
            icon={<Download size={12} />}
            className={styles.downloadStandeeBtn}
            onClick={() => {}}
          >
            Download Standee
          </Button>
        </div>
      </div>
    </Card>
  );
}
