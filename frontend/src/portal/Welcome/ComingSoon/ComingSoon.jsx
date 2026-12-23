import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import styles from './ComingSoon.module.css';

export default function ComingSoon({ title: propTitle }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine section name from URL path
  const pathName = location.pathname.replace('/', '') || 'Feature';
  const pageTitle = propTitle || pathName.charAt(0).toUpperCase() + pathName.slice(1);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconCircle}>
          <Clock size={36} className={styles.icon} />
        </div>
        <div className={styles.badge}>
          <Sparkles size={13} />
          <span>IN DEVELOPMENT</span>
        </div>
        <h1 className={styles.title}>{pageTitle}</h1>
        <p className={styles.description}>
          This section is currently under active development as part of the Purple Business suite. All core interactions and data controls are available on the main Business Dashboard.
        </p>
        <div className={styles.actions}>
          <Button
            variant="primary"
            icon={<ArrowLeft size={16} />}
            onClick={() => navigate('/business')}
          >
            Back to Business Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
