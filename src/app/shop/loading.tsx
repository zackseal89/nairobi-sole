import styles from './shop.module.css';

export default function ShopSkeleton() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="skeleton" style={{ width: '120px', height: '20px', marginBottom: '8px' }} />
        <div className="skeleton" style={{ width: '200px', height: '40px' }} />
      </div>

      <div className={styles.grid}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className={styles.skeletonCard}>
            <div className="skeleton" style={{ aspectRatio: '1/1', borderRadius: '12px' }} />
            <div style={{ marginTop: '16px' }}>
              <div className="skeleton" style={{ width: '40%', height: '14px', marginBottom: '8px' }} />
              <div className="skeleton" style={{ width: '80%', height: '20px', marginBottom: '8px' }} />
              <div className="skeleton" style={{ width: '30%', height: '16px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
