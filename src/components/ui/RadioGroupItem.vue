<template>
  <button
    type="button"
    role="radio"
    :class="cn(
      'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
      className
    )"
    v-bind="$attrs"
    @click="$emit('update:modelValue', value)"
  >
    <div v-if="modelValue === value" class="relative flex items-center justify-center">
      <CircleIcon class="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  </button>
</template>

<script setup>
import { CircleIcon } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineProps({
  className: String,
  value: String,
  modelValue: String
})

defineEmits(['update:modelValue'])
</script>