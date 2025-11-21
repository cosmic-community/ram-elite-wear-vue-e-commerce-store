<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading category...</p>
    </div>
    
    <div v-else-if="!category" class="text-center py-12">
      <p class="text-gray-600">Category not found.</p>
      <RouterLink to="/categories" class="btn-primary inline-block mt-4">
        Back to Categories
      </RouterLink>
    </div>
    
    <div v-else>
      <!-- Category Header -->
      <div class="mb-12">
        <div v-if="category.metadata.category_image" class="aspect-[21/9] mb-6 rounded-lg overflow-hidden">
          <img
            :src="`${category.metadata.category_image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`"
            :alt="category.title"
            class="w-full h-full object-cover"
          />
        </div>
        
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ category.metadata.category_name }}
        </h1>
        <p v-if="category.metadata.description" class="text-xl text-gray-600">
          {{ category.metadata.description }}
        </p>
      </div>
      
      <!-- Products in Category -->
      <div v-if="categoryProducts.length === 0" class="text-center py-12">
        <p class="text-gray-600">No products in this category.</p>
      </div>
      
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in categoryProducts" 
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getCategory, getProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard.vue'
import type { Category, Product } from '@/types'

const route = useRoute()

const category = ref<Category | null>(null)
const allProducts = ref<Product[]>([])
const loading = ref(true)

const categoryProducts = computed(() => {
  if (!category.value) return []
  
  return allProducts.value.filter(product => {
    const productCategory = product.metadata.category
    if (typeof productCategory === 'object' && productCategory !== null && 'id' in productCategory) {
      return productCategory.id === category.value?.id
    }
    return productCategory === category.value?.id
  })
})

onMounted(async () => {
  const slug = route.params.slug as string
  
  try {
    const [categoryData, productsData] = await Promise.all([
      getCategory(slug),
      getProducts()
    ])
    
    category.value = categoryData
    allProducts.value = productsData
  } catch (error) {
    console.error('Error loading category:', error)
  } finally {
    loading.value = false
  }
})
</script>