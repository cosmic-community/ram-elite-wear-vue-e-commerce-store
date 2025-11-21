<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">Our Collections</h1>
    
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading collections...</p>
    </div>
    
    <div v-else-if="collections.length === 0" class="text-center py-12">
      <p class="text-gray-600">No collections available.</p>
    </div>
    
    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8">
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
            <h2 class="text-2xl font-bold mb-2">{{ collection.metadata.collection_name }}</h2>
            <p class="text-gray-200">{{ collection.metadata.description }}</p>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCollections } from '@/lib/cosmic'
import type { Collection } from '@/types'

const collections = ref<Collection[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    collections.value = await getCollections()
  } catch (error) {
    console.error('Error loading collections:', error)
  } finally {
    loading.value = false
  }
})
</script>