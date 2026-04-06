import styles from './pdp.module.css';

export default function PDPLoading() {
  return (
    <div className={styles.page}>
      <div className={styles.productLayout}>
        <div className={styles.gallery}>
          <div className="skeleton" style={{ aspectRatio: '1/1', borderRadius: '12px', width: '100%' }} />
          <div className={styles.thumbs} style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton" style={{ width: '80px', height: '80px', borderRadius: '8px' }} />
            ))}
          </div>
        </div>
        <div className={styles.info}>
          <div className="skeleton" style={{ width: '100px', height: '14px', marginBottom: '8px' }} />
          <div className="skeleton" style={{ width: '300px', height: '48px', marginBottom: '24px' }} />
          <div className="skeleton" style={{ width: '150px', height: '32px', marginBottom: '40px' }} />
          <div className="skeleton" style={{ width: '100px', height: '18px', marginBottom: '16px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '40px' }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '48px', borderRadius: '8px' }} />
            ))}
          </div>
          <div className="skeleton" style={{ width: '100%', height: '56px', borderRadius: '100px' }} />
        </div>
      </div>
    </div>
  );
}
