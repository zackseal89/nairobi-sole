import { fetchProducts, fetchVendors, fetchCollections } from '@/lib/shopify';
import ClientShopGrid from './ClientShopGrid';

export const revalidate = 60; // Revalidate every minute

export default async function ShopPage() {
  const [shopifyProductsRaw, vendors, collections] = await Promise.all([
    fetchProducts(250),
    fetchVendors(),
    fetchCollections()
  ]);

  return (
    <ClientShopGrid
      products={shopifyProductsRaw.map(e => e.node)}
      vendors={vendors}
      collections={collections}
    />
  );
}
