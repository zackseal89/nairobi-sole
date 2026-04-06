'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShopifyProduct, formatPrice } from '@/lib/shopify';
import { useCart } from '@/lib/cart-context';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: ShopifyProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const firstVariant = product.variants.edges[0]?.node;
  const firstAvailableVariant = product.variants.edges.find(v => v.node.availableForSale)?.node;

  const price = product.priceRange.minVariantPrice.amount;
  const currency = product.priceRange.minVariantPrice.currencyCode;
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice?.amount;

  const isNew = product.tags.includes('new-drop') || product.tags.includes('new');
  const isLimited = product.tags.includes('limited') || product.tags.includes('limited-edition');

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (firstAvailableVariant) {
      addItem(firstAvailableVariant.id);
    } else if (firstVariant) {
      addItem(firstVariant.id);
    }
  };

  const imageUrl = product.images.edges[0]?.node.url || '/placeholder.png';
  const altImageUrl = product.images.edges[1]?.node.url;

  return (
    <Link href={`/product/${product.handle}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className={styles.image}
          loading="lazy"
        />
        {altImageUrl && (
          <Image
            src={altImageUrl}
            alt={`${product.title} alternate`}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className={styles.imageAlt}
            loading="lazy"
          />
        )}
        <div className={styles.badges}>
          {isNew && <span className={`${styles.badge} ${styles.badgeNew}`}>New</span>}
          {isLimited && (
            <span className={`${styles.badge} ${styles.badgeLimited}`}>Limited</span>
          )}
          {compareAtPrice && parseFloat(compareAtPrice) > parseFloat(price) && (
            <span className={`${styles.badge} ${styles.badgeSale}`}>Sale</span>
          )}
        </div>
      </div>
      <div className={styles.info}>
        <span className={styles.brand}>{product.vendor}</span>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(price, currency)}</span>
          {compareAtPrice && parseFloat(compareAtPrice) > parseFloat(price) && (
            <span className={styles.comparePrice}>
              {formatPrice(compareAtPrice, currency)}
            </span>
          )}
        </div>
        <button
          className={styles.addBtn}
          onClick={handleQuickAdd}
          disabled={!firstAvailableVariant}
        >
          {firstAvailableVariant ? 'Quick Add' : 'Sold Out'}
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
