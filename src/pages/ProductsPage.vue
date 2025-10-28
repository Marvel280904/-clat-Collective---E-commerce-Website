<template>
  <div class="min-h-screen bg-white pt-8">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumbs -->
      <nav class="flex items-center gap-2 text-sm mb-6">
        <div v-for="(crumb, index) in breadcrumbs" :key="index" class="flex items-center gap-2">
          <span v-if="index > 0" class="text-gray-400">/</span>
          <button
            v-if="crumb.onClick"
            @click="crumb.onClick"
            class="text-gray-600 hover:text-gray-900 transition-colors"
          >
            {{ crumb.label }}
          </button>
          <span v-else class="text-gray-900">{{ crumb.label }}</span>
        </div>
      </nav>

      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-gray-900 mb-2">
            {{ pageTitle }}
          </h1>
          <p class="text-gray-600">{{ filteredProducts.length }} Products</p>
        </div>

        <div class="flex items-center gap-4">
          <!-- Sort -->
          <select
            v-model="sortBy"
            class="w-[180px] border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-gray-900 focus:ring-0"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>

          <!-- Mobile Filter Toggle -->
          <Button
            @click="showMobileFilters = !showMobileFilters"
            variant="outline"
            class="lg:hidden"
          >
            <Filter class="mr-2" :size="18" />
            Filters
          </Button>
        </div>
      </div>

      <div class="flex gap-8">
        <!-- Desktop Sidebar Filters -->
        <aside class="hidden lg:block w-64 flex-shrink-0">
          <div class="sticky top-24">
            <!-- Gender Filter -->
            <div class="mb-6">
              <h3 class="text-sm tracking-wide text-gray-900 mb-3">GENDER</h3>
              <div class="space-y-2">
                <button
                  v-for="gender in ['all', 'men', 'women']"
                  :key="gender"
                  @click="setGender(gender)"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    selectedGender === gender
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  {{ getGenderLabel(gender) }}
                </button>
              </div>
            </div>

            <!-- Category Filter -->
            <div v-if="selectedGender !== 'all'" class="mb-6">
              <h3 class="text-sm tracking-wide text-gray-900 mb-3">CATEGORY</h3>
              <div class="space-y-2">
                <button
                  @click="setCategory('all')"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  All Categories
                </button>
                <button
                  v-for="[key, label] in Object.entries(categoryLabels)"
                  :key="key"
                  @click="setCategory(key)"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    selectedCategory === key
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  {{ label }}
                </button>
              </div>
            </div>

            <!-- Sub-Category Filter -->
            <div v-if="selectedCategory !== 'all'" class="mb-6">
              <h3 class="text-sm tracking-wide text-gray-900 mb-3">SUB-CATEGORY</h3>
              <div class="space-y-2">
                <button
                  @click="setSubCategory('all')"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    selectedSubCategory === 'all'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  All
                </button>
                <button
                  v-for="[key, label] in getFilteredSubCategories()"
                  :key="key"
                  @click="setSubCategory(key)"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    selectedSubCategory === key
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  {{ label }}
                </button>
              </div>
            </div>

            <!-- Price Range -->
            <div>
              <h3 class="text-sm tracking-wide text-gray-900 mb-3">PRICE RANGE</h3>
              <div class="space-y-2">
                <button
                  v-for="option in priceOptions"
                  :key="option.label"
                  @click="setPriceRange(option.range)"
                  :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                    priceRange[0] === option.range[0] && priceRange[1] === option.range[1]
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`"
                >
                  {{ option.label }}
                </button>
              </div>
            </div>
          </div>
        </aside>

        <!-- Mobile Filters -->
        <Transition
          enter-active-class="transition duration-300"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition duration-300"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div v-if="showMobileFilters" class="fixed inset-0 z-50 lg:hidden">
            <div class="absolute inset-0 bg-black/50" @click="showMobileFilters = false" />
            <div class="absolute left-0 top-0 bottom-0 w-80 bg-white overflow-y-auto">
              <div class="p-6">
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-lg text-gray-900">Filters</h2>
                  <button @click="showMobileFilters = false">
                    <X :size="24" />
                  </button>
                </div>
                
                <!-- Mobile Filter Content -->
                <div class="space-y-6">
                  <!-- Gender Filter -->
                  <div>
                    <h3 class="text-sm tracking-wide text-gray-900 mb-3">GENDER</h3>
                    <div class="space-y-2">
                      <button
                        v-for="gender in ['all', 'men', 'women']"
                        :key="gender"
                        @click="setGender(gender)"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          selectedGender === gender
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        {{ getGenderLabel(gender) }}
                      </button>
                    </div>
                  </div>

                  <!-- Category Filter -->
                  <div v-if="selectedGender !== 'all'">
                    <h3 class="text-sm tracking-wide text-gray-900 mb-3">CATEGORY</h3>
                    <div class="space-y-2">
                      <button
                        @click="setCategory('all')"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          selectedCategory === 'all'
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        All Categories
                      </button>
                      <button
                        v-for="[key, label] in Object.entries(categoryLabels)"
                        :key="key"
                        @click="setCategory(key)"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          selectedCategory === key
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        {{ label }}
                      </button>
                    </div>
                  </div>

                  <!-- Sub-Category Filter -->
                  <div v-if="selectedCategory !== 'all'">
                    <h3 class="text-sm tracking-wide text-gray-900 mb-3">SUB-CATEGORY</h3>
                    <div class="space-y-2">
                      <button
                        @click="setSubCategory('all')"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          selectedSubCategory === 'all'
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        All
                      </button>
                      <button
                        v-for="[key, label] in getFilteredSubCategories()"
                        :key="key"
                        @click="setSubCategory(key)"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          selectedSubCategory === key
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        {{ label }}
                      </button>
                    </div>
                  </div>

                  <!-- Price Range -->
                  <div>
                    <h3 class="text-sm tracking-wide text-gray-900 mb-3">PRICE RANGE</h3>
                    <div class="space-y-2">
                      <button
                        v-for="option in priceOptions"
                        :key="option.label"
                        @click="setPriceRange(option.range)"
                        :class="`block w-full text-left px-4 py-2 rounded-md transition-colors ${
                          priceRange[0] === option.range[0] && priceRange[1] === option.range[1]
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`"
                      >
                        {{ option.label }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>

        <!-- Products Grid -->
        <div class="flex-1">
          <div v-if="filteredProducts.length > 0" class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            <div
              v-for="(product, index) in filteredProducts"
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
                      @click="toggleWishlist(product)"
                      class="p-2 rounded-full transition-colors"
                      :class="isInWishlist(product.id) ? 'bg-gray-900 text-white' : 'bg-white text-gray-900 hover:bg-gray-100'"
                    >
                      <Heart :size="18" :fill="isInWishlist(product.id) ? 'currentColor' : 'none'" />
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

                <!-- Badges -->
                <Badge v-if="product.originalPrice" class="absolute top-4 left-4 bg-gray-900 text-white">
                  Sale
                </Badge>
                <Badge v-else-if="product.isNewArrival" class="absolute top-4 left-4 bg-gray-900 text-white">
                  New
                </Badge>
              </div>

              <div>
                <p class="text-sm text-gray-500 mb-1">{{ product.gender === 'men' ? "Men's" : "Women's" }}</p>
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

          <div v-else class="text-center py-20">
            <p class="text-gray-600 text-lg mb-4">No products found</p>
            <Button
              @click="clearFilters"
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { Filter, X, Heart } from 'lucide-vue-next'
import { products, categoryLabels, subCategoryLabels } from '@/data/products'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()

// Reactive state
const selectedGender = ref(route.query.gender || 'all')
const selectedCategory = ref(route.query.category || 'all')
const selectedSubCategory = ref(route.query.subCategory || 'all')
const priceRange = ref([0, 500])
const sortBy = ref('newest')
const showMobileFilters = ref(false)

// Price options
const priceOptions = [
  { label: 'All', range: [0, 500] },
  { label: 'Under $50', range: [0, 50] },
  { label: '$50 - $100', range: [50, 100] },
  { label: '$100 - $200', range: [100, 200] },
  { label: 'Over $200', range: [200, 500] },
]

// Computed properties
const filteredProducts = computed(() => {
  let filtered = products.filter(product => {
    if (selectedGender.value !== 'all' && product.gender !== selectedGender.value) return false
    if (selectedCategory.value !== 'all' && product.category !== selectedCategory.value) return false
    if (selectedSubCategory.value !== 'all' && product.subCategory !== selectedSubCategory.value) return false
    if (product.price < priceRange.value[0] || product.price > priceRange.value[1]) return false
    return true
  })

  // Sort
  switch (sortBy.value) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'newest':
    default:
      filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0))
  }

  return filtered
})

const breadcrumbs = computed(() => {
  const crumbs = [
    { label: 'Home', onClick: () => router.push({ name: 'home' }) }
  ]

  if (selectedGender.value !== 'all') {
    crumbs.push({ label: selectedGender.value === 'men' ? 'Men' : 'Women' })
  }
  if (selectedCategory.value !== 'all') {
    crumbs.push({ label: categoryLabels[selectedCategory.value] })
  }
  if (selectedSubCategory.value !== 'all') {
    crumbs.push({ label: subCategoryLabels[selectedSubCategory.value] })
  }

  return crumbs
})

const pageTitle = computed(() => {
  if (selectedGender.value === 'all') return 'All Products'
  return selectedGender.value === 'men' ? "Men's Collection" : "Women's Collection"
})

// Methods
const getGenderLabel = (gender) => {
  return gender === 'all' ? 'All' : gender === 'men' ? "Men's" : "Women's"
}

const setGender = (gender) => {
  selectedGender.value = gender
  selectedCategory.value = 'all'
  selectedSubCategory.value = 'all'
  showMobileFilters.value = false
}

const setCategory = (category) => {
  selectedCategory.value = category
  selectedSubCategory.value = 'all'
  showMobileFilters.value = false
}

const setSubCategory = (subCategory) => {
  selectedSubCategory.value = subCategory
  showMobileFilters.value = false
}

const setPriceRange = (range) => {
  priceRange.value = range
  showMobileFilters.value = false
}

const getFilteredSubCategories = () => {
  return Object.entries(subCategoryLabels).filter(([key]) => {
    if (selectedCategory.value === 'tops') {
      return ['tshirt', 'shirt', 'sweater', 'jacket'].includes(key)
    }
    if (selectedCategory.value === 'bottoms') {
      return ['jeans', 'trousers'].includes(key)
    }
    if (selectedCategory.value === 'shoes') {
      return ['sneakers', 'formal-shoes'].includes(key)
    }
    return false
  })
}

const toggleWishlist = (product) => {
  if (shopStore.isInWishlist(product.id)) {
    shopStore.removeFromWishlist(product.id)
  } else {
    shopStore.addToWishlist(product)
  }
}

const isInWishlist = (productId) => {
  return shopStore.isInWishlist(productId)
}

const clearFilters = () => {
  selectedGender.value = 'all'
  selectedCategory.value = 'all'
  selectedSubCategory.value = 'all'
  priceRange.value = [0, 500]
}

// Watch for route changes
watch(
  () => route.query,
  (newQuery) => {
    selectedGender.value = newQuery.gender || 'all'
    selectedCategory.value = newQuery.category || 'all'
    selectedSubCategory.value = newQuery.subCategory || 'all'
  }
)
</script>