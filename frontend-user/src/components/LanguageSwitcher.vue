<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from '@/composables/useToast'

const { locale, t } = useI18n()
const toast = useToast()
const isOpen = ref(false)

const languages = [
  { code: 'zh-Hant', name: '繁體中文', short: '繁' },
  { code: 'en', name: 'English', short: 'EN' },
]

function selectLanguage(code: string) {
  locale.value = code
  localStorage.setItem('locale', code)
  isOpen.value = false
  const lang = languages.find(l => l.code === code)
  toast.success(t('common.success'), t('common.languageChanged', { lang: lang?.name }))
}

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!target.closest('.language-switcher')) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const currentLang = () => languages.find(l => l.code === locale.value)
</script>

<template>
  <div class="relative language-switcher">
    <button
      @click.stop="toggleDropdown"
      class="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-800 transition-all duration-200 border border-transparent hover:border-dark-700"
    >
      <div class="w-5 h-5 rounded bg-gradient-to-br from-primary-500 to-accent-500 flex-center text-xs font-bold text-dark-950">
        {{ currentLang()?.short }}
      </div>
      <span class="text-sm font-medium hidden md:inline w-16">{{ currentLang()?.name }}</span>
      <div 
        class="i-carbon-chevron-down text-xs transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      ></div>
    </button>

    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-2"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 -translate-y-2"
    >
      <div 
        v-if="isOpen"
        class="absolute top-full right-0 mt-1 w-40 md:w-44 bg-dark-900/95 backdrop-blur-xl rounded-xl border border-dark-700 overflow-hidden z-50 shadow-xl"
      >
        <div class="p-1">
          <button
            v-for="lang in languages"
            :key="lang.code"
            @click.stop="selectLanguage(lang.code)"
            class="w-full flex items-center gap-2.5 md:gap-3 px-2.5 md:px-3 py-2.5 rounded-lg text-left transition-all duration-150"
            :class="locale === lang.code 
              ? 'bg-gradient-to-r from-primary-500/20 to-accent-500/20 text-white' 
              : 'text-dark-400 hover:bg-dark-800 hover:text-white'"
          >
            <div 
              class="w-6 h-6 rounded-md flex-center text-xs font-bold flex-shrink-0"
              :class="locale === lang.code 
                ? 'bg-gradient-to-br from-primary-500 to-accent-500 text-dark-950' 
                : 'bg-dark-700 text-dark-400'"
            >
              {{ lang.short }}
            </div>
            <span class="text-sm font-medium flex-1">{{ lang.name }}</span>
            <div 
              v-if="locale === lang.code" 
              class="i-carbon-checkmark text-primary-400"
            ></div>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
