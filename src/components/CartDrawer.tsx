'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/shopify';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const {
    cart,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    itemCount,
    isLoading,
  } = useCart();

  const handleCheckout = () => {
    if (!cart?.checkoutUrl) return;
    window.location.href = cart.checkoutUrl;
  };

  const lines = cart?.lines?.edges || [];
  const subtotal = cart?.cost?.subtotalAmount;

  return (
    <>
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal={isOpen}
      >
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Your Bag ({itemCount})</h2>
          <button className={styles.closeBtn} onClick={closeCart} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18"/>
              <path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>

        <div className={styles.drawerBody}>
          {lines.length === 0 ? (
            <div className={styles.emptyCart}>
              <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                <path d="M3 6h18"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p className={styles.emptyText}>Your bag is empty</p>
              <Link href="/shop" className={styles.emptyLink} onClick={closeCart}>
                Start shopping →
              </Link>
            </div>
          ) : (
            lines.map(({ node: line }) => (
              <div key={line.id} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <Image
                    src={line.merchandise.product.images.edges[0]?.node.url || '/placeholder.png'}
                    alt={line.merchandise.product.title}
                    width={80}
                    height={80}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{line.merchandise.product.title}</span>
                  <span className={styles.itemSize}>{line.merchandise.title}</span>
                  <span className={styles.itemPrice}>
                    {formatPrice(line.merchandise.price.amount, line.merchandise.price.currencyCode)}
                  </span>
                  <div className={styles.itemActions}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() =>
                        updateQuantity(line.id, line.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      disabled={isLoading}
                    >
                      −
                    </button>
                    <span className={styles.qtyDisplay}>{line.quantity}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() =>
                        updateQuantity(line.id, line.quantity + 1)
                      }
                      aria-label="Increase quantity"
                      disabled={isLoading}
                    >
                      +
                    </button>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeItem(line.id)}
                      disabled={isLoading}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {lines.length > 0 && (
          <div className={styles.drawerFooter}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>Subtotal</span>
              <span className={styles.subtotalValue}>
                {subtotal ? formatPrice(subtotal.amount, subtotal.currencyCode) : 'KES 0'}
              </span>
            </div>
            <button 
              className={styles.checkoutBtn} 
              onClick={handleCheckout}
              disabled={isLoading || !cart?.checkoutUrl}
            >
              {isLoading ? 'Updating...' : 'Checkout'}
            </button>
            <p className={styles.shippingNote}>
              Shipping calculated at checkout · Free delivery over KES 20,000
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
