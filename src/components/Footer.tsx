'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.brandCol}>
            <h3>NAIROBI<span>SOLE</span></h3>
            <p>
              Kenya&apos;s most trusted sneaker destination. Curated authenticity,
              delivered with confidence. Every pair verified. Every step intentional.
            </p>
          </div>

          <div className={styles.footerCol}>
            <h4>Shop</h4>
            <Link href="/shop">All Sneakers</Link>
            <Link href="/shop?category=lifestyle">Lifestyle</Link>
            <Link href="/shop?category=performance">Performance</Link>
            <Link href="/shop?category=limited">Limited Editions</Link>
          </div>

          <div className={styles.footerCol}>
            <h4>Company</h4>
            <Link href="/about">About Us</Link>
            <Link href="/authenticity">Authenticity</Link>
            <Link href="/delivery">Delivery &amp; Returns</Link>
          </div>

          <div className={styles.newsletterCol}>
            <h4>Stay in the Loop</h4>
            <p>Get early access to drops, restocks, and exclusive offers.</p>
            <form className={styles.newsletterForm} onSubmit={e => e.preventDefault()}>
              <input
                className={styles.newsletterInput}
                type="email"
                placeholder="your@email.com"
                aria-label="Email for newsletter"
              />
              <button className={styles.newsletterBtn} type="submit">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Nairobi Sole. All rights reserved.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialLink} aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a href="#" className={styles.socialLink} aria-label="Twitter / X">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
            <a href="#" className={styles.socialLink} aria-label="TikTok">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.88A2.89 2.89 0 0 1 9.49 12.4v-3.5a6.37 6.37 0 0 0-1-.08A6.27 6.27 0 0 0 2.22 15.1a6.27 6.27 0 0 0 6.27 6.27 6.27 6.27 0 0 0 6.27-6.27V9.14a8.16 8.16 0 0 0 4.83 1.57v-3.45a4.81 4.81 0 0 1-.5-.07z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
