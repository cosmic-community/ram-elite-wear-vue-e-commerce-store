<template>
  <RouterLink 
    :to="`/products/${product.slug}`"
    class="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
  >
    <div class="aspect-square overflow-hidden bg-gray-100">
      <img
        v-if="product.metadata.product_images && product.metadata.product_images.length > 0"
        :src="`${product.metadata.product_images[0].imgix_url}?w=800&h=800&fit=crop&auto=format,compress`"
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        width="400"
        height="400"
      />
      <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
        No Image
      </div>
    </div>
    
    <div class="p-4">
      <h3 class="text-lg font-semibold text-gray-900 mb-1">
        {{ product.metadata.product_name }}
      </h3>
      
      <p v-if="product.metadata.description" class="text-sm text-gray-600 mb-2 line-clamp-2">
        {{ product.metadata.description }}
      </p>
      
      <div class="flex items-center justify-between">
        <span class="text-xl font-bold text-primary">
          ${{ product.metadata.price.toFixed(2) }}
        </span>
        
        <span 
          v-if="product.metadata.in_stock"
          class="text-sm text-green-600 font-medium"
        >
          In Stock
        </span>
        <span 
          v-else
          class="text-sm text-red-600 font-medium"
        >
          Out of Stock
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import type { Product } from '@/types'

defineProps<{
  product: Product
}>()
</script>