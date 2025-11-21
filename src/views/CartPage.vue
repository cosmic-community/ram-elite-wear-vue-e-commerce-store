<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
    
    <div v-if="items.length === 0" class="text-center py-12">
      <p class="text-gray-600 mb-4">Your cart is empty.</p>
      <RouterLink to="/products" class="btn-primary inline-block">
        Continue Shopping
      </RouterLink>
    </div>
    
    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Cart Items -->
      <div class="lg:col-span-2 space-y-4">
        <div
          v-for="item in items"
          :key="`${item.product.id}-${item.selectedSize || ''}`"
          class="bg-white rounded-lg shadow-sm p-6 flex gap-6"
        >
          <div class="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
            <img
              v-if="item.product.metadata.product_images && item.product.metadata.product_images.length > 0"
              :src="`${item.product.metadata.product_images[0].imgix_url}?w=200&h=200&fit=crop&auto=format,compress`"
              :alt="item.product.title"
              class="w-full h-full object-cover"
            />
          </div>
          
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-1">
              {{ item.product.metadata.product_name }}
            </h3>
            
            <p v-if="item.selectedSize" class="text-sm text-gray-600 mb-2">
              Size: {{ item.selectedSize }}
            </p>
            
            <p class="text-lg font-bold text-primary mb-4">
              ${{ item.product.metadata.price.toFixed(2) }}
            </p>
            
            <div class="flex items-center gap-4">
              <div class="flex items-center border border-gray-300 rounded-lg">
                <button
                  @click="updateQuantity(item.product.id, item.quantity - 1, item.selectedSize)"
                  class="px-3 py-1 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span class="px-4 py-1 border-x border-gray-300">{{ item.quantity }}</span>
                <button
                  @click="updateQuantity(item.product.id, item.quantity + 1, item.selectedSize)"
                  class="px-3 py-1 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
              
              <button
                @click="removeFromCart(item.product.id, item.selectedSize)"
                class="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          </div>
          
          <div class="text-right">
            <p class="text-lg font-bold text-gray-900">
              ${{ (item.product.metadata.price * item.quantity).toFixed(2) }}
            </p>
          </div>
        </div>
      </div>
      
      <!-- Order Summary -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-lg shadow-sm p-6 sticky top-20">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
          
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-gray-600">
              <span>Subtotal ({{ itemCount }} items)</span>
              <span>${{ totalPrice.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div class="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${{ totalPrice.toFixed(2) }}</span>
            </div>
          </div>
          
          <button class="btn-primary w-full mb-3">
            Proceed to Checkout
          </button>
          
          <RouterLink 
            to="/products" 
            class="block text-center text-accent hover:underline"
          >
            Continue Shopping
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '@/stores/cart'

const { items, itemCount, totalPrice, updateQuantity, removeFromCart } = useCart()
</script>