<template>
  <div class="min-h-screen bg-white pt-8 pb-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumbs -->
      <nav class="flex items-center gap-2 text-sm mb-8">
        <router-link to="/" class="text-gray-600 hover:text-gray-900">Home</router-link>
        <span class="text-gray-400">/</span>
        <router-link to="/products" class="text-gray-600 hover:text-gray-900">Products</router-link>
        <span class="text-gray-400">/</span>
        <span class="text-gray-900">{{ product.name }}</span>
      </nav>

      <div v-if="!product" class="text-center py-20">
        <h2 class="text-2xl text-gray-900 mb-4">Product not found</h2>
        <Button @click="router.push({ name: 'products' })">Browse Products</Button>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Images -->
        <div>
          <div class="aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-100">
            <ImageWithFallback
              :src="product.images[selectedImage]"
              :alt="product.name"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Thumbnails -->
          <div class="grid grid-cols-4 gap-4">
            <button
              v-for="(image, index) in product.images"
              :key="index"
              @click="selectedImage = index"
              class="aspect-square overflow-hidden rounded-lg border-2 transition-colors"
              :class="selectedImage === index ? 'border-gray-900' : 'border-gray-200 hover:border-gray-400'"
            >
              <ImageWithFallback :src="image" :alt="`View ${index + 1}`" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div>
          <div class="mb-6">
            <p class="text-sm text-gray-500 mb-2">{{ product.gender === 'men' ? "Men's" : "Women's" }}</p>
            <h1 class="text-3xl text-gray-900 mb-4">{{ product.name }}</h1>

            <!-- Rating -->
            <div class="flex items-center gap-4 mb-4">
              <div class="flex items-center gap-1">
                <Star
                  v-for="i in 5"
                  :key="i"
                  size="16"
                  :fill="i < Math.floor(product.rating) ? 'currentColor' : 'none'"
                  class="text-gray-900"
                />
              </div>
              <span class="text-sm text-gray-600">
                {{ product.rating }} ({{ product.reviews }} reviews)
              </span>
            </div>

            <!-- Price -->
            <div class="flex items-center gap-3 mb-6">
              <span class="text-3xl text-gray-900">${{ product.price }}</span>
              <template v-if="product.originalPrice">
                <span class="text-xl text-gray-400 line-through">${{ product.originalPrice }}</span>
                <Badge class="bg-red-100 text-red-800">
                  {{ Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) }}% OFF
                </Badge>
              </template>
            </div>

            <p class="text-gray-600 leading-relaxed mb-8">{{ product.description }}</p>
          </div>

          <!-- Size Selection -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-3">
              <label class="text-sm tracking-wide text-gray-900">SIZE</label>
              <button class="text-sm text-gray-600 hover:text-gray-900 underline">Size Guide</button>
            </div>
            <div class="grid grid-cols-5 gap-2">
              <button
                v-for="size in product.sizes"
                :key="size"
                @click="selectedSize = size"
                class="py-3 rounded-md border-2 transition-colors"
                :class="selectedSize === size ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-200 hover:border-gray-400'"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <!-- Color Selection -->
          <div class="mb-8">
            <label class="text-sm tracking-wide text-gray-900 mb-3 block">COLOR</label>
            <div class="flex gap-3">
              <button
                v-for="color in product.colors"
                :key="color.name"
                @click="selectedColor = color.name"
                class="relative w-12 h-12 rounded-full border-2 transition-all"
                :class="selectedColor === color.name ? 'border-gray-900 scale-110' : 'border-gray-200'"
                :title="color.name"
              >
                <div
                  class="w-full h-full rounded-full"
                  :style="{ backgroundColor: color.hex }"
                />
                <Check v-if="selectedColor === color.name" size="20" class="absolute inset-0 m-auto text-white drop-shadow-lg" />
              </button>
            </div>
            <p v-if="selectedColor" class="text-sm text-gray-600 mt-2">Selected: {{ selectedColor }}</p>
          </div>

          <!-- Quantity -->
          <div class="mb-8">
            <label class="text-sm tracking-wide text-gray-900 mb-3 block">QUANTITY</label>
            <div class="flex items-center gap-4">
              <div class="flex items-center border-2 border-gray-200 rounded-md">
                <button
                  @click="quantity = Math.max(1, quantity - 1)"
                  class="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus size="18" />
                </button>
                <span class="px-6 text-gray-900">{{ quantity }}</span>
                <button
                  @click="quantity++"
                  class="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus size="18" />
                </button>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-4 mb-8">
            <Button
              @click="handleAddToCart"
              size="lg"
              class="flex-1 bg-gray-900 hover:bg-gray-800 text-white"
            >
              <Check v-if="addedToCart" class="mr-2" size="20" />
              <ShoppingBag v-else class="mr-2" size="20" />
              {{ addedToCart ? 'Added to Cart' : 'Add to Cart' }}
            </Button>
            <Button
              @click="toggleWishlist"
              size="lg"
              variant="outline"
              :class="isInWishlist(product.id) ? 'bg-gray-100' : ''"
            >
              <Heart size="20" :fill="isInWishlist(product.id) ? 'currentColor' : 'none'" />
            </Button>
          </div>

          <!-- Product Details Tabs -->
          <div class="border-t border-gray-200 pt-8">
            <div class="flex border-b border-gray-200">
              <button
                v-for="tab in tabs"
                :key="tab.value"
                @click="activeTab = tab.value"
                class="pb-4 px-0 mr-8 text-sm transition-colors"
                :class="activeTab === tab.value ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600 hover:text-gray-900'"
              >
                {{ tab.label }}
              </button>
            </div>

            <div class="mt-6">
              <!-- Details Tab -->
              <div v-if="activeTab === 'details'">
                <dl class="space-y-3">
                  <div>
                    <dt class="text-sm text-gray-600">Material</dt>
                    <dd class="text-gray-900">{{ product.material }}</dd>
                  </div>
                  <div>
                    <dt class="text-sm text-gray-600">Available Sizes</dt>
                    <dd class="text-gray-900">{{ product.sizes.join(', ') }}</dd>
                  </div>
                  <div>
                    <dt class="text-sm text-gray-600">Available Colors</dt>
                    <dd class="text-gray-900">{{ product.colors.map(c => c.name).join(', ') }}</dd>
                  </div>
                </dl>
              </div>

              <!-- Care Tab -->
              <div v-if="activeTab === 'care'">
                <ul class="space-y-2">
                  <li v-for="(instruction, index) in product.care" :key="index" class="flex items-start gap-2 text-gray-600">
                    <Check size="18" class="text-gray-400 mt-0.5 flex-shrink-0" />
                    {{ instruction }}
                  </li>
                </ul>
              </div>

              <!-- Shipping Tab -->
              <div v-if="activeTab === 'shipping'">
                <div class="space-y-3 text-gray-600">
                  <p>• Free standard shipping on orders over $100</p>
                  <p>• Express shipping available at checkout</p>
                  <p>• Easy returns within 30 days</p>
                  <p>• International shipping available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { Star, ShoppingBag, Heart, Check, Minus, Plus } from 'lucide-vue-next'
import { getProductById } from '@/data/products'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()

const selectedImage = ref(0)
const selectedSize = ref('')
const selectedColor = ref('')
const quantity = ref(1)
const addedToCart = ref(false)
const activeTab = ref('details')

const product = computed(() => getProductById(route.params.productId))

const tabs = [
  { value: 'details', label: 'Details' },
  { value: 'care', label: 'Care' },
  { value: 'shipping', label: 'Shipping' }
]

const handleAddToCart = () => {
  if (!selectedSize.value || !selectedColor.value) {
    alert('Please select size and color')
    return
  }

  shopStore.addToCart(product.value, selectedSize.value, selectedColor.value, quantity.value)
  addedToCart.value = true
  setTimeout(() => addedToCart.value = false, 2000)
}

const toggleWishlist = () => {
  if (shopStore.isInWishlist(product.value.id)) {
    shopStore.removeFromWishlist(product.value.id)
  } else {
    shopStore.addToWishlist(product.value)
  }
}

const isInWishlist = (productId) => {
  return shopStore.isInWishlist(productId)
}
</script>