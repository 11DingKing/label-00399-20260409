<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { toasts, removeToast } = useToast()

const iconMap: Record<string, string> = {
  success: 'i-carbon-checkmark-filled',
  error: 'i-carbon-close-filled',
  warning: 'i-carbon-warning-filled',
  info: 'i-carbon-information-filled',
}

const colorMap: Record<string, string> = {
  success: 'bg-emerald-500',
  error: 'bg-red-500',
  warning: 'bg-amber-500',
  info: 'bg-primary-500',
}

const borderColorMap: Record<string, string> = {
  success: 'border-emerald-500/30',
  error: 'border-red-500/30',
  warning: 'border-amber-500/30',
  info: 'border-primary-500/30',
}
</script>

<template>
  <Teleport to="body">
    <div class="fixed top-2 right-2 md:top-4 md:right-4 z-[9999] flex flex-col gap-2 md:gap-3 pointer-events-none max-w-[calc(100vw-1rem)] md:max-w-md">
      <TransitionGroup
        enter-active-class="transform transition-all duration-300 ease-out"
        enter-from-class="translate-x-full opacity-0"
        enter-to-class="translate-x-0 opacity-100"
        leave-active-class="transform transition-all duration-200 ease-in"
        leave-from-class="translate-x-0 opacity-100"
        leave-to-class="translate-x-full opacity-0"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'pointer-events-auto w-full md:min-w-80 bg-dark-900/95 backdrop-blur-xl rounded-lg md:rounded-xl border overflow-hidden',
            borderColorMap[toast.type]
          ]"
        >
          <div class="flex items-start gap-2.5 md:gap-3 p-3 md:p-4">
            <div
              :class="[
                'w-6 h-6 md:w-8 md:h-8 rounded-md md:rounded-lg flex-center flex-shrink-0',
                colorMap[toast.type]
              ]"
            >
              <div :class="[iconMap[toast.type], 'text-dark-950 text-sm md:text-lg']"></div>
            </div>
            <div class="flex-1 min-w-0 pt-0.5">
              <p class="font-medium text-white text-sm md:text-base truncate">{{ toast.title }}</p>
              <p v-if="toast.message" class="text-xs md:text-sm text-dark-400 mt-0.5 md:mt-1 line-clamp-2">{{ toast.message }}</p>
            </div>
            <button
              @click="removeToast(toast.id)"
              class="text-dark-500 hover:text-white transition-colors p-0.5 md:p-1 -mr-0.5 md:-mr-1 -mt-0.5 md:-mt-1 flex-shrink-0"
            >
              <div class="i-carbon-close text-base md:text-lg"></div>
            </button>
          </div>
          <div class="h-0.5 bg-dark-800">
            <div
              :class="[colorMap[toast.type], 'h-full animate-shrink']"
              :style="{ animationDuration: `${toast.duration}ms` }"
            ></div>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
