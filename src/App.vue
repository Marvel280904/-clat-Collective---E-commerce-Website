<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header - hide on auth pages -->
    <Header v-if="!isAuthPage" />

    <!-- Main Content -->
    <main class="flex-1">
      <router-view />
    </main>

    <!-- Footer - hide on auth pages -->
    <Footer v-if="!isAuthPage" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

const route = useRoute()
const isAuthPage = computed(() => 
  route.name === 'signin' || route.name === 'signup'
)
</script>