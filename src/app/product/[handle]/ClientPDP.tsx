'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type Product, formatPrice } from '@/lib/mock-data';
import { useCart } from '@/lib/cart-context';
import ProductCard from '@/components/ProductCard';
import styles from './pdp.module.css';

interface ClientPDPProps {
  product: Product;
  related: Product[];
}

export default function ClientPDP({ product, related }: ClientPDPProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImage, setActiveImage] = useState(0);
  const { addItem } = useCart();

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (selectedSize) {
      addItem(product, selectedSize);
    }
  };

  return (
    <main className={styles.page}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span>{product.title}</span>
      </nav>

      <div className={styles.productLayout}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <Image
              src={product.images[activeImage] || '/placeholder.png'}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              style={{ objectFit: 'cover' }}
            />
            {product.isNew && <span className={styles.badge}>New</span>}
          </div>
          <div className={styles.thumbs}>
            {product.images.map((img, i) => (
              <button
                key={i}
                className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  src={img}
                  alt={`${product.title} angle ${i + 1}`}
                  width={80}
                  height={80}
                  style={{ objectFit: 'cover' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className={styles.info}>
          <p className={styles.brand}>{product.brand}</p>
          <h1 className={styles.title}>{product.title}</h1>

          <div className={styles.priceBlock}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <>
                <span className={styles.comparePrice}>
                  {formatPrice(product.compareAtPrice)}
                </span>
                <span className={styles.discount}>−{discount}%</span>
              </>
            )}
          </div>

          {/* Size Selector */}
          <div className={styles.sizeSection}>
            <div className={styles.sizeHeader}>
              <h3>Select Size</h3>
              {selectedSize && <span className={styles.selectedSize}>{selectedSize}</span>}
            </div>
            <div className={styles.sizeGrid}>
              {product.sizes.map(({ size, available }) => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${
                    !available ? styles.sizeBtnOos : ''
                  } ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                  disabled={!available}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            className={styles.addToCart}
            disabled={!selectedSize}
            onClick={handleAddToCart}
          >
            {selectedSize ? 'Add to Bag' : 'Select a Size'}
          </button>

          {/* Trust Signals */}
          <div className={styles.trust}>
            <div className={styles.trustItem}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
              <span>Authenticity Guaranteed</span>
            </div>
            <div className={styles.trustItem}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="3" width="15" height="13" rx="2" ry="2"/>
                <path d="M16 8h4l3 5v5h-7"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              <span>2–5 day delivery across Kenya</span>
            </div>
            <div className={styles.trustItem}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
              </svg>
              <span>7-day hassle-free returns</span>
            </div>
          </div>

          {/* Description */}
          <div className={styles.descSection}>
            <h3>About This Sneaker</h3>
            <p>{product.description}</p>
          </div>

          {/* Care Guide */}
          <details className={styles.details}>
            <summary>Care Guide</summary>
            <ul>
              {product.careGuide.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedTitle}>You Might Also Like</h2>
          <div className={styles.relatedGrid}>
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
