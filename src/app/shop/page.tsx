import { fetchProducts, adaptShopifyToMock } from '@/lib/shopify';
import ClientShopGrid from './ClientShopGrid';
import { type Product } from '@/lib/mock-data';

export const revalidate = 60; // Revalidate every minute

export default async function ShopPage() {
  const shopifyProductsRaw = await fetchProducts(50);
  const products: Product[] = shopifyProductsRaw.map(adaptShopifyToMock);

  return <ClientShopGrid products={products} />;
}
