import Link from 'next/link';
import Image from 'next/image';
import { fetchProducts } from '@/lib/shopify';
import ProductCard from '@/components/ProductCard';
import styles from './home.module.css';

export default async function HomePage() {
  const shopifyProductsRaw = await fetchProducts(8); // Fetch latest 8 products
  const products = shopifyProductsRaw.map(e => e.node);
  
  // Specifically filter for "New Drops" if tagged, or just use the first 4
  const newDrops = products.filter(p => p.tags.includes('new-drop') || p.tags.includes('new')).length > 0
    ? products.filter(p => p.tags.includes('new-drop') || p.tags.includes('new')).slice(0, 4)
    : products.slice(0, 4);

  return (
    <main>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1920&q=80"
            alt="Premium sneaker on dramatic background"
            fill
            priority
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>Kenya&apos;s #1 Sneaker Destination</span>
          <h1 className={styles.heroTitle}>
            Step Into
            <span className={styles.heroTitleAccent}>Authenticity</span>
          </h1>
          <p className={styles.heroSub}>
            Curated. Verified. Delivered. Every pair guaranteed authentic —
            from Westlands to Mombasa.
          </p>
          <Link href="/shop" className={styles.heroCta}>
            Shop the Collection
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className={styles.heroScroll}>
          <span>Scroll</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14"/>
            <path d="m19 12-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {/* ═══ NEW DROPS ═══ */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionLabel}>Just Landed</p>
            <h2 className={styles.sectionTitle}>New Drops</h2>
          </div>
          <Link href="/shop" className={styles.sectionLink}>
            View All
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className={styles.productGrid}>
          {newDrops.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section className={styles.whyUs}>
        <div className={styles.whyUsInner}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionLabel}>The Promise</p>
              <h2 className={styles.sectionTitle}>Why Nairobi Sole</h2>
            </div>
          </div>
          <div className={styles.whyUsGrid}>
            <div className={styles.whyUsCard}>
              <svg className={styles.whyUsIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
              <h3 className={styles.whyUsCardTitle}>100% Authentic</h3>
              <p className={styles.whyUsCardText}>
                Every pair is verified through our multi-step authentication process.
                No fakes. No compromises. We stake our reputation on it.
              </p>
            </div>
            <div className={styles.whyUsCard}>
              <svg className={styles.whyUsIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <h3 className={styles.whyUsCardTitle}>Nationwide Delivery</h3>
              <p className={styles.whyUsCardText}>
                Nairobi, Mombasa, Kisumu, Nakuru — wherever you are in Kenya,
                your sneakers arrive fast and secure. Free shipping over KES 20K.
              </p>
            </div>
            <div className={styles.whyUsCard}>
              <svg className={styles.whyUsIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
              <h3 className={styles.whyUsCardTitle}>Curated Selection</h3>
              <p className={styles.whyUsCardText}>
                We don&apos;t sell everything. We sell the right things.
                A hand-picked collection of the most iconic sneakers on the planet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDITORIAL MOOD ═══ */}
      <section className={styles.mood}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionLabel}>The Culture</p>
            <h2 className={styles.sectionTitle}>More Than Shoes</h2>
          </div>
        </div>
        <div className={styles.moodGrid}>
          <div className={styles.moodCard}>
            <Image
              src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80"
              alt="Sneaker culture editorial"
              fill
              className={styles.moodCardImage}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className={styles.moodOverlay}>
              <span className={styles.moodLabel}>Street Style</span>
            </div>
          </div>
          <div className={styles.moodCard}>
            <Image
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80"
              alt="Sneaker detail close-up"
              fill
              className={styles.moodCardImage}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className={styles.moodOverlay}>
              <span className={styles.moodLabel}>The Detail</span>
            </div>
          </div>
          <div className={styles.moodCard}>
            <Image
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80"
              alt="Sneaker collection flat lay"
              fill
              className={styles.moodCardImage}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className={styles.moodOverlay}>
              <span className={styles.moodLabel}>The Collection</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>Find Your Next Pair</h2>
        <p className={styles.ctaSub}>
          Browse the full collection — from everyday classics to limited heat.
        </p>
        <Link href="/shop" className={styles.ctaBtn}>
          Shop All Sneakers
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </Link>
      </section>
    </main>
  );
}
