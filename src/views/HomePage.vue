<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[600px] bg-gray-900">
      <div 
        v-if="featuredCollection"
        class="absolute inset-0"
      >
        <img
          v-if="featuredCollection.metadata.collection_image"
          :src="`${featuredCollection.metadata.collection_image.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`"
          :alt="featuredCollection.title"
          class="w-full h-full object-cover opacity-60"
        />
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div class="text-white max-w-2xl">
          <h1 class="text-5xl font-bold mb-4">
            {{ featuredCollection?.metadata.collection_name || 'Premium Men\'s Fashion' }}
          </h1>
          <p class="text-xl mb-8">
            {{ featuredCollection?.metadata.description || 'Discover our exclusive collection of premium menswear' }}
          </p>
          <RouterLink to="/products" class="btn-primary inline-block">
            Shop Now
          </RouterLink>
        </div>
      </div>
    </section>
    
    <!-- Featured Products -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 class="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>
      
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-600">Loading products...</p>
      </div>
      
      <div v-else-if="products.length === 0" class="text-center py-12">
        <p class="text-gray-600">No products available.</p>
      </div>
      
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in products.slice(0, 8)" 
          :key="product.id"
          :product="product"
        />
      </div>
      
      <div class="text-center mt-12">
        <RouterLink to="/products" class="btn-secondary">
          View All Products
        </RouterLink>
      </div>
    </section>
    
    <!-- Categories -->
    <section class="bg-gray-50 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        
        <div v-if="categories.length === 0" class="text-center py-12">
          <p class="text-gray-600">No categories available.</p>
        </div>
        
        <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <RouterLink
            v-for="category in categories"
            :key="category.id"
            :to="`/categories/${category.slug}`"
            class="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div class="aspect-square overflow-hidden bg-gray-100">
              <img
                v-if="category.metadata.category_image"
                :src="`${category.metadata.category_image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`"
                :alt="category.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                width="200"
                height="200"
              />
            </div>
            <div class="p-3 text-center">
              <h3 class="font-semibold text-gray-900">{{ category.metadata.category_name }}</h3>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>
    
    <!-- Collections -->
    <section v-if="collections.length > 0" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 class="text-3xl font-bold text-gray-900 mb-8">Featured Collections</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <RouterLink
          v-for="collection in collections"
          :key="collection.id"
          :to="`/collections/${collection.slug}`"
          class="group block relative h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200"
        >
          <img
            v-if="collection.metadata.collection_image"
            :src="`${collection.metadata.collection_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`"
            :alt="collection.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div class="p-6 text-white">
              <h3 class="text-2xl font-bold mb-2">{{ collection.metadata.collection_name }}</h3>
              <p class="text-gray-200">{{ collection.metadata.description }}</p>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProducts, getCategories, getCollections } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard.vue'
import type { Product, Category, Collection } from '@/types'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const collections = ref<Collection[]>([])
const featuredCollection = ref<Collection | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const [productsData, categoriesData, collectionsData] = await Promise.all([
      getProducts(),
      getCategories(),
      getCollections()
    ])
    
    products.value = productsData
    categories.value = categoriesData
    collections.value = collectionsData
    featuredCollection.value = collectionsData[0] || null
  } catch (error) {
    console.error('Error loading home page data:', error)
  } finally {
    loading.value = false
  }
})
</script>