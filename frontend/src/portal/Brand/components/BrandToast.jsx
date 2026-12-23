import { CheckCircle2, Info, X } from 'lucide-react';
import styles from './BrandToast.module.css';

export default function BrandToast({ toast, onDismiss }) {
  if (!toast) return null;

  const isSuccess = toast.variant === 'success';

  return (
    <div className={styles.toastWrapper} role="status" aria-live="polite">
      <div className={`${styles.toast} ${isSuccess ? styles.toastSuccess : styles.toastInfo}`}>
        <span className={styles.iconSlot} aria-hidden="true">
          {isSuccess ? <CheckCircle2 size={18} /> : <Info size={18} />}
        </span>
        <span className={styles.message}>{toast.message}</span>
        <button
          type="button"
          className={styles.dismissBtn}
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
