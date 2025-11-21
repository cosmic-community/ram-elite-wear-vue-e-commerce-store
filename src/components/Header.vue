<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <RouterLink to="/" class="flex items-center space-x-2">
          <span class="text-2xl font-bold text-primary">RAM Elite Wear</span>
        </RouterLink>
        
        <nav class="hidden md:flex items-center space-x-8">
          <RouterLink to="/" class="text-gray-700 hover:text-primary transition-colors">
            Home
          </RouterLink>
          <RouterLink to="/products" class="text-gray-700 hover:text-primary transition-colors">
            Products
          </RouterLink>
          <RouterLink to="/categories" class="text-gray-700 hover:text-primary transition-colors">
            Categories
          </RouterLink>
          <RouterLink to="/collections" class="text-gray-700 hover:text-primary transition-colors">
            Collections
          </RouterLink>
        </nav>
        
        <div class="flex items-center space-x-4">
          <RouterLink 
            to="/cart" 
            class="relative text-gray-700 hover:text-primary transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span 
              v-if="itemCount > 0" 
              class="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ itemCount }}
            </span>
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useCart } from '@/stores/cart'

const { itemCount } = useCart()
</script>