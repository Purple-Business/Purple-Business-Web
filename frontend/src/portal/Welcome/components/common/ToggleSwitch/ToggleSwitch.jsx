import React from 'react';
import styles from './ToggleSwitch.module.css';

export default function ToggleSwitch({
  checked = false,
  onChange,
  disabled = false,
  ariaLabel = 'Toggle switch',
  id
}) {
  return (
    <label className={`${styles.switch} ${disabled ? styles.disabled : ''}`} htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
        disabled={disabled}
        aria-label={ariaLabel}
        className={styles.input}
      />
      <span className={styles.slider}>
        <span className={styles.thumb} />
      </span>
    </label>
  );
}
