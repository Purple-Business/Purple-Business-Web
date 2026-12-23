import React from 'react';
import { NavLink } from 'react-router-dom';
import { Wifi, BatteryMedium, Signal, Search, Bell, ExternalLink, HelpCircle } from 'lucide-react';
import kairoLogo from '../../../assets/images/kairo-logo.png';
import { useWindowSize } from '../../../hooks/useWindowSize';
import styles from './Header.module.css';

export default function Header() {
  const { isDesktop } = useWindowSize();

  return (
    <header className={styles.header}>
      {/* Mobile status bar */}
      {/* <div className={styles.statusBar}>
        <span className={styles.time}>9:41</span>
        <div className={styles.statusIcons}>
          <Signal size={14} strokeWidth={2.5} className={styles.statusIcon} />
          <Wifi size={14} strokeWidth={2.5} className={styles.statusIcon} />
          <BatteryMedium size={18} strokeWidth={2.5} className={styles.statusIcon} />
        </div>
      </div> */}

      {/* Main Brand Bar */}
      <div className={styles.brandBar}>
        <div className={styles.brandContainer}>
          {/* Purple Business Logo */}
          <NavLink to="/business" className={styles.brandLeft} aria-label="Purple Business Home">
            <div className={styles.purpleLogoBadge}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <polygon points="12 3 21 19 3 19" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
                <polygon points="12 19 16.5 11 7.5 11" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
                <circle cx="12" cy="3" r="1.5" fill="#ffffff" />
                <circle cx="3" cy="19" r="1.5" fill="#ffffff" />
                <circle cx="21" cy="19" r="1.5" fill="#ffffff" />
                <circle cx="12" cy="11" r="1" fill="#ffffff" />
              </svg>
            </div>
            <div className={styles.purpleText}>
              <span className={styles.purpleTextLine}>purple</span>
              <span className={styles.purpleTextLine}>business.</span>
            </div>
          </NavLink>

          {/* Divider Line */}
          <div className={styles.logoDivider} />

          {/* Kairo Sushi Co-brand Logo */}
          <div className={styles.merchantBrand}>
            <img src={kairoLogo} alt="Kairo Sushi" className={styles.kairoLogoImg} />
          </div>
        </div>

        {/* Desktop Header Extras */}
        {isDesktop && (
          <div className={styles.desktopControls}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search settings, tools, reviews..."
                className={styles.searchInput}
              />
            </div>
            <div className={styles.headerActions}>
              <button className={styles.headerBtn} aria-label="Notifications" title="Notifications">
                <Bell size={18} />
                <span className={styles.notifDot} />
              </button>
              <button className={styles.headerBtn} aria-label="Help & Docs" title="Help & Docs">
                <HelpCircle size={18} />
              </button>
              <div className={styles.liveIndicator}>
                <span className={styles.livePulse} />
                <span>Store Live</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
