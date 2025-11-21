import { ref, computed } from 'vue'
import type { CartItem, Product } from '@/types'

const cartItems = ref<CartItem[]>([])

export function useCart() {
  const items = computed(() => cartItems.value)
  
  const itemCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0)
  })
  
  const totalPrice = computed(() => {
    return cartItems.value.reduce((total, item) => {
      return total + (item.product.metadata.price * item.quantity)
    }, 0)
  })
  
  function addToCart(product: Product, quantity = 1, selectedSize?: string) {
    const existingItem = cartItems.value.find(
      item => item.product.id === product.id && item.selectedSize === selectedSize
    )
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartItems.value.push({
        product,
        quantity,
        selectedSize
      })
    }
  }
  
  function removeFromCart(productId: string, selectedSize?: string) {
    const index = cartItems.value.findIndex(
      item => item.product.id === productId && item.selectedSize === selectedSize
    )
    
    if (index !== -1) {
      cartItems.value.splice(index, 1)
    }
  }
  
  function updateQuantity(productId: string, quantity: number, selectedSize?: string) {
    const item = cartItems.value.find(
      item => item.product.id === productId && item.selectedSize === selectedSize
    )
    
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId, selectedSize)
      } else {
        item.quantity = quantity
      }
    }
  }
  
  function clearCart() {
    cartItems.value = []
  }
  
  return {
    items,
    itemCount,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
}