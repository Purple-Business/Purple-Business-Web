import React from 'react';
import { useBusiness } from '../../context';
import { useToast } from '../../components/common/Toast';
import styles from './ProductsCatalog.module.css';

export default function ProductsCatalog() {
  const { data, toggleProductStatus, setActiveModal, pendingActions } = useBusiness();
  const { showToast } = useToast();
  const products = data?.products ?? [];

  const handleToggle = async (item) => {
    if (pendingActions[`toggleProductStatus:${item.id}`]) return;
    const updated = await toggleProductStatus(item.id);
    if (!updated) return;
    const updatedItem = updated.products?.find((product) => product.id === item.id);
    showToast(
      `${item.name} is now ${(updatedItem?.status ?? (item.status === 'paused' ? 'available' : 'paused')) === 'available' ? 'Available' : 'Paused / 86-ed'}`,
      'success'
    );
  };

  return (
    <section className={styles.whatYouSellSection} aria-label="What You Sell">
      <div className={styles.sectionHeaderRow}>
        <div className={styles.titleWithCount}>
          <h3 className={styles.sectionTitle}>What you sell</h3>
          <span className={styles.itemCountBadge}>{products.length} items</span>
        </div>
        <button
          type="button"
          className={styles.viewAllBtn}
          onClick={() => {}}
        >
          View all items
        </button>
      </div>

      <div className={styles.productsScrollContainer}>
        {products.map((item) => (
          <article
            key={item.id}
            className={`${styles.productCard} ${item.status === 'paused' ? styles.pausedProduct : ''}`}
            onClick={() => {}}
          >
            <div className={styles.productImgWrapper}>
              <img src={item.image} alt={item.name} className={styles.productImg} />
              {item.status === 'paused' && (
                <div className={styles.pausedBadgeOverlay}>
                  <span>Paused</span>
                </div>
              )}
            </div>
            <div className={styles.productInfo}>
              <div className={styles.productTitleRow}>
                <h4 className={styles.productName}>{item.name}</h4>
                <p className={styles.productPrice}>{item.formattedPrice}</p>
              </div>
              <span className={styles.categorySub}>{item.category}</span>
              {item.statusLabel && (
                <span className={styles.pausedLabelText}>{item.statusLabel}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
