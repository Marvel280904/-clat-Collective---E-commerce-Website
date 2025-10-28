<template>
  <div v-if="cart.length === 0" class="min-h-screen bg-white pt-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center py-20">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
          <ShoppingBag size="40" class="text-gray-400" />
        </div>
        <h2 class="text-2xl text-gray-900 mb-2">Your cart is empty</h2>
        <p class="text-gray-600 mb-8">Add some items to get started</p>
        <Button @click="router.push({ name: 'products' })">Continue Shopping</Button>
      </div>
    </div>
  </div>

  <div v-else class="min-h-screen bg-white pt-8 pb-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl text-gray-900 mb-8">Shopping Cart</h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="space-y-6">
            <div
              v-for="item in cart"
              :key="`${item.id}-${item.selectedSize}-${item.selectedColor}`"
              class="flex gap-6 pb-6 border-b border-gray-200"
            >
              <!-- Image -->
              <div class="w-32 h-40 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <ImageWithFallback
                  :src="item.images[0]"
                  :alt="item.name"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Details -->
              <div class="flex-1">
                <div class="flex justify-between mb-2">
                  <div>
                    <h3 class="text-gray-900 mb-1">{{ item.name }}</h3>
                    <p class="text-sm text-gray-600">
                      Size: {{ item.selectedSize }} | Color: {{ item.selectedColor }}
                    </p>
                  </div>
                  <button
                    @click="shopStore.removeFromCart(item.id, item.selectedSize, item.selectedColor)"
                    class="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X size="20" />
                  </button>
                </div>

                <div class="flex items-center justify-between mt-4">
                  <!-- Quantity Controls -->
                  <div class="flex items-center border-2 border-gray-200 rounded-md">
                    <button
                      @click="shopStore.updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)"
                      class="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus size="16" />
                    </button>
                    <span class="px-4 text-gray-900">{{ item.quantity }}</span>
                    <button
                      @click="shopStore.updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)"
                      class="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus size="16" />
                    </button>
                  </div>

                  <!-- Price -->
                  <div class="text-right">
                    <p class="text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
                    <p v-if="item.quantity > 1" class="text-sm text-gray-500">${{ item.price }} each</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-6">
            <Button variant="outline" @click="router.push({ name: 'products' })">
              Continue Shopping
            </Button>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-gray-50 rounded-lg p-6 sticky top-24">
            <h2 class="text-lg text-gray-900 mb-6">Order Summary</h2>

            <div class="space-y-4 mb-6">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{{ shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}` }}</span>
              </div>
              <p v-if="shipping === 0" class="text-sm text-green-600">🎉 You got free shipping!</p>
              <p v-else-if="shipping > 0 && subtotal < 100" class="text-sm text-gray-600">
                Add ${{ (100 - subtotal).toFixed(2) }} more for free shipping
              </p>
            </div>

            <Separator class="my-6" />

            <!-- Voucher Code -->
            <div class="mb-6">
              <label class="text-sm text-gray-600 mb-2 block">Voucher Code</label>
              <div class="flex gap-2">
                <Input placeholder="Enter code" class="flex-1" />
                <Button variant="outline">Apply</Button>
              </div>
            </div>

            <Separator class="my-6" />

            <div class="flex justify-between mb-6">
              <span class="text-gray-900">Total</span>
              <span class="text-2xl text-gray-900">${{ total.toFixed(2) }}</span>
            </div>

            <Button
              @click="router.push({ name: 'checkout' })"
              size="lg"
              class="w-full bg-gray-900 hover:bg-gray-800 text-white"
            >
              Proceed to Checkout
            </Button>

            <p class="text-xs text-center text-gray-500 mt-4">
              Taxes calculated at checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { ShoppingBag, Minus, Plus, X } from 'lucide-vue-next'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Separator from '@/components/ui/Separator.vue'

const router = useRouter()
const shopStore = useShopStore()

const cart = computed(() => shopStore.cart)
const subtotal = computed(() => shopStore.getCartTotal)
const shipping = computed(() => subtotal.value > 100 ? 0 : 15)
const total = computed(() => subtotal.value + shipping.value)
</script>