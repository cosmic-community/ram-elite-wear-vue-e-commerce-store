<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <h1 class="text-4xl font-bold text-gray-900">All Products</h1>
      
      <select
        v-model="selectedCategory"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
      >
        <option value="">All Categories</option>
        <option 
          v-for="category in categories" 
          :key="category.id"
          :value="category.id"
        >
          {{ category.metadata.category_name }}
        </option>
      </select>
    </div>
    
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading products...</p>
    </div>
    
    <div v-else-if="filteredProducts.length === 0" class="text-center py-12">
      <p class="text-gray-600">No products found.</p>
    </div>
    
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getProducts, getCategories } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard.vue'
import type { Product, Category } from '@/types'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const selectedCategory = ref('')
const loading = ref(true)

const filteredProducts = computed(() => {
  if (!selectedCategory.value) {
    return products.value
  }
  
  return products.value.filter(product => {
    const category = product.metadata.category
    if (typeof category === 'object' && category !== null && 'id' in category) {
      return category.id === selectedCategory.value
    }
    return category === selectedCategory.value
  })
})

onMounted(async () => {
  try {
    const [productsData, categoriesData] = await Promise.all([
      getProducts(),
      getCategories()
    ])
    
    products.value = productsData
    categories.value = categoriesData
  } catch (error) {
    console.error('Error loading products:', error)
  } finally {
    loading.value = false
  }
})
</script>