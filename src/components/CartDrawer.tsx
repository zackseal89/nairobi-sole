'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/mock-data';
import { createCheckout } from '@/lib/shopify';
import styles from './CartDrawer.module.css';
import { useState } from 'react';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    itemCount,
    formattedSubtotal,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    try {
      // Map cart items to Shopify variant IDs
      const checkoutItems = items.map(item => {
        const variant = item.product.sizes.find(s => s.size === item.size);
        if (!variant?.variantId) {
          throw new Error(`Variant not found for size ${item.size} of ${item.product.title}`);
        }
        return {
          variantId: variant.variantId,
          quantity: item.quantity,
        };
      });

      const checkoutUrl = await createCheckout(checkoutItems);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Checkout failed. Please try again or contact support.');
    } finally {
      setIsCheckingOut(false);
    }
  };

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
          {items.length === 0 ? (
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
            items.map(item => (
              <div key={`${item.product.id}-${item.size}`} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.title}
                    width={80}
                    height={80}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.product.title}</span>
                  <span className={styles.itemSize}>{item.size}</span>
                  <span className={styles.itemPrice}>
                    {formatPrice(item.product.price)}
                  </span>
                  <div className={styles.itemActions}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() =>
                        updateQuantity(item.product.id, item.size, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className={styles.qtyDisplay}>{item.quantity}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() =>
                        updateQuantity(item.product.id, item.size, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.product.id, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.drawerFooter}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>Subtotal</span>
              <span className={styles.subtotalValue}>{formattedSubtotal}</span>
            </div>
            <button 
              className={styles.checkoutBtn} 
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Processing...' : 'Checkout'}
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
