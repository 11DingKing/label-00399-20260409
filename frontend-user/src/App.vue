<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import Toast from '@/components/Toast.vue'
</script>

<template>
  <div class="min-h-screen bg-dark-950 text-white">
    <!-- Global background effects -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[100px]"></div>
    </div>
    
    <div class="relative z-10">
      <AppHeader />
      <main class="container">
        <router-view v-slot="{ Component }">
          <Transition
            mode="out-in"
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 translate-y-4"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-4"
          >
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>
    </div>
    <Toast />
  </div>
</template>
