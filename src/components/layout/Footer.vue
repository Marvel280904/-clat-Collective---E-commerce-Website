<template>
  <footer class="bg-gray-50 border-t border-gray-200 mt-20">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <!-- Brand -->
        <div>
          <div class="text-xl tracking-tight mb-4">
            <span class="text-gray-900">Éclat</span>
            <span class="text-gray-400">Collective</span>
          </div>
          <p class="text-sm text-gray-600 leading-relaxed">
            Curating timeless fashion pieces for the modern individual. Quality, style, and sophistication in every collection.
          </p>
        </div>

        <!-- Shop -->
        <div>
          <h3 class="text-sm tracking-wide text-gray-900 mb-4">SHOP</h3>
          <ul class="space-y-2">
            <li>
              <router-link to="/products" class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                New Arrivals
              </router-link>
            </li>
            <li>
              <router-link to="/products" class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Best Sellers
              </router-link>
            </li>
            <li>
              <router-link to="/products" class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Men's Collection
              </router-link>
            </li>
            <li>
              <router-link to="/products" class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Women's Collection
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Customer Care -->
        <div>
          <h3 class="text-sm tracking-wide text-gray-900 mb-4">CUSTOMER CARE</h3>
          <ul class="space-y-2">
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Contact Us
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Shipping & Returns
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Size Guide
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                FAQ
              </button>
            </li>
          </ul>
        </div>

        <!-- About -->
        <div>
          <h3 class="text-sm tracking-wide text-gray-900 mb-4">ABOUT</h3>
          <ul class="space-y-2">
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Our Story
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Sustainability
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Careers
              </button>
            </li>
            <li>
              <button class="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Social & Copyright -->
      <div class="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p class="text-sm text-gray-600">
          © 2025 Éclat Collective. All rights reserved.
        </p>

        <div class="flex items-center space-x-6">
          <button class="text-gray-600 hover:text-gray-900 transition-colors">
            <Facebook size="20" />
          </button>
          <button class="text-gray-600 hover:text-gray-900 transition-colors">
            <Instagram size="20" />
          </button>
          <button class="text-gray-600 hover:text-gray-900 transition-colors">
            <Twitter size="20" />
          </button>
          <button class="text-gray-600 hover:text-gray-900 transition-colors">
            <Mail size="20" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Facebook, Instagram, Twitter, Mail } from 'lucide-vue-next'
</script>