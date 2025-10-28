import './assets/style.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// Import pages
import HomePage from './pages/HomePage.vue'
import ProductsPage from './pages/ProductsPage.vue'
import ProductDetailPage from './pages/ProductDetailPage.vue'
import CartPage from './pages/CartPage.vue'
import WishlistPage from './pages/WishlistPage.vue'
import AuthPages from './pages/AuthPages.vue'
import CheckoutPage from './pages/CheckoutPage.vue'

// Router configuration
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/products', name: 'products', component: ProductsPage },
    { path: '/products/:productId', name: 'product-detail', component: ProductDetailPage },
    { path: '/cart', name: 'cart', component: CartPage },
    { path: '/wishlist', name: 'wishlist', component: WishlistPage },
    { path: '/signin', name: 'signin', component: AuthPages, props: { mode: 'signin' } },
    { path: '/signup', name: 'signup', component: AuthPages, props: { mode: 'signup' } },
    { path: '/checkout', name: 'checkout', component: CheckoutPage }
  ]
})

// Create app
const app = createApp(App)
const pinia = createPinia()

// Use plugins
app.use(pinia)
app.use(router)

// Mount app
app.mount('#app')