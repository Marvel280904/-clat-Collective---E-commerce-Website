<template>
  <div
    :class="cn(
      'bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
      className
    )"
    :data-orientation="orientation"
    v-bind="$attrs"
  />
</template>

<script setup>
import { cn } from '@/lib/utils'

defineProps({
  className: String,
  orientation: {
    type: String,
    default: 'horizontal'
  }
})
</script>