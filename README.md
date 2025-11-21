# RAM Elite Wear - Vue E-Commerce Store

![App Preview](https://imgix.cosmicjs.com/c3c7e000-c707-11f0-b6f4-2df7895eea6d-photo-1490114538077-0a7f8cb49891-1763749651919.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A premium men's fashion e-commerce storefront built with Vue.js 3 and powered by Cosmic CMS. Features dynamic product catalogs, category filtering, collection showcases, and a complete shopping experience.

## ✨ Features

- 🛍️ **Dynamic Product Catalog** - Browse all products with real-time data from Cosmic CMS
- 🏷️ **Category Filtering** - Filter products by category (T-Shirts, Jewelry, Sneakers, Trousers, Outerwear)
- 📦 **Featured Collections** - Showcase curated collections like "Urban Street Style" and "Summer Essentials"
- 🔍 **Product Details** - Detailed product pages with image galleries, descriptions, pricing, and size availability
- 🛒 **Shopping Cart** - Add products to cart with quantity management
- 📱 **Fully Responsive** - Mobile-first design that works perfectly on all devices
- 🎨 **Modern UI** - Clean, contemporary design with smooth animations
- ⚡ **Fast Performance** - Optimized with Vue 3 Composition API and efficient data fetching
- 🖼️ **Image Optimization** - All product images optimized via imgix for fast loading

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6920adb4b183692bb397da27&clone_repository=6920b150b183692bb397da7a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "create a e-commerce website selling male jewerly, t.shirts, sneakers, trousers and more men collections"

### Code Generation Prompt

> "Develop a Vue.js application that uses my existing object types and objects"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Vue.js 3** - Progressive JavaScript framework with Composition API
- **Vue Router** - Official routing library for Vue.js
- **Vite** - Next-generation frontend build tool
- **Cosmic CMS** - Headless CMS for content management
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript development
- **Imgix** - Image optimization and CDN

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with your content bucket set up
- Basic knowledge of Vue.js and TypeScript

### Installation

1. **Clone this repository**

```bash
git clone <repository-url>
cd ram-elite-wear-vue
```

2. **Install dependencies**

```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
VITE_COSMIC_BUCKET_SLUG=your-bucket-slug
VITE_COSMIC_READ_KEY=your-read-key
```

4. **Run the development server**

```bash
bun run dev
```

5. **Open your browser**

Navigate to `http://localhost:5173`

## 📚 Cosmic SDK Examples

### Fetching Products

```typescript
// lib/cosmic.ts
import { createBucketClient } from '@cosmicjs/sdk'

const cosmic = createBucketClient({
  bucketSlug: import.meta.env.VITE_COSMIC_BUCKET_SLUG,
  readKey: import.meta.env.VITE_COSMIC_READ_KEY,
})

// Fetch all products with category relationships
export async function getProducts() {
  try {
    const response = await cosmic.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Product[]
  } catch (error) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}
```

### Fetching Single Product

```typescript
// Fetch product by slug with full details
export async function getProduct(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'products', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.object as Product
  } catch (error) {
    if (error.status === 404) {
      return null
    }
    throw error
  }
}
```

### Fetching Categories

```typescript
// Fetch all categories with images
export async function getCategories() {
  try {
    const response = await cosmic.objects
      .find({ type: 'categories' })
      .props(['id', 'title', 'slug', 'metadata'])
    
    return response.objects as Category[]
  } catch (error) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}
```

### Fetching Collections

```typescript
// Fetch collections with featured products
export async function getCollections() {
  try {
    const response = await cosmic.objects
      .find({ type: 'collections' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Collection[]
  } catch (error) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}
```

## 🎨 Cosmic CMS Integration

This application uses the following Cosmic object types:

### Products Object Type
- **Product Name** (text) - Name of the product
- **Description** (textarea) - Detailed product description
- **Price** (number) - Product price
- **Product Images** (files) - Multiple product images
- **Category** (object) - Related category object
- **Available Sizes** (checkboxes) - Available sizes (XS, S, M, L, XL, XXL)
- **In Stock** (switch) - Stock availability status

### Categories Object Type
- **Category Name** (text) - Name of the category
- **Description** (textarea) - Category description
- **Category Image** (file) - Category hero image

### Collections Object Type
- **Collection Name** (text) - Name of the collection
- **Description** (textarea) - Collection description
- **Featured Products** (objects) - Array of featured products
- **Collection Image** (file) - Collection hero image

All content is fetched dynamically from Cosmic CMS with proper TypeScript typing and error handling.

## 🚀 Deployment Options

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_COSMIC_BUCKET_SLUG`
   - `VITE_COSMIC_READ_KEY`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in Netlify
3. Add environment variables in Netlify dashboard:
   - `VITE_COSMIC_BUCKET_SLUG`
   - `VITE_COSMIC_READ_KEY`
4. Build command: `bun run build`
5. Publish directory: `dist`
6. Deploy!

### Build for Production

```bash
bun run build
```

The production-ready files will be in the `dist` directory.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For questions about Cosmic CMS, visit the [Cosmic documentation](https://www.cosmicjs.com/docs).

---

Built with ❤️ using Vue.js and Cosmic CMS
<!-- README_END -->