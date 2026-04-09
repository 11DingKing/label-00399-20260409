<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useWalletStore } from '@/stores/wallet'
import { useToast } from '@/composables/useToast'
import { ref, onMounted } from 'vue'

const { t } = useI18n()
const wallet = useWalletStore()
const toast = useToast()
const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})

async function handleConnect() {
  const success = await wallet.connect()
  if (success) {
    toast.success(t('common.success'), t('wallet.connected'))
  } else if (wallet.error) {
    toast.error(t('common.error'), wallet.error)
  }
}

function handleFeatureClick(feature: string) {
  toast.info(t(`home.features.${feature}`), t(`home.features.${feature}Desc`))
}

function showComingSoon() {
  toast.info(t('common.comingSoon'), t('home.docsComingSoon'))
}

function handleStatsClick(type: string) {
  toast.info(t(`toast.stats${type}`), t(`toast.stats${type}Desc`))
}
</script>

<template>
  <div class="min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)]">
    <!-- Hero Section -->
    <section class="relative pt-10 md:pt-20 pb-16 md:pb-32 px-4 md:px-0">
      <!-- Hero glow effect -->
      <div class="absolute top-10 md:top-20 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[200px] md:h-[400px] bg-gradient-to-b from-primary-500/20 via-accent-500/10 to-transparent rounded-full blur-[60px] md:blur-[100px] pointer-events-none"></div>
      
      <div 
        class="relative max-w-4xl mx-auto text-center transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      >
        <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
          {{ t('home.heroTitle1') }}
          <br>
          <span class="text-gradient">{{ t('home.heroTitle2') }}</span>
        </h1>
        
        <p class="text-base md:text-lg lg:text-xl text-dark-400 max-w-2xl mx-auto mb-8 md:mb-10 leading-relaxed px-4 md:px-0">
          {{ t('home.subtitle') }}
        </p>

        <div class="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4 md:px-0">
          <button
            v-if="!wallet.isConnected"
            @click="handleConnect"
            :disabled="wallet.isConnecting"
            class="w-full sm:w-auto group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            <div v-if="wallet.isConnecting" class="i-carbon-rotate-360 animate-spin"></div>
            <div v-else class="i-carbon-wallet"></div>
            {{ wallet.isConnecting ? t('common.loading') : t('common.connect') }}
          </button>

          <div v-else class="flex items-center gap-3 px-4 md:px-6 py-2.5 md:py-3 bg-dark-800/50 border border-primary-500/30 rounded-xl">
            <span class="w-2 h-2 md:w-2.5 md:h-2.5 bg-primary-400 rounded-full animate-pulse"></span>
            <span class="text-primary-400 font-medium text-sm md:text-base">{{ t('common.connected') }}</span>
            <span class="font-mono text-dark-300 text-sm">{{ wallet.shortAddress }}</span>
          </div>

          <button
            @click="showComingSoon"
            class="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 border border-dark-700 text-dark-300 font-semibold rounded-xl hover:border-dark-500 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
          >
            <div class="i-carbon-document"></div>
            {{ t('home.learnMore') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-12 md:py-20 px-4 md:px-0">
      <div 
        class="text-center mb-10 md:mb-16 transition-all duration-700 delay-100"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      >
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
          {{ t('home.featuresTitle1') }} <span class="text-gradient">{{ t('home.featuresTitle2') }}</span>
        </h2>
        <p class="text-dark-400 max-w-xl mx-auto text-sm md:text-base px-4 md:px-0">{{ t('home.featuresSubtitle') }}</p>
      </div>

      <div 
        class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 transition-all duration-700 delay-200"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      >
        <!-- Secure Card -->
        <div 
          @click="handleFeatureClick('secure')"
          class="group card-dark p-6 md:p-8 hover:border-primary-500/30 transition-all duration-300 cursor-pointer active:scale-[0.98]"
        >
          <div class="w-12 h-12 md:w-14 md:h-14 mb-4 md:mb-6 bg-gradient-to-br from-primary-500/20 to-primary-500/5 rounded-xl flex-center border border-primary-500/20 group-hover:border-primary-500/40 transition-colors">
            <div class="i-carbon-security text-xl md:text-2xl text-primary-400"></div>
          </div>
          <h3 class="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">
            {{ t('home.features.secure') }}
          </h3>
          <p class="text-dark-400 leading-relaxed text-sm">
            {{ t('home.features.secureDesc') }}
          </p>
        </div>

        <!-- Fast Card - Featured -->
        <div 
          @click="handleFeatureClick('fast')"
          class="group relative p-6 md:p-8 rounded-2xl cursor-pointer overflow-hidden active:scale-[0.98]"
        >
          <!-- Gradient background -->
          <div class="absolute inset-0 bg-gradient-to-b from-primary-500/20 via-accent-500/10 to-dark-900/50 rounded-2xl"></div>
          <div class="absolute inset-[1px] bg-dark-900/90 rounded-2xl"></div>
          
          <div class="relative">
            <div class="inline-block px-2.5 md:px-3 py-1 mb-3 md:mb-4 text-xs font-medium text-primary-400 bg-primary-500/10 rounded-full border border-primary-500/20">
              {{ t('home.popular') }}
            </div>
            <div class="w-12 h-12 md:w-14 md:h-14 mb-4 md:mb-6 bg-gradient-to-br from-primary-500/30 to-accent-500/20 rounded-xl flex-center border border-primary-500/30">
              <div class="i-carbon-flash text-xl md:text-2xl text-primary-400"></div>
            </div>
            <h3 class="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">
              {{ t('home.features.fast') }}
            </h3>
            <p class="text-dark-400 leading-relaxed text-sm">
              {{ t('home.features.fastDesc') }}
            </p>
          </div>
        </div>

        <!-- Decentralized Card -->
        <div 
          @click="handleFeatureClick('decentralized')"
          class="group card-dark p-6 md:p-8 hover:border-accent-500/30 transition-all duration-300 cursor-pointer active:scale-[0.98]"
        >
          <div class="w-12 h-12 md:w-14 md:h-14 mb-4 md:mb-6 bg-gradient-to-br from-accent-500/20 to-accent-500/5 rounded-xl flex-center border border-accent-500/20 group-hover:border-accent-500/40 transition-colors">
            <div class="i-carbon-network-3 text-xl md:text-2xl text-accent-400"></div>
          </div>
          <h3 class="text-lg md:text-xl font-semibold text-white mb-2 md:mb-3">
            {{ t('home.features.decentralized') }}
          </h3>
          <p class="text-dark-400 leading-relaxed text-sm">
            {{ t('home.features.decentralizedDesc') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section 
      class="py-12 md:py-20 px-4 md:px-0 transition-all duration-700 delay-300"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <div class="card-dark p-6 md:p-10 lg:p-14">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
          <div class="text-center group cursor-pointer active:scale-95 transition-transform" @click="handleStatsClick('Users')">
            <div class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-1 md:mb-2 group-hover:scale-105 transition-transform">10K+</div>
            <div class="text-dark-500 text-xs md:text-sm">{{ t('home.stats.users') }}</div>
          </div>
          <div class="text-center group cursor-pointer active:scale-95 transition-transform" @click="handleStatsClick('Tx')">
            <div class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-1 md:mb-2 group-hover:scale-105 transition-transform">50K+</div>
            <div class="text-dark-500 text-xs md:text-sm">{{ t('home.stats.transactions') }}</div>
          </div>
          <div class="text-center group cursor-pointer active:scale-95 transition-transform" @click="handleStatsClick('Networks')">
            <div class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-1 md:mb-2 group-hover:scale-105 transition-transform">15+</div>
            <div class="text-dark-500 text-xs md:text-sm">{{ t('home.stats.networks') }}</div>
          </div>
          <div class="text-center group cursor-pointer active:scale-95 transition-transform" @click="handleStatsClick('Uptime')">
            <div class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-1 md:mb-2 group-hover:scale-105 transition-transform">99.9%</div>
            <div class="text-dark-500 text-xs md:text-sm">{{ t('home.stats.uptime') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-12 md:py-20 text-center px-4 md:px-0">
      <div class="max-w-2xl mx-auto">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">{{ t('home.ctaTitle') }}</h2>
        <p class="text-dark-400 mb-6 md:mb-8 text-sm md:text-base">{{ t('home.ctaSubtitle') }}</p>
        <button
          v-if="!wallet.isConnected"
          @click="handleConnect"
          :disabled="wallet.isConnecting"
          class="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all duration-200"
        >
          {{ t('home.getStarted') }}
        </button>
        <router-link
          v-else
          to="/wallet"
          class="inline-flex w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all duration-200 justify-center"
        >
          {{ t('home.goToWallet') }}
        </router-link>
      </div>
    </section>
  </div>
</template>
