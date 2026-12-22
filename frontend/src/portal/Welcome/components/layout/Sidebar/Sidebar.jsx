import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, TrendingUp, Megaphone, LayoutGrid, Settings, ShieldCheck, ChevronRight } from 'lucide-react';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { path: '/business', label: 'Business Overview', icon: Home, badge: 'Live' },
  { path: '/business/customer', label: 'Customers & Reviews', icon: Users },
  { path: '/business/plan', label: 'Growth & Planning', icon: TrendingUp },
  { path: '/business/ads', label: 'Campaigns & Ads', icon: Megaphone },
  { path: '/business/tools', label: 'Integrations & Tools', icon: LayoutGrid },
  { path: '/business/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Desktop Sidebar Navigation">
      <div className={styles.navSection}>
        <div className={styles.sectionTitle}>MENU</div>
        <nav className={styles.nav}>
          {NAV_ITEMS.map(({ path, label, icon: Icon, badge }) => (
            <NavLink
              key={path}
              to={path}
              onClick={(e) => {
                if (path !== '/business') e.preventDefault();
              }}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              <div className={styles.linkLeft}>
                <Icon size={18} className={styles.linkIcon} />
                <span className={styles.linkLabel}>{label}</span>
              </div>
              {badge && <span className={styles.badge}>{badge}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Quick Merchant Profile Summary Card */}
      <div className={styles.merchantCard}>
        <div className={styles.merchantHeader}>
          <div className={styles.merchantAvatar}>KS</div>
          <div className={styles.merchantInfo}>
            <p className={styles.merchantName}>Kairo Sushi</p>
            <p className={styles.merchantSub}>Food Court, GSM Mall</p>
          </div>
        </div>
        <div className={styles.optimizationRow}>
          <span className={styles.optLabel}>Profile Setup</span>
          <span className={styles.optScore}>21%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '21%' }} />
        </div>
        <NavLink
          to="/business/plan"
          onClick={(e) => e.preventDefault()}
          className={styles.completeBtn}
        >
          <span>Complete Profile</span>
          <ChevronRight size={14} />
        </NavLink>
      </div>

      <div className={styles.footerNote}>
        <ShieldCheck size={14} className={styles.shieldIcon} />
        <span>Verified Google & Meta Partner</span>
      </div>
    </aside>
  );
}
