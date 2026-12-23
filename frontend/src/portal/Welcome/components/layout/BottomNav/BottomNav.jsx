import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, TrendingUp, Megaphone, LayoutGrid } from 'lucide-react';
import styles from './BottomNav.module.css';

const NAV_ITEMS = [
  { path: '/business', label: 'Business', icon: Home },
  { path: '/customer', label: 'Customer', icon: Users },
  { path: '/plan', label: 'Plan', icon: TrendingUp },
  { path: '/ads', label: 'Ads', icon: Megaphone },
  { path: '/tools', label: 'Tools', icon: LayoutGrid },
];

export default function BottomNav() {
  return (
    <nav className={styles.bottomNav} aria-label="Mobile Navigation">
      <div className={styles.navContainer}>
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
                      <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <div className={styles.iconWrapper}>
              <Icon size={20} strokeWidth={2.2} />
            </div>
            <span className={styles.label}>{label}</span>
          </NavLink>
        ))}
      </div>
      {/* iOS Home Indicator Bar */}
      <div className={styles.homeIndicator} />
    </nav>
  );
}
