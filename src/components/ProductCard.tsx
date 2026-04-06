'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product, formatPrice } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const firstAvailableSize = product.sizes.find(s => s.available);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (firstAvailableSize) {
      addItem(product, firstAvailableSize.size);
    }
  };

  return (
    <Link href={`/product/${product.handle}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className={styles.image}
          loading="lazy"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.title} alternate`}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className={styles.imageAlt}
            loading="lazy"
          />
        )}
        <div className={styles.badges}>
          {product.isNew && <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>}
          {product.category === 'limited' && (
            <span className={`${styles.badge} ${styles.badgeLimited}`}>Limited</span>
          )}
          {product.compareAtPrice && (
            <span className={`${styles.badge} ${styles.badgeSale}`}>Sale</span>
          )}
        </div>
      </div>
      <div className={styles.info}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className={styles.comparePrice}>
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <button className={styles.addBtn} onClick={handleQuickAdd}>
          Quick Add
        </button>
      </div>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={`skeleton ${styles.skeletonImage}`} />
      <div className={styles.skeletonInfo}>
        <div className={`skeleton ${styles.skeletonLine} ${styles.skeletonLineShort}`} />
        <div className={`skeleton ${styles.skeletonLine}`} />
        <div className={`skeleton ${styles.skeletonLine} ${styles.skeletonLineShort}`} />
      </div>
    </div>
  );
}
