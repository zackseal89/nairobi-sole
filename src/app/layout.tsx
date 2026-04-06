import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export const metadata: Metadata = {
  title: 'Nairobi Sole — Kenya\'s Premium Sneaker Destination',
  description: 'Kenya\'s most trusted sneaker retailer. 100% authentic, curated sneakers delivered across Kenya. Shop Nike, Jordan, Adidas, Yeezy, and more.',
  keywords: ['sneakers', 'Kenya', 'authentic', 'Nike', 'Jordan', 'Adidas', 'Nairobi', 'shoes'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
