import React from 'react';
import journeyDashes from '../../assets/images/journey-dashes.png';
import Button from '../../components/common/Button';
import { useBusiness } from '../../context';
import styles from './SetupJourney.module.css';

export default function SetupJourney() {
  const { setActiveModal } = useBusiness();

  return (
    <section className={styles.journeySection} aria-label="Business Setup Journey">
      <div className={styles.journeyCard}>
        <img
          src={journeyDashes}
          alt=""
          className={styles.journeyTrackImg}
          aria-hidden="true"
        />

        {/* Stepper Markers */}
        <div className={styles.stepperContainer}>
          <div className={`${styles.stepNode} ${styles.step1}`}>
            <span className={styles.stepNumCompleted}>1</span>
            <div className={styles.completedMarker}>✓</div>
          </div>

          <div className={`${styles.stepNode} ${styles.step2}`}>
            <span className={styles.stepNumCompleted}>2</span>
            <div className={styles.completedMarker}>✓</div>
          </div>

          <div className={`${styles.stepNode} ${styles.step3}`}>
            <span className={styles.stepNumCurrent}>3</span>
            <div className={styles.currentMarkerHalo}>
              <div className={styles.currentMarkerRing}>
                <span className={styles.currentMarkerCheck}>✓</span>
              </div>
            </div>
          </div>

          <div className={`${styles.stepNode} ${styles.step4}`}>
            <span className={styles.stepNumLocked}>4</span>
            <div className={styles.lockedMarker}>
              <span className={styles.lockIcon}>🔒</span>
            </div>
          </div>

          <div className={`${styles.stepNode} ${styles.step5}`}>
            <span className={styles.stepNumLocked}>5</span>
            <div className={styles.lockedMarker}>
              <span className={styles.lockIcon}>🔒</span>
            </div>
          </div>
        </div>

        {/* Title and Continue Action */}
        <div className={styles.journeyContent}>
          <div className={styles.journeyTitleWrapper}>
            <h2 className={styles.journeyTitle}>
              Tell us more about <br />your business
            </h2>
          </div>
          <Button
            variant="primary"
            className={styles.journeyContinueBtn}
            onClick={() => {}}
          >
            Continue
          </Button>
        </div>
      </div>
    </section>
  );
}
