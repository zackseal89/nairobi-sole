import type { Metadata } from 'next';
import styles from '../brand.module.css';

export const metadata: Metadata = {
  title: 'Authenticity — Nairobi Sole',
  description: 'How Nairobi Sole verifies every pair. Our multi-step authentication process guarantees 100% authentic sneakers.',
};

export default function AuthenticityPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <p className={styles.label}>Verified</p>
        <h1 className={styles.title}>Authenticity Guarantee</h1>
        <p className={styles.subtitle}>
          Every pair sold by Nairobi Sole is 100% authentic. Here&apos;s how we make sure.
        </p>
      </div>

      <div className={styles.content}>
        <h2>Our Process</h2>
        <p>
          Trust isn&apos;t a marketing line for us — it&apos;s our entire business model.
          We&apos;ve built a multi-step verification process that ensures every sneaker
          is genuine before it ever reaches our shelves or your doorstep.
        </p>

        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <span className={styles.stepNum}>1</span>
            <h3>Source Verification</h3>
            <p>We only work with authorized distributors, verified retailers, and trusted supply partners.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>2</span>
            <h3>Physical Inspection</h3>
            <p>Every pair is examined for materials quality, stitching, labeling accuracy, and box condition.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>3</span>
            <h3>Certification</h3>
            <p>Verified pairs receive our authenticity seal. Each order includes a verification card with a unique code.</p>
          </div>
        </div>

        <h2>What If Something&apos;s Wrong?</h2>
        <p>
          In the unlikely event that you have concerns about the authenticity of a pair
          purchased from Nairobi Sole, contact us immediately. We&apos;ll investigate
          and either verify the product or issue a full refund. <strong>No questions, no hassle.</strong>
        </p>

        <div className={styles.highlight}>
          <p>
            &ldquo;If it&apos;s not authentic, it&apos;s not Nairobi Sole. Period.&rdquo;
          </p>
        </div>
      </div>
    </main>
  );
}
