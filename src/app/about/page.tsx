import type { Metadata } from 'next';
import styles from '../brand.module.css';

export const metadata: Metadata = {
  title: 'About — Nairobi Sole',
  description: 'The story behind Kenya\'s most trusted sneaker retailer. Born from a gap in the market and an obsession with authenticity.',
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <p className={styles.label}>Our Story</p>
        <h1 className={styles.title}>About Nairobi Sole</h1>
        <p className={styles.subtitle}>
          Born from a simple frustration: finding authentic sneakers in Kenya shouldn&apos;t be a gamble.
        </p>
      </div>

      <div className={styles.content}>
        <h2>The Gap</h2>
        <p>
          Kenya has one of the most vibrant sneaker cultures in East Africa. Walk through
          Westlands on a Saturday. Watch the crowds in CBD. Scroll through Nairobi Twitter.
          Sneakers aren&apos;t just footwear here — they&apos;re identity.
        </p>
        <p>
          But for too long, getting your hands on authentic, premium sneakers meant either
          paying absurd markups, trusting random resellers, or hoping your overseas package
          doesn&apos;t get lost. <strong>That&apos;s the gap Nairobi Sole was built to fill.</strong>
        </p>

        <div className={styles.highlight}>
          <p>
            &ldquo;We don&apos;t just sell sneakers. We curate trust. Every pair that carries
            our name has been verified, photographed, and prepared like it&apos;s going to
            someone we know — because in a city this connected, it probably is.&rdquo;
          </p>
        </div>

        <h2>The Promise</h2>
        <p>
          We source directly from authorized distributors and verified suppliers, never
          from grey markets. Every sneaker passes our authentication process before it
          reaches your door. We chose to carry fewer pairs, but to guarantee every single one.
        </p>
        <p>
          Our delivery network covers every major city in Kenya with a level of reliability
          and care that matches the product inside the box. Because the experience doesn&apos;t
          end at checkout — it ends when you lace up and walk out with confidence.
        </p>

        <h2>The Vision</h2>
        <p>
          Nairobi Sole isn&apos;t trying to be another marketplace. We&apos;re building the
          sneaker destination Kenya deserves: a place where taste meets trust, where the
          selection is sharp, and where the experience — from the first scroll to the
          first wear — feels like it was made for this city.
        </p>
      </div>
    </main>
  );
}
