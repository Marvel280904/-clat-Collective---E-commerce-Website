<template>
  <img
    :src="src"
    :alt="alt"
    :class="className"
    @error="handleError"
  />
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  src: String,
  alt: String,
  className: String
})

const imageSrc = ref(props.src)

const handleError = () => {
  // Fallback image or placeholder
  imageSrc.value = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjgwMCIgdmlld0JveD0iMCAwIDgwMCA4MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiBmaWxsPSIjRjNGNEY1Ii8+CjxwYXRoIGQ9Ik00MDAgNDUwQzQyNC44NTMgNDUwIDQ0NSA0MjkuODUzIDQ0NSA0MDVDNDQ1IDM4MC4xNDcgNDI0Ljg1MyAzNjAgNDAwIDM2MEMzNzUuMTQ3IDM2MCAzNTUgMzgwLjE0NyAzNTUgNDA1QzM1NSA0MjkuODUzIDM3NS4xNDcgNDUwIDQwMCA0NTBaIiBmaWxsPSIjOTRBM0I4Ii8+CjxwYXRoIGQ9Ik0zMjUgNTUwQzMyNSA1MzEuMjE2IDM0MC4yMTYgNTE1IDM1OSA1MTVINDQxQzQ1OS43ODQgNTE1IDQ3NSA1MzEuMjE2IDQ3NSA1NTBWNTg1SDMyNVY1NTBaIiBmaWxsPSIjOTRBM0I4Ii8+Cjwvc3ZnPgo='
}
</script>