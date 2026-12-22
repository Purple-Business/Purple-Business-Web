import React from 'react';
import { Users, CheckCircle } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { useBusiness } from '../../context';
import styles from './MetaSuiteCard.module.css';

export default function MetaSuiteCard() {
  const { data, setActiveModal } = useBusiness();
  const meta = data?.metaBusinessSuite ?? {};

  return (
    <Card className={styles.metaCard} radius="lg">
      <div className={styles.metaHeader}>
        <div className={styles.metaBadgesGroup}>
          <div className={styles.instagramBadge}>
            <div className={styles.igGradientBox}>
              <div className={styles.igInnerCircle} />
            </div>
          </div>
          <div className={styles.facebookBadge}>
            <span className={styles.fbLetter}>f</span>
          </div>
        </div>

        <div className={styles.metaTitleGroup}>
          <div className={styles.metaTitleWithVerified}>
            <span className={styles.metaHeading}>Meta Business Suite</span>
            <CheckCircle size={14} className={styles.verifiedIcon} />
          </div>
          <span className={styles.metaSub}>{meta.status ?? ''}</span>
        </div>

        <Button
          variant="pill"
          size="sm"
          className={styles.switchAccountBtn}
          onClick={() => {}}
        >
          Switch
        </Button>
      </div>

      {/* Connected Accounts Stack */}
      <div className={styles.connectedAccountsStack}>
        <div className={styles.accountRow}>
          <div className={styles.accountNameGroup}>
            <span className={styles.accountAtIcon}>@</span>
            <span className={styles.accountHandle}>{meta.instagramHandle ?? ''}</span>
            <Badge variant="tag" size="sm">IG Business</Badge>
          </div>
          <CheckCircle size={15} className={styles.accountCheck} />
        </div>

        <div className={styles.accountRow}>
          <div className={styles.accountNameGroup}>
            <span className={styles.accountPageIcon}>📄</span>
            <span className={styles.accountHandle}>{meta.facebookPage ?? ''}</span>
            <Badge variant="tag" size="sm">FB Page</Badge>
          </div>
          <CheckCircle size={15} className={styles.accountCheck} />
        </div>
      </div>

      {/* Follower Reach Bar */}
      <div className={styles.followerReachBar}>
        <Users size={16} className={styles.followerIcon} />
        <p className={styles.followerText}>
          <strong>{meta.followerReach ?? ''}</strong> · {meta.followerRegion ?? ''}
        </p>
      </div>
    </Card>
  );
}
