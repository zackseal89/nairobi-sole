import type { Metadata } from 'next';
import styles from '../brand.module.css';

export const metadata: Metadata = {
  title: 'Delivery & Returns — Nairobi Sole',
  description: 'Nairobi Sole shipping and returns policy. Fast nationwide delivery across Kenya with hassle-free returns.',
};

export default function DeliveryPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <p className={styles.label}>Shipping</p>
        <h1 className={styles.title}>Delivery &amp; Returns</h1>
        <p className={styles.subtitle}>
          We deliver across Kenya with speed and care. Not happy? Return it hassle-free.
        </p>
      </div>

      <div className={styles.content}>
        <h2>Delivery</h2>
        <p>
          We ship to all major cities and towns across Kenya. Orders placed before 2 PM EAT
          on business days are processed the same day.
        </p>

        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <span className={styles.stepNum}>📦</span>
            <h3>Nairobi</h3>
            <p>1–2 business days. Free delivery on orders over KES 20,000.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>🚛</span>
            <h3>Major Cities</h3>
            <p>2–4 business days. Mombasa, Kisumu, Nakuru, Eldoret, and more.</p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>🌍</span>
            <h3>Rest of Kenya</h3>
            <p>3–5 business days. We reach everywhere with reliable courier partners.</p>
          </div>
        </div>

        <h2>Returns</h2>
        <p>
          Changed your mind? No problem. We accept returns within <strong>7 days</strong> of
          delivery, provided the sneakers are unworn, in their original box, and with all
          tags attached.
        </p>
        <p>
          To initiate a return, reach out to us on WhatsApp or email with your order number.
          We&apos;ll arrange pickup in Nairobi or provide a drop-off location for upcountry returns.
        </p>

        <div className={styles.faqList}>
          <details className={styles.faqItem}>
            <summary>How much is shipping?</summary>
            <p>
              Free shipping on all orders over KES 20,000. For orders under that, a flat
              rate of KES 500 applies for Nairobi and KES 800 for other locations.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Can I track my order?</summary>
            <p>
              Yes. Once your order ships, we&apos;ll send a tracking link via SMS and email
              so you can follow your package every step of the way.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>What if my order arrives damaged?</summary>
            <p>
              Contact us within 24 hours of delivery with photos. We&apos;ll send a
              replacement or issue a full refund — your choice.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Do you ship internationally?</summary>
            <p>
              Not yet. We&apos;re focused on perfecting the Kenyan experience first.
              East Africa expansion is on our roadmap.
            </p>
          </details>
        </div>
      </div>
    </main>
  );
}
