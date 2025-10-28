import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useShopStore = defineStore('shop', () => {
  const cart = ref([])
  const wishlist = ref([])

  const addToCart = (product, size, color, quantity = 1) => {
    const existingItem = cart.value.find(
      item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
    )

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.value.push({
        ...product,
        quantity,
        selectedSize: size,
        selectedColor: color
      })
    }
  }

  const removeFromCart = (productId, size, color) => {
    cart.value = cart.value.filter(
      item => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
    )
  }

  const updateCartQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color)
      return
    }

    const item = cart.value.find(
      item => item.id === productId && item.selectedSize === size && item.selectedColor === color
    )
    if (item) {
      item.quantity = quantity
    }
  }

  const addToWishlist = (product) => {
    if (!wishlist.value.some(item => item.id === product.id)) {
      wishlist.value.push(product)
    }
  }

  const removeFromWishlist = (productId) => {
    wishlist.value = wishlist.value.filter(item => item.id !== productId)
  }

  const isInWishlist = (productId) => {
    return wishlist.value.some(item => item.id === productId)
  }

  const clearCart = () => {
    cart.value = []
  }

  const getCartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + item.price * item.quantity, 0)
  })

  const getCartCount = computed(() => {
    return cart.value.reduce((count, item) => count + item.quantity, 0)
  })

  return {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearCart,
    getCartTotal,
    getCartCount
  }
})