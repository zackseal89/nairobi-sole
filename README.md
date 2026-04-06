# Nairobi Sole — Premium Kenyan Sneaker Storefront

Nairobi Sole is a high-performance, aesthetically premium sneaker storefront designed for the Kenyan market. It combines the speed of **Next.js 16** with the robust commerce engine of the **Shopify Storefront API**.

## 🚀 Status: Live-Ready

The project has successfully transitioned from a mock-data prototype to a live Shopify integration. It is now ready for deployment to Vercel and production use.

### ✅ Completed Milestones
- [x] **Live Data Migration**: Replaced mock data with dynamic fetching from Shopify Storefront API.
- [x] **Robust Adapters**: Centralized logic for mapping Shopify GraphQL nodes to the internal UI models.
- [x] **Resilient Builds**: Implemented fallback to mock data if API tokens are missing during build-time, ensuring successful initial deployment.
- [x] **Seamless Checkout**: Integrated Shopify checkout creation with automatic cart-to-checkout redirect.
- [x] **Premium UI**: Polished modern design with glassmorphism, smooth animations, and mobile-first responsiveness.

### 🛠️ Next Steps (Finalizing for Launch)
- [ ] **Vercel Deployment**: Push to GitHub and connect to Vercel.
- [ ] **Domain Connection**: Secure the `nairobi-sole` domain and link to Vercel.
- [ ] **Live Inventory**: Add real stock in Shopify Admin to see it reflected instantly on the site.
- [ ] **Content Engine**: Start posting lifestyle content and product drops.

---

## 🛠️ Tech Stack
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Commerce**: [Shopify Storefront API](https://shopify.dev/docs/api/storefront) (2025-01)
- **Styling**: Vanilla CSS (Global Design System)
- **State Management**: React Context API (Cart & UI states)

---

## ⚙️ Setup & Configuration

To enable live data, you must add the following environment variables to your Vercel project settings:

```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=nairobi-sole.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_access_token_here
```

### Local Development
1. Clone the repository.
2. Run `npm install`.
3. Start the dev server: `npm run dev`.

---

## 📂 Project Structure
- `src/app`: Next.js App Router (Pages & Layouts)
- `src/components`: Reusable UI components (Cart, Navigation, Product Cards)
- `src/lib`: Core logic including Shopify integration, Cart context, and Mock data fallback.
- `src/styles`: Global CSS design tokens and component styles.

---

Built with pride for Nairobi. 🇰🇪
