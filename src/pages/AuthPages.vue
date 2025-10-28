<template>
  <div class="min-h-screen bg-white">
    <div class="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      <!-- Left side - Image -->
      <div class="hidden lg:block relative overflow-hidden bg-gray-100">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1680690395101-1b2a56c0ac21?w=1200"
          alt="Fashion"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center text-white px-8">
            <h2 class="text-4xl mb-4">Welcome to Éclat Collective</h2>
            <p class="text-lg text-white/90">Timeless elegance, curated for you</p>
          </div>
        </div>
      </div>

      <!-- Right side - Form -->
      <div class="flex items-center justify-center p-8">
        <div class="w-full max-w-md">
          <!-- Logo -->
          <div class="text-center mb-8">
            <button @click="handleNavigate('home')" class="inline-block">
              <div class="text-2xl tracking-tight">
                <span class="text-gray-900">Éclat</span>
                <span class="text-gray-400">Collective</span>
              </div>
            </button>
          </div>

          <div class="mb-8">
            <h1 class="text-2xl text-gray-900 mb-2">
              {{ internalMode === 'signin' ? 'Welcome Back' : 'Create Account' }}
            </h1>
            <p class="text-gray-600">
              {{ internalMode === 'signin' ? 'Sign in to your account to continue' : 'Join us and start shopping' }}
            </p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div v-if="internalMode === 'signup'">
              <Label for="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                v-model="formData.name"
                required
                class="mt-1"
              />
            </div>

            <div>
              <Label for="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                v-model="formData.email"
                required
                class="mt-1"
              />
            </div>

            <div>
              <Label for="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                v-model="formData.password"
                required
                autocomplete="off"
                class="mt-1"
              />
            </div>

            <div v-if="internalMode === 'signup'">
              <Label for="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                v-model="formData.confirmPassword"
                required
                autocomplete="off"
                class="mt-1"
              />
            </div>

            <div v-if="internalMode === 'signin'" class="flex items-center justify-between">
              <label class="flex items-center gap-2">
                <input type="checkbox" class="rounded border-gray-300" />
                <span class="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" class="text-sm text-gray-900 hover:text-gray-600">
                Forgot password?
              </button>
            </div>

            <Button type="submit" size="lg" class="w-full bg-gray-900 hover:bg-gray-800">
              {{ internalMode === 'signin' ? 'Sign In' : 'Create Account' }}
            </Button>

            <div class="text-center">
              <p class="text-sm text-gray-600">
                {{ internalMode === 'signin' ? "Don't have an account? " : 'Already have an account? ' }}
                <button
                  type="button"
                  @click="toggleMode"
                  class="text-gray-900 hover:text-gray-600 underline"
                >
                  {{ internalMode === 'signin' ? 'Sign Up' : 'Sign In' }}
                </button>
              </p>
            </div>
          </form>

          <p v-if="internalMode === 'signup'" class="text-xs text-gray-500 text-center mt-6">
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ImageWithFallback from '@/components/figma/ImageWithFallback.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Label from '@/components/ui/Label.vue'

const props = defineProps({
  mode: {
    type: String,
    default: 'signin'
  }
})

const router = useRouter()

// Internal state untuk mode
const internalMode = ref(props.mode)

// Reset form data ketika mode berubah
const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

// Fungsi untuk toggle mode
const toggleMode = () => {
  internalMode.value = internalMode.value === 'signin' ? 'signup' : 'signin'
  // Reset form data ketika mode berubah
  formData.value = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  }
}

const handleSubmit = () => {
  // This is UI only - no actual authentication
  alert(`${internalMode.value === 'signin' ? 'Sign In' : 'Sign Up'} form submitted (UI only)`)
  router.push({ name: 'home' })
}

const handleNavigate = (page) => {
  router.push({ name: page })
}

// Watch untuk prop mode changes (jika diperlukan)
watch(() => props.mode, (newMode) => {
  internalMode.value = newMode
})
</script>