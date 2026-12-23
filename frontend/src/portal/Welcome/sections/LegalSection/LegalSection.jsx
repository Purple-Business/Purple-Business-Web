import React from 'react';
import Card from '../../components/common/Card';
import { useBusiness } from '../../context';
import styles from './LegalSection.module.css';

export default function LegalSection() {
  const { data, setActiveModal } = useBusiness();
  const legal = data?.legal ?? {};

  return (
    <Card className={styles.legalCard} radius="lg">
      <div className={styles.legalHeader}>
        <h4 className={styles.legalTitle}>Legal &amp; Registration</h4>
        <button
          type="button"
          className={styles.legalEditBtn}
          onClick={() => {}}
        >
          Edit
        </button>
      </div>

      <div className={styles.legalRows}>
        <div className={styles.legalRow}>
          <span className={styles.legalKey}>Legal Entity</span>
          <span className={styles.legalVal}>{legal.entity ?? ''}</span>
        </div>
        <div className={styles.legalDivider} />

        <div className={styles.legalRow}>
          <span className={styles.legalKey}>Brand Trade Name</span>
          <span className={styles.legalVal}>{legal.brandTradeName ?? ''}</span>
        </div>
        <div className={styles.legalDivider} />

        <div className={styles.legalRow}>
          <div className={styles.fssaiCol}>
            <span className={styles.legalKey}>FSSAI License</span>
            <span className={styles.fssaiValidity}>{legal.fssaiValidity ?? ''}</span>
          </div>
          <span className={styles.legalValMono}>{legal.fssaiLicense ?? ''}</span>
        </div>
        <div className={styles.legalDivider} />

        <div className={styles.legalRow}>
          <span className={styles.legalKey}>GSTIN Registered</span>
          <span className={styles.legalValMono}>{legal.gstin ?? ''}</span>
        </div>
      </div>
    </Card>
  );
}
