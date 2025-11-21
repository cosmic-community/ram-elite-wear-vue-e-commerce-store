<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading collection...</p>
    </div>
    
    <div v-else-if="!collection" class="text-center py-12">
      <p class="text-gray-600">Collection not found.</p>
      <RouterLink to="/collections" class="btn-primary inline-block mt-4">
        Back to Collections
      </RouterLink>
    </div>
    
    <div v-else>
      <!-- Collection Header -->
      <div class="mb-12">
        <div v-if="collection.metadata.collection_image" class="aspect-[21/9] mb-6 rounded-lg overflow-hidden">
          <img
            :src="`${collection.metadata.collection_image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`"
            :alt="collection.title"
            class="w-full h-full object-cover"
          />
        </div>
        
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ collection.metadata.collection_name }}
        </h1>
        <p v-if="collection.metadata.description" class="text-xl text-gray-600">
          {{ collection.metadata.description }}
        </p>
      </div>
      
      <!-- Featured Products -->
      <div v-if="!collection.metadata.featured_products || collection.metadata.featured_products.length === 0" class="text-center py-12">
        <p class="text-gray-600">No featured products in this collection.</p>
      </div>
      
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard 
          v-for="product in collection.metadata.featured_products" 
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getCollection } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard.vue'
import type { Collection } from '@/types'

const route = useRoute()

const collection = ref<Collection | null>(null)
const loading = ref(true)

onMounted(async () => {
  const slug = route.params.slug as string
  
  try {
    collection.value = await getCollection(slug)
  } catch (error) {
    console.error('Error loading collection:', error)
  } finally {
    loading.value = false
  }
})
</script>