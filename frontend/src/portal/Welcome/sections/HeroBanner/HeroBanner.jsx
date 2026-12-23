import React from 'react';
import heroBoothImg from '../../assets/images/hero-booth.png';
import styles from './HeroBanner.module.css';

export default function HeroBanner({ onClick }) {
  return (
    <section className={styles.heroSection} aria-label="Restaurant 3D Model">
      <div className={styles.heroImageWrapper} onClick={onClick}>
        <img
          src={heroBoothImg}
          alt="Kairo Sushi 3D Booth"
          className={styles.heroImage}
        />
      </div>
    </section>
  );
}
