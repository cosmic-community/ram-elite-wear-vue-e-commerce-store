<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">Shop by Category</h1>
    
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading categories...</p>
    </div>
    
    <div v-else-if="categories.length === 0" class="text-center py-12">
      <p class="text-gray-600">No categories available.</p>
    </div>
    
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <RouterLink
        v-for="category in categories"
        :key="category.id"
        :to="`/categories/${category.slug}`"
        class="group block bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200"
      >
        <div class="aspect-video overflow-hidden bg-gray-100">
          <img
            v-if="category.metadata.category_image"
            :src="`${category.metadata.category_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`"
            :alt="category.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
        <div class="p-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-2">
            {{ category.metadata.category_name }}
          </h2>
          <p v-if="category.metadata.description" class="text-gray-600">
            {{ category.metadata.description }}
          </p>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCategories } from '@/lib/cosmic'
import type { Category } from '@/types'

const categories = ref<Category[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    categories.value = await getCategories()
  } catch (error) {
    console.error('Error loading categories:', error)
  } finally {
    loading.value = false
  }
})
</script>