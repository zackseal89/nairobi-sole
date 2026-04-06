'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import styles from './shop.module.css';
import { type Product, brands, categories, priceRanges } from '@/lib/mock-data';

interface ClientShopGridProps {
  products: Product[];
}

export default function ClientShopGrid({ products: initialProducts }: ClientShopGridProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedPriceRange, setSelectedPriceRange] = useState<number>(-1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // We map the incoming Shopify tag "isNew" dynamically below, but the filtering is based on the Product interface.
  const filtered = useMemo(() => {
    let result: Product[] = [...initialProducts];
    if (selectedBrand) {
      // Allow case-insensitive or close matches since Shopify vendor might vary
      result = result.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (selectedPriceRange >= 0) {
      const range = priceRanges[selectedPriceRange];
      result = result.filter(p => p.price >= range.min && p.price < range.max);
    }
    return result;
  }, [initialProducts, selectedBrand, selectedCategory, selectedPriceRange]);

  const clearFilters = () => {
    setSelectedBrand('');
    setSelectedCategory('');
    setSelectedPriceRange(-1);
  };

  const hasFilters = selectedBrand || selectedCategory || selectedPriceRange >= 0;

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
            {brands.map(brand => (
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
          <h3 className={styles.filterLabel}>Category</h3>
          <div className={styles.filterOptions}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`${styles.filterChip} ${selectedCategory === cat ? styles.filterChipActive : ''}`}
                onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
              >
                {cat}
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
