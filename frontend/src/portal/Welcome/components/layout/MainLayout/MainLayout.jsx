import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header';
import Sidebar from '../Sidebar';
import BottomNav from '../BottomNav';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.appContainer}>
      <Header />
      <div className={styles.mainWrapper}>
        <Sidebar />
        <main className={styles.contentArea}>
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
