'use client';

import ProductCard from '@/components/ProductCard';
import styles from '../shop/shop.module.css';
import { ShopifyProduct } from '@/lib/shopify';

interface ClientSearchGridProps {
  products: ShopifyProduct[];
  query: string;
}

export default function ClientSearchGrid({ products, query }: ClientSearchGridProps) {
  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <div>
          <p className={styles.label}>Search Results</p>
          <h1 className={styles.title}>
            {query ? `Showing results for "${query}"` : 'Search our collection'}
          </h1>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.count}>{products.length} products</span>
        </div>
      </div>

      {products.length === 0 ? (
        <div className={styles.empty}>
          <p>
            {query
              ? `No sneakers found for "${query}". Try a different term or browse all shoes.`
              : 'Enter a search term above to find your next pair.'}
          </p>
          <a href="/shop" className={styles.clearBtn}>
            Browse all sneakers
          </a>
        </div>
      ) : (
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
