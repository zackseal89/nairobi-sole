import { notFound } from 'next/navigation';
import { fetchProductByHandle, fetchProducts, adaptShopifyToMock } from '@/lib/shopify';
import ClientPDP from './ClientPDP';

export const revalidate = 60; // Revalidate every minute

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const shopifyProduct = await fetchProductByHandle(handle);

  if (!shopifyProduct) {
    notFound();
  }

  const product = adaptShopifyToMock(shopifyProduct);

  // Fetch a basic list of products to simulate "Related Products"
  const shopifyProductsRaw = await fetchProducts(10);
  const related = shopifyProductsRaw
    .map(adaptShopifyToMock)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return <ClientPDP product={product} related={related} />;
}
