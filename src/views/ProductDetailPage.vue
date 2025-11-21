<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div v-if="loading" class="text-center py-12">
      <p class="text-gray-600">Loading product...</p>
    </div>
    
    <div v-else-if="!product" class="text-center py-12">
      <p class="text-gray-600">Product not found.</p>
      <RouterLink to="/products" class="btn-primary inline-block mt-4">
        Back to Products
      </RouterLink>
    </div>
    
    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- Product Images -->
      <div>
        <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
          <img
            v-if="currentImage"
            :src="`${currentImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`"
            :alt="product.title"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        </div>
        
        <div 
          v-if="product.metadata.product_images && product.metadata.product_images.length > 1"
          class="grid grid-cols-4 gap-4"
        >
          <button
            v-for="(image, index) in product.metadata.product_images"
            :key="index"
            @click="currentImageIndex = index"
            class="aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-colors"
            :class="currentImageIndex === index ? 'border-accent' : 'border-transparent hover:border-gray-300'"
          >
            <img
              :src="`${image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`"
              :alt="`${product.title} ${index + 1}`"
              class="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>
      
      <!-- Product Info -->
      <div>
        <div class="mb-6">
          <RouterLink
            v-if="typeof product.metadata.category === 'object' && product.metadata.category !== null"
            :to="`/categories/${product.metadata.category.slug}`"
            class="text-accent hover:underline"
          >
            {{ product.metadata.category.metadata.category_name }}
          </RouterLink>
        </div>
        
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          {{ product.metadata.product_name }}
        </h1>
        
        <div class="text-3xl font-bold text-primary mb-6">
          ${{ product.metadata.price.toFixed(2) }}
        </div>
        
        <p v-if="product.metadata.description" class="text-gray-700 mb-8 leading-relaxed">
          {{ product.metadata.description }}
        </p>
        
        <!-- Size Selection -->
        <div v-if="product.metadata.available_sizes && product.metadata.available_sizes.length > 0" class="mb-8">
          <label class="block text-sm font-medium text-gray-900 mb-3">
            Select Size
          </label>
          <div class="flex gap-3">
            <button
              v-for="size in product.metadata.available_sizes"
              :key="size"
              @click="selectedSize = size"
              class="px-6 py-3 border-2 rounded-lg font-medium transition-colors"
              :class="selectedSize === size 
                ? 'border-accent bg-accent text-white' 
                : 'border-gray-300 text-gray-900 hover:border-gray-400'"
            >
              {{ size }}
            </button>
          </div>
        </div>
        
        <!-- Add to Cart -->
        <div class="flex gap-4 mb-8">
          <div class="flex items-center border border-gray-300 rounded-lg">
            <button
              @click="quantity > 1 && quantity--"
              class="px-4 py-3 hover:bg-gray-100 transition-colors"
            >
              −
            </button>
            <input
              v-model.number="quantity"
              type="number"
              min="1"
              class="w-16 text-center border-x border-gray-300 py-3 focus:outline-none"
            />
            <button
              @click="quantity++"
              class="px-4 py-3 hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>
          
          <button
            @click="handleAddToCart"
            :disabled="!product.metadata.in_stock"
            class="btn-primary flex-1 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {{ product.metadata.in_stock ? 'Add to Cart' : 'Out of Stock' }}
          </button>
        </div>
        
        <!-- Stock Status -->
        <div class="flex items-center gap-2 text-sm">
          <span 
            class="w-2 h-2 rounded-full"
            :class="product.metadata.in_stock ? 'bg-green-500' : 'bg-red-500'"
          ></span>
          <span :class="product.metadata.in_stock ? 'text-green-600' : 'text-red-600'">
            {{ product.metadata.in_stock ? 'In Stock' : 'Out of Stock' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProduct } from '@/lib/cosmic'
import { useCart } from '@/stores/cart'
import type { Product } from '@/types'

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()

const product = ref<Product | null>(null)
const loading = ref(true)
const currentImageIndex = ref(0)
const selectedSize = ref('')
const quantity = ref(1)

const currentImage = computed(() => {
  if (!product.value?.metadata.product_images || product.value.metadata.product_images.length === 0) {
    return null
  }
  return product.value.metadata.product_images[currentImageIndex.value]
})

function handleAddToCart() {
  if (!product.value) return
  
  if (product.value.metadata.available_sizes && product.value.metadata.available_sizes.length > 0 && !selectedSize.value) {
    alert('Please select a size')
    return
  }
  
  addToCart(product.value, quantity.value, selectedSize.value)
  alert('Product added to cart!')
}

onMounted(async () => {
  const slug = route.params.slug as string
  
  try {
    const productData = await getProduct(slug)
    
    if (!productData) {
      loading.value = false
      return
    }
    
    product.value = productData
    
    if (productData.metadata.available_sizes && productData.metadata.available_sizes.length > 0) {
      selectedSize.value = productData.metadata.available_sizes[0]
    }
  } catch (error) {
    console.error('Error loading product:', error)
  } finally {
    loading.value = false
  }
})
</script>