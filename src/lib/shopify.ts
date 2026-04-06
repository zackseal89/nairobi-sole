import { type Product, products as mockProducts } from './mock-data';

const SHOPIFY_API_VERSION = '2025-01';

// Standard care guide from mock-data
const standardCare = [
  'Remove laces and insoles before cleaning',
  'Use a soft brush with mild soap and warm water',
  'Air dry at room temperature — never use direct heat',
  'Store in a cool, dry place away from direct sunlight',
  'Use shoe trees to maintain shape',
];

export function adaptShopifyToMock(shopifyProduct: any): Product {
  const node = shopifyProduct.node || shopifyProduct;
  
  // If it's already an adapted Product, return it
  if (node.price !== undefined && node.handle !== undefined && !node.priceRange) {
    return node as Product;
  }

  // Try to determine category from tags or productType
  let category: 'lifestyle' | 'performance' | 'limited' = 'lifestyle';
  const lowercaseTags = node.tags?.map((t: string) => t.toLowerCase()) || [];
  if (lowercaseTags.includes('performance') || lowercaseTags.includes('running')) {
    category = 'performance';
  } else if (lowercaseTags.includes('limited') || lowercaseTags.includes('limited-edition')) {
    category = 'limited';
  }

  const isNew = lowercaseTags.includes('new-drop') || lowercaseTags.includes('new');

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    brand: node.vendor || 'Nairobi Sole',
    price: parseFloat(node.priceRange?.minVariantPrice?.amount || '0'),
    compareAtPrice: node.compareAtPriceRange?.minVariantPrice?.amount
      ? parseFloat(node.compareAtPriceRange.minVariantPrice.amount)
      : undefined,
    currency: node.priceRange?.minVariantPrice?.currencyCode || 'KES',
    category,
    sizes: node.variants?.edges?.map((v: any) => ({
      size: v.node.title !== 'Default Title' ? v.node.title : 'One Size',
      available: v.node.availableForSale,
      variantId: v.node.id,
    })) || node.sizes || [],
    images: node.images?.edges?.map((img: any) => img.node.url) || node.images || [],
    description: node.description,
    careGuide: node.careGuide || standardCare,
    tags: node.tags || [],
    isNew,
  };
}

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    vendor: string;
    tags: string[];
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    compareAtPriceRange?: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          availableForSale: boolean;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
        };
      }>;
    };
    options: Array<{
      name: string;
      values: string[];
    }>;
  };
}

export async function storefrontApiRequest(
  query: string,
  variables: Record<string, unknown> = {},
) {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || 'qre0am-24.myshopify.com';
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  
  if (!token) {
    console.warn("⚠️ [Shopify API] Missing Storefront Access Token. Falling back to mock data.");
    return null;
  }

  const endpoint = `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`;
  
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token || '',
      },
      body: JSON.stringify({ query, variables }),
      // Next.js specific caching configuration for App Router
      next: { revalidate: 60 } // Revalidate every minute
    });

    if (!response.ok) {
      console.warn(`⚠️ [Shopify API] HTTP error! status: ${response.status}. Falling back to mock data.`);
      return null;
    }

    const data = await response.json();
    if (data.errors) {
      console.warn(`⚠️ [Shopify API] GraphQL error. Falling back to mock data.`);
      return null;
    }
    return data;
  } catch (error) {
    console.error("❌ [Shopify API] Network or Fetch Error:", error);
    return null;
  }
}

// ── Product queries ──

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          description
          handle
          vendor
          tags
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          compareAtPriceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                availableForSale
                selectedOptions {
                  name
                  value
                }
              }
            }
          }
          options {
            name
            values
          }
        }
      }
    }
  }
`;

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      description
      handle
      vendor
      tags
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        name
        values
      }
    }
  }
`;

export async function fetchProducts(
  first = 50,
  query?: string,
): Promise<ShopifyProduct[]> {
  const data = await storefrontApiRequest(PRODUCTS_QUERY, { first, query });
  if (!data?.data?.products?.edges) {
    return mockProducts.map(p => ({ node: p as any }));
  }
  return data.data.products.edges;
}

export async function fetchProductByHandle(handle: string) {
  const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
  if (!data?.data?.productByHandle) {
    return mockProducts.find(p => p.handle === handle) || null;
  }
  return data.data.productByHandle;
}

// ── Checkout mutations ──

const CHECKOUT_CREATE_MUTATION = `
  mutation checkoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout {
        id
        webUrl
      }
      checkoutUserErrors {
        code
        field
        message
      }
    }
  }
`;

export async function createCheckout(items: Array<{ variantId: string; quantity: number }>) {
  const lineItems = items.map(item => ({
    variantId: item.variantId,
    quantity: item.quantity,
  }));

  const data = await storefrontApiRequest(CHECKOUT_CREATE_MUTATION, {
    input: { lineItems },
  });

  if (data.data?.checkoutCreate?.checkoutUserErrors?.length > 0) {
    const error = data.data.checkoutCreate.checkoutUserErrors[0].message;
    throw new Error(`Checkout Error: ${error}`);
  }

  return data?.data?.checkoutCreate?.checkout?.webUrl;
}
