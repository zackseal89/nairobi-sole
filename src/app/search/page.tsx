import { searchProducts } from '@/lib/shopify';
import ClientSearchGrid from './ClientSearchGrid';

export const revalidate = 60; // Revalidate every minute

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q || '';

  let products: any[] = [];
  if (query) {
    const results = await searchProducts(query);
    products = results.map(e => e.node);
  }

  return <ClientSearchGrid products={products} query={query} />;
}
