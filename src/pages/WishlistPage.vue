<template>
  <div v-if="wishlist.length === 0" class="min-h-screen bg-white pt-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center py-20">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
          <Heart size="40" class="text-gray-400" />
        </div>
        <h2 class="text-2xl text-gray-900 mb-2">Your wishlist is empty</h2>
        <p class="text-gray-600 mb-8">Save your favorite items for later</p>
        <Button @click="router.push({ name: 'products' })">Continue Shopping</Button>
      </div>
    </div>
  </div>

  <div v-else class="min-h-screen bg-white pt-8 pb-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl text-gray-900">Wishlist</h1>
        <p class="text-gray-600">{{ wishlist.length }} items</p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div
          v-for="product in wishlist"
          :key="product.id"
          class="group relative"
        >
          <!-- Remove Button -->
          <button
            @click="shopStore.removeFromWishlist(product.id)"
            class="absolute top-2 right-2 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <X size="16" />
          </button>

          <div class="relative aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-100">
            <ImageWithFallback
              :src="product.images[0]"
              :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            <!-- Quick View -->
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
              <div class="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  @click="router.push({ name: 'product-detail', params: { productId: product.id } })"
                  class="w-full bg-white hover:bg-gray-100"
                  variant="ghost"
                >
                  <ShoppingBag size="18" class="mr-2" />
                  View Product
                </Button>
              </div>
            </div>
          </div>

          <div>
            <p class="text-sm text-gray-500 mb-1">
              {{ product.gender === 'men' ? "Men's" : "Women's" }}
            </p>
            <h3 class="text-gray-900 mb-1">{{ product.name }}</h3>
            <div class="flex items-center gap-2">
              <span class="text-gray-900">${{ product.price }}</span>
              <span v-if="product.originalPrice" class="text-gray-400 line-through text-sm">
                ${{ product.originalPrice }}
              </span>
            </div>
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
import { Heart, ShoppingBag, X } from 'lucide-vue-next'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'

const router = useRouter()
const shopStore = useShopStore()

const wishlist = computed(() => shopStore.wishlist)
</script>