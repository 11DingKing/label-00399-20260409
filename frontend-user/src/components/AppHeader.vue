<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import WalletButton from './WalletButton.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { t } = useI18n()
const route = useRoute()
const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-dark-800/50 bg-dark-950/80 backdrop-blur-xl">
    <div class="container flex-between h-14 md:h-16">
      <!-- Logo -->
      <div class="flex items-center gap-4 md:gap-10">
        <router-link 
          to="/" 
          class="flex items-center gap-2 group"
          @click="closeMobileMenu"
        >
          <div class="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-br from-primary-400 to-accent-400 rounded-lg md:rounded-xl flex-center">
            <div class="i-carbon-cube text-base md:text-lg text-dark-950"></div>
          </div>
          <span class="text-lg md:text-xl font-bold text-white">
            Web3
          </span>
        </router-link>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-1">
          <router-link
            to="/"
            class="px-4 py-2 text-sm font-medium transition-colors min-w-[60px] text-center"
            :class="route.path === '/' ? 'text-white' : 'text-dark-400 hover:text-white'"
          >
            {{ t('nav.home') }}
          </router-link>
          <router-link
            to="/wallet"
            class="px-4 py-2 text-sm font-medium transition-colors min-w-[60px] text-center"
            :class="route.path === '/wallet' ? 'text-white' : 'text-dark-400 hover:text-white'"
          >
            {{ t('nav.wallet') }}
          </router-link>
        </nav>
      </div>

      <!-- Right side -->
      <div class="flex items-center gap-2 md:gap-3">
        <LanguageSwitcher />
        <WalletButton class="hidden sm:flex" />
        
        <!-- Mobile menu button -->
        <button
          @click="toggleMobileMenu"
          class="md:hidden p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <div :class="isMobileMenuOpen ? 'i-carbon-close' : 'i-carbon-menu'" class="text-xl"></div>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div 
        v-if="isMobileMenuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-dark-900/95 backdrop-blur-xl border-b border-dark-800"
      >
        <nav class="container py-3 flex flex-col gap-1">
          <router-link
            to="/"
            @click="closeMobileMenu"
            class="px-4 py-3 rounded-lg text-sm font-medium transition-colors"
            :class="route.path === '/' ? 'text-white bg-dark-800' : 'text-dark-400 hover:text-white hover:bg-dark-800'"
          >
            {{ t('nav.home') }}
          </router-link>
          <router-link
            to="/wallet"
            @click="closeMobileMenu"
            class="px-4 py-3 rounded-lg text-sm font-medium transition-colors"
            :class="route.path === '/wallet' ? 'text-white bg-dark-800' : 'text-dark-400 hover:text-white hover:bg-dark-800'"
          >
            {{ t('nav.wallet') }}
          </router-link>
          <div class="pt-3 mt-2 border-t border-dark-800">
            <WalletButton class="w-full justify-center" @click="closeMobileMenu" />
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
