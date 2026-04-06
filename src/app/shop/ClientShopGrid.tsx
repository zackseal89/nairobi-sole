'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import styles from './shop.module.css';
import { ShopifyProduct } from '@/lib/shopify';

interface ClientShopGridProps {
  products: ShopifyProduct[];
  vendors: string[];
  collections: Array<{ id: string; title: string; handle: string }>;
}

const priceRanges = [
  { label: 'Under KES 15,000', min: 0, max: 15000 },
  { label: 'KES 15,000 — 25,000', min: 15000, max: 25000 },
  { label: 'Over KES 25,000', min: 25000, max: Infinity },
];

export default function ClientShopGrid({ products: initialProducts, vendors, collections }: ClientShopGridProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedCollection, setSelectedCollection] = useState<string>('');
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(-1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...initialProducts];
    if (selectedBrand) {
      result = result.filter(p => p.vendor.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (selectedCollection) {
      // Since we don't have a direct map of product -> collection in this fetch,
      // we'll check if the collection title/handle appears in product tags or productType.
      // In a real production app, you might fetch products by collection.
      const coll = selectedCollection.toLowerCase();
      result = result.filter(p =>
        p.tags.some(t => t.toLowerCase() === coll) ||
        p.productType.toLowerCase() === coll
      );
    }
    if (selectedPriceRange >= 0) {
      const range = priceRanges[selectedPriceRange];
      result = result.filter(p => {
        const price = parseFloat(p.priceRange.minVariantPrice.amount);
        return price >= range.min && price < range.max;
      });
    }
    return result;
  }, [initialProducts, selectedBrand, selectedCollection, selectedPriceRange]);

  const clearFilters = () => {
    setSelectedBrand('');
    setSelectedCollection('');
    setSelectedPriceRange(-1);
  };

  const hasFilters = selectedBrand || selectedCollection || selectedPriceRange >= 0;

  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <div>
          <p className={styles.label}>Collection</p>
          <h1 className={styles.title}>All Sneakers</h1>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.count}>{filtered.length} products</span>
          <button
            className={styles.filterToggle}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" x2="4" y1="21" y2="14"/>
              <line x1="4" x2="4" y1="10" y2="3"/>
              <line x1="12" x2="12" y1="21" y2="12"/>
              <line x1="12" x2="12" y1="8" y2="3"/>
              <line x1="20" x2="20" y1="21" y2="16"/>
              <line x1="20" x2="20" y1="12" y2="3"/>
              <line x1="1" x2="7" y1="14" y2="14"/>
              <line x1="9" x2="15" y1="8" y2="8"/>
              <line x1="17" x2="23" y1="16" y2="16"/>
            </svg>
            Filters
          </button>
        </div>
      </div>

      <div className={`${styles.filters} ${filtersOpen ? styles.filtersOpen : ''}`}>
        <div className={styles.filterGroup}>
          <h3 className={styles.filterLabel}>Brand</h3>
          <div className={styles.filterOptions}>
            {vendors.map(brand => (
              <button
                key={brand}
                className={`${styles.filterChip} ${selectedBrand === brand ? styles.filterChipActive : ''}`}
                onClick={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3 className={styles.filterLabel}>Collection</h3>
          <div className={styles.filterOptions}>
            {collections.map(coll => (
              <button
                key={coll.id}
                className={`${styles.filterChip} ${selectedCollection === coll.handle ? styles.filterChipActive : ''}`}
                onClick={() => setSelectedCollection(selectedCollection === coll.handle ? '' : coll.handle)}
              >
                {coll.title}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3 className={styles.filterLabel}>Price</h3>
          <div className={styles.filterOptions}>
            {priceRanges.map((range, i) => (
              <button
                key={i}
                className={`${styles.filterChip} ${selectedPriceRange === i ? styles.filterChipActive : ''}`}
                onClick={() => setSelectedPriceRange(selectedPriceRange === i ? -1 : i)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {hasFilters && (
          <button className={styles.clearBtn} onClick={clearFilters}>
            Clear all filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <p>No sneakers match your filters.</p>
          <button className={styles.clearBtn} onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
