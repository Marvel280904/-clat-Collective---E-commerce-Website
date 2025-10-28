<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="text-2xl tracking-tight">
            <span class="text-gray-900">Éclat</span>
            <span class="text-gray-400">Collective</span>
          </div>
        </router-link>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center space-x-8">
          <router-link
            to="/"
            class="text-sm tracking-wide transition-colors"
            :class="currentRoute === 'home' ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'"
          >
            Home
          </router-link>

          <!-- Products Mega Menu -->
          <div
            class="relative"
            @mouseenter="hoveredMenu = 'products'"
            @mouseleave="resetHover"
          >
            <button
              class="text-sm tracking-wide transition-colors"
              :class="currentRoute === 'products' ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'"
            >
              Products
            </button>

            <Transition
              enter-active-class="transition duration-200"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-2"
            >
              <div
                v-if="hoveredMenu === 'products'"
                class="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[600px] bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
              >
                <div class="grid grid-cols-2 divide-x divide-gray-200">
                  <!-- Gender Selection -->
                  <div class="p-6 space-y-2">
                    <div class="text-xs tracking-wide text-gray-400 mb-4">SHOP BY</div>
                    <button
                      v-for="gender in ['men', 'women']"
                      :key="gender"
                      @mouseenter="hoveredGender = gender"
                      @click="handleProductNavigation(gender)"
                      class="block w-full text-left px-4 py-2 rounded-md transition-colors"
                      :class="hoveredGender === gender ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-50'"
                    >
                      {{ gender === 'men' ? "Men's Collection" : "Women's Collection" }}
                    </button>
                  </div>

                  <!-- Categories -->
                  <div v-if="hoveredGender" class="p-6 space-y-4">
                    <div class="text-xs tracking-wide text-gray-400 mb-4">CATEGORIES</div>
                    <div v-for="[category, subCategories] in Object.entries(menuStructure[hoveredGender])" :key="category">
                      <button
                        @mouseenter="hoveredCategory = category"
                        @click="handleProductNavigation(hoveredGender, category)"
                        class="text-sm text-gray-900 hover:text-gray-600 transition-colors mb-2 block"
                      >
                        {{ categoryLabels[category] }}
                      </button>
                      <div class="space-y-1 ml-4">
                        <button
                          v-for="subCat in subCategories"
                          :key="subCat"
                          @click="handleProductNavigation(hoveredGender, category, subCat)"
                          class="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
                        >
                          {{ subCategoryLabels[subCat] }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </nav>

        <!-- Actions -->
        <div class="flex items-center space-x-6">
          <button class="text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
            <Search size="20" />
          </button>

          <router-link
            to="/wishlist"
            class="relative text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Heart size="20" />
            <span
              v-if="wishlist.length > 0"
              class="absolute -top-2 -right-2 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ wishlist.length }}
            </span>
          </router-link>

          <router-link
            to="/cart"
            class="relative text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ShoppingBag size="20" />
            <span
              v-if="cartCount > 0"
              class="absolute -top-2 -right-2 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
          </router-link>

          <router-link
            to="/signin"
            class="text-gray-600 hover:text-gray-900 transition-colors hidden sm:block"
          >
            <User size="20" />
          </router-link>

          <!-- Mobile Menu Button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden text-gray-600 hover:text-gray-900 transition-colors"
          >
            <X v-if="mobileMenuOpen" size="24" />
            <Menu v-else size="24" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 max-h-0"
        enter-to-class="opacity-100 max-h-96"
        leave-active-class="transition duration-200"
        leave-from-class="opacity-100 max-h-96"
        leave-to-class="opacity-0 max-h-0"
      >
        <div v-if="mobileMenuOpen" class="lg:hidden border-t border-gray-200 py-4">
          <nav class="space-y-4">
            <router-link
              to="/"
              @click="mobileMenuOpen = false"
              class="block w-full text-left text-gray-900 py-2"
            >
              Home
            </router-link>

            <div class="space-y-2">
              <div class="text-sm text-gray-500 tracking-wide">MEN</div>
              <button
                @click="handleProductNavigation('men'); mobileMenuOpen = false"
                class="block w-full text-left text-gray-700 py-2 pl-4"
              >
                All Men's
              </button>
            </div>

            <div class="space-y-2">
              <div class="text-sm text-gray-500 tracking-wide">WOMEN</div>
              <button
                @click="handleProductNavigation('women'); mobileMenuOpen = false"
                class="block w-full text-left text-gray-700 py-2 pl-4"
              >
                All Women's
              </button>
            </div>

            <router-link
              to="/signin"
              @click="mobileMenuOpen = false"
              class="block w-full text-left text-gray-900 py-2 border-t border-gray-200 pt-4"
            >
              Sign In
            </router-link>
          </nav>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop'
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-vue-next'
import { categoryLabels, subCategoryLabels } from '@/data/products'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()

const mobileMenuOpen = ref(false)
const hoveredMenu = ref(null)
const hoveredGender = ref(null)
const hoveredCategory = ref(null)

const currentRoute = computed(() => route.name)
const wishlist = computed(() => shopStore.wishlist)
const cartCount = computed(() => shopStore.getCartCount)

const menuStructure = {
  men: {
    tops: ['tshirt', 'shirt', 'sweater', 'jacket'],
    bottoms: ['jeans', 'trousers'],
    shoes: ['sneakers', 'formal-shoes'],
    accessories: ['bags', 'belts'],
  },
  women: {
    tops: ['tshirt', 'shirt', 'sweater', 'jacket'],
    bottoms: ['jeans', 'trousers'],
    shoes: ['sneakers', 'formal-shoes'],
    accessories: ['bags', 'belts'],
  },
}

const resetHover = () => {
  hoveredMenu.value = null
  hoveredGender.value = null
  hoveredCategory.value = null
}

const handleProductNavigation = (gender, category, subCategory) => {
  const query = {}
  if (gender) query.gender = gender
  if (category) query.category = category
  if (subCategory) query.subCategory = subCategory

  router.push({
    name: 'products',
    query
  })
  
  resetHover()
  mobileMenuOpen.value = false
}
</script>