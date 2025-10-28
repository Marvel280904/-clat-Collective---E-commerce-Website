<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Carousel -->
    <section class="relative h-[600px] lg:h-[700px] overflow-hidden bg-gray-100">
      <div
        v-for="(slide, index) in heroSlides"
        :key="index"
        class="absolute inset-0 transition-opacity duration-700"
        :class="currentSlide === index ? 'opacity-100' : 'opacity-0'"
      >
        <ImageWithFallback
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover transition-transform duration-700"
          :class="currentSlide === index ? 'scale-100' : 'scale-110'"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      <!-- Hero Content -->
      <div class="absolute inset-0 flex items-center">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-xl">
            <p class="text-white/90 text-sm tracking-[0.3em] mb-4">
              {{ heroSlides[currentSlide].subtitle }}
            </p>
            <h1 class="text-white mb-8 text-5xl lg:text-6xl">
              {{ heroSlides[currentSlide].title }}
            </h1>
            <Button
              @click="router.push({ name: 'products' })"
              size="lg"
              class="bg-white text-gray hover:bg-gray-100"
              variant="ghost"
            >
              {{ heroSlides[currentSlide].cta }}
              <ArrowRight class="ml-2" size="18" />
            </Button>
          </div>
        </div>
      </div>

      <!-- Navigation Arrows -->
      <button
        @click="prevSlide"
        class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full transition-all"
      >
        <ChevronLeft size="24" />
      </button>
      <button
        @click="nextSlide"
        class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full transition-all"
      >
        <ChevronRight size="24" />
      </button>

      <!-- Slide Indicators -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        <button
          v-for="(_, index) in heroSlides"
          :key="index"
          @click="currentSlide = index"
          class="h-1.5 rounded-full transition-all"
          :class="currentSlide === index ? 'w-8 bg-white' : 'w-1.5 bg-white/50'"
        />
      </div>
    </section>

    <!-- Voucher Section -->
    <section class="py-12 bg-gradient-to-r from-gray-50 to-gray-100">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-4">
              <div class="bg-gray-900 text-white p-4 rounded-full">
                <Tag size="28" />
              </div>
              <div>
                <h3 class="text-2xl text-gray-900 mb-1">Special Offer</h3>
                <p class="text-gray-600">Get 20% off on your first purchase</p>
              </div>
            </div>
            <div class="flex flex-col items-center gap-3">
              <div class="bg-gray-100 px-6 py-3 rounded-lg border-2 border-dashed border-gray-300">
                <code class="text-xl tracking-wider text-gray-900">WELCOME20</code>
              </div>
              <p class="text-sm text-gray-500">Use code at checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-10">
          <div>
            <h2 class="text-gray-900 mb-2">New Arrivals</h2>
            <p class="text-gray-600">Discover our latest additions</p>
          </div>
          <Button
            variant="outline"
            @click="router.push({ name: 'products' })"
          >
            View All
          </Button>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div
            v-for="(product, index) in newArrivals"
            :key="product.id"
            class="group"
          >
            <div class="relative aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-100">
              <ImageWithFallback
                :src="product.images[0]"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              <!-- Overlay Actions -->
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
                <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    @click="addToWishlist(product)"
                    class="p-2 rounded-full transition-colors"
                    :class="isInWishlist(product.id) ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 hover:bg-gray-100'"
                  >
                    <Heart size="18" :fill="isInWishlist(product.id) ? 'currentColor' : 'none'" />
                  </button>
                </div>
                <div class="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    @click="router.push({ name: 'product-detail', params: { productId: product.id } })"
                    class="w-full bg-white hover:bg-gray-100"
                    variant="ghost"
                  >
                    Quick View
                  </Button>
                </div>
              </div>

              <Badge v-if="product.originalPrice" class="absolute top-4 left-4 bg-gray-900 text-white">
                Sale
              </Badge>
            </div>

            <div>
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
    </section>

    <!-- Featured Categories -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-gray-900 mb-2">Shop by Category</h2>
          <p class="text-gray-600">Explore our curated collections</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            v-for="(category, index) in featuredCategories"
            :key="category.title"
            @click="navigateToCategory(category.link)"
            class="group relative aspect-[4/5] overflow-hidden rounded-lg"
          >
            <ImageWithFallback
              :src="category.image"
              :alt="category.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div class="absolute bottom-0 left-0 right-0 p-6 text-left">
              <h3 class="text-white text-2xl mb-2">{{ category.title }}</h3>
              <span class="text-white/90 text-sm flex items-center gap-2">
                Explore <ArrowRight size="16" />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- Best Sellers -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-10">
          <div>
            <h2 class="text-gray-900 mb-2">Best Sellers</h2>
            <p class="text-gray-600">Most loved by our customers</p>
          </div>
          <Button
            variant="outline"
            @click="router.push({ name: 'products' })"
          >
            View All
          </Button>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div
            v-for="(product, index) in bestSellers"
            :key="product.id"
            class="group"
          >
            <div class="relative aspect-[3/4] mb-4 overflow-hidden rounded-lg bg-gray-100">
              <ImageWithFallback
                :src="product.images[0]"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors">
                <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    @click="addToWishlist(product)"
                    class="p-2 rounded-full transition-colors"
                    :class="isInWishlist(product.id) ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 hover:bg-gray-100'"
                  >
                    <Heart size="18" :fill="isInWishlist(product.id) ? 'currentColor' : 'none'" />
                  </button>
                </div>
                <div class="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    @click="router.push({ name: 'product-detail', params: { productId: product.id } })"
                    class="w-full bg-white hover:bg-gray-100"
                    variant="ghost"
                  >
                    Quick View
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-gray-900 mb-1">{{ product.name }}</h3>
              <p class="text-gray-900">${{ product.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial Section -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-gray-900 mb-2">The Edit</h2>
          <p class="text-gray-600">Inspiration & trends</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article class="group cursor-pointer">
            <div class="aspect-[16/10] mb-6 overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760135120330-aa9ef0d041ab?w=1200"
                alt="Autumn Trends"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div class="max-w-xl">
              <p class="text-sm text-gray-500 tracking-wide mb-2">STYLE GUIDE</p>
              <h3 class="text-2xl text-gray-900 mb-3">Autumn Essentials: Layering Guide</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Discover the art of layering with our curated selection of autumn pieces. From lightweight knits to structured outerwear, master the season's look.
              </p>
              <button class="text-gray-900 hover:text-gray-600 flex items-center gap-2 transition-colors">
                Read More <ArrowRight size="16" />
              </button>
            </div>
          </article>

          <article class="group cursor-pointer">
            <div class="aspect-[16/10] mb-6 overflow-hidden rounded-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1583167460513-467838c6ed7c?w=1200"
                alt="Minimalist Fashion"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div class="max-w-xl">
              <p class="text-sm text-gray-500 tracking-wide mb-2">EDITORIAL</p>
              <h3 class="text-2xl text-gray-900 mb-3">The Power of Minimalism</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Explore how less can be more with our minimalist approach to fashion. Timeless pieces that transcend seasons and trends.
              </p>
              <button class="text-gray-900 hover:text-gray-600 flex items-center gap-2 transition-colors">
                Read More <ArrowRight size="16" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { ChevronLeft, ChevronRight, ArrowRight, Tag, Heart, ShoppingBag } from 'lucide-vue-next'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import { getNewArrivals, getBestSellers } from '@/data/products'

const router = useRouter()
const shopStore = useShopStore()

const currentSlide = ref(0)
let slideInterval

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1746864946859-d3c6f425ff1b?w=1920',
    title: 'Autumn/Winter 2025',
    subtitle: 'New Collection',
    cta: 'Shop Now',
  },
  {
    image: 'https://images.unsplash.com/photo-1680690395101-1b2a56c0ac21?w=1920',
    title: 'Timeless Elegance',
    subtitle: 'Discover Essentials',
    cta: 'Explore',
  },
  {
    image: 'https://images.unsplash.com/photo-1583167460513-467838c6ed7c?w=1920',
    title: 'Refined Luxury',
    subtitle: 'Premium Pieces',
    cta: 'View Collection',
  },
]

const featuredCategories = [
  {
    title: 'Sweaters',
    image: 'https://images.unsplash.com/photo-1759229874914-c1ffdb3ebd0c?w=800',
    link: { gender: 'men', subCategory: 'sweater' },
  },
  {
    title: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1718882703813-5b18d074242a?w=800',
    link: { gender: 'men', subCategory: 'sneakers' },
  },
  {
    title: 'Formal Wear',
    image: 'https://images.unsplash.com/photo-1760040803894-165c1f834c0f?w=800',
    link: { gender: 'men', category: 'tops' },
  },
]

const newArrivals = getNewArrivals(8)
const bestSellers = getBestSellers(8)

const isInWishlist = (productId) => {
  return shopStore.wishlist.some(item => item.id === productId)
}

const addToWishlist = (product) => {
  shopStore.addToWishlist(product)
}

const navigateToCategory = (link) => {
  router.push({ 
    name: 'products', 
    query: link 
  })
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % heroSlides.length
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + heroSlides.length) % heroSlides.length
}

onMounted(() => {
  slideInterval = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  clearInterval(slideInterval)
})
</script>