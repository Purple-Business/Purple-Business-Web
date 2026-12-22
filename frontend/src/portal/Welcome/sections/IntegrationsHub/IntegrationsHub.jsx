import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Layers } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { useBusiness } from '../../context';
import styles from './IntegrationsHub.module.css';

const LINKS = { statistics: '/business/statistics' };

export default function IntegrationsHub() {
  const navigate = useNavigate();
  const { setActiveModal, setModalData } = useBusiness();

  return (
    <div className={styles.integrationsGroup}>
      {/* WhatsApp Business */}
      <Card className={styles.integrationCard} radius="md">
        <div className={styles.integrationLeft}>
          <div className={`${styles.integrationIconBox} ${styles.whatsappIconBg}`}>
            <span className={styles.chatEmoji}>💬</span>
          </div>
          <div className={styles.integrationTextCol}>
            <h4 className={styles.integrationTitle}>WhatsApp Business</h4>
            <p className={styles.integrationDesc}>Customer chats, order updates</p>
          </div>
        </div>
        <Button
          variant="pillSubtle"
          size="sm"
          onClick={() => {}}
        >
          Connect &gt;
        </Button>
      </Card>

      {/* Payments & QR Gateways */}
      <Card className={styles.integrationCard} radius="md">
        <div className={styles.integrationLeft}>
          <div className={`${styles.integrationIconBox} ${styles.paymentsIconBg}`}>
            <DollarSign size={18} color="#5d38ff" />
          </div>
          <div className={styles.integrationTextCol}>
            <h4 className={styles.integrationTitle}>Payments &amp; QR Gateways</h4>
            <p className={styles.integrationDesc}>Pine Labs, UPI, Paytm Soundbox</p>
          </div>
        </div>
        <Button
          variant="pillSubtle"
          size="sm"
          onClick={() => {}}
        >
          Connect &gt;
        </Button>
      </Card>

      {/* POS / Billing (Connected) */}
      <Card className={styles.posCard} radius="md">
        <div className={styles.posTopRow}>
          <div className={styles.integrationLeft}>
            <div className={`${styles.integrationIconBox} ${styles.posIconBg}`}>
              <Layers size={18} color="#5d38ff" />
            </div>
            <div className={styles.integrationTextCol}>
              <div className={styles.posTitleWithDot}>
                <h4 className={styles.integrationTitle}>POS / Billing</h4>
                <span className={styles.greenLiveDot} />
              </div>
              <p className={styles.integrationDesc}>Integrate POS and get insights</p>
            </div>
          </div>
          <div className={styles.connectedTagWrapper}>
            <Badge variant="connected" size="sm">✓ Connected</Badge>
          </div>
        </div>

        <div className={styles.posBottomRow}>
          <Button
            variant="outline"
            size="sm"
            className={styles.viewStatsBtn}
            onClick={() => navigate(LINKS.statistics)}
          >
            View Statistics
          </Button>
        </div>
      </Card>

      {/* Accounting & Tally */}
      <Card className={styles.integrationCard} radius="md">
        <div className={styles.integrationLeft}>
          <div className={`${styles.integrationIconBox} ${styles.accountingIconBg}`}>
            <span className={styles.ledgerEmoji}>📘</span>
          </div>
          <div className={styles.integrationTextCol}>
            <h4 className={styles.integrationTitle}>Accounting &amp; Tally</h4>
            <p className={styles.integrationDesc}>Revenue, overheads &amp; monthly</p>
          </div>
        </div>
        <Button
          variant="pillSubtle"
          size="sm"
          onClick={() => {}}
        >
          Connect &gt;
        </Button>
      </Card>
    </div>
  );
}
