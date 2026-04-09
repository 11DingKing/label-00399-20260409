<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWalletStore } from '@/stores/wallet'
import { useClipboard } from '@vueuse/core'
import { useToast } from '@/composables/useToast'

const { t } = useI18n()
const wallet = useWalletStore()
const toast = useToast()
const { copy } = useClipboard()
const isVisible = ref(false)
const isRefreshing = ref(false)

const ethPrice = computed(() => {
  const price = wallet.ethPrice
  return (price !== null && price !== undefined && price > 0) ? price : 2500
})

const formattedBalance = computed(() => {
  const balanceNum = parseFloat(wallet.balance)
  return Number.isFinite(balanceNum) ? balanceNum.toFixed(4) : '0.0000'
})

const usdBalance = computed(() => {
  const balanceNum = parseFloat(wallet.balance)
  const validBalance = Number.isFinite(balanceNum) ? balanceNum : 0
  return (validBalance * ethPrice.value).toFixed(2)
})

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})

async function copyAddress() {
  if (wallet.address) {
    await copy(wallet.address)
    toast.success(t('common.copied'), t('wallet.addressCopied'))
  }
}

async function refreshBalance() {
  isRefreshing.value = true
  await wallet.updateBalance()
  setTimeout(() => {
    isRefreshing.value = false
    toast.success(t('common.success'), t('wallet.balanceUpdated'))
  }, 500)
}

async function handleConnect() {
  const success = await wallet.connect()
  if (success) {
    toast.success(t('common.success'), t('wallet.connected'))
  } else if (wallet.error) {
    toast.error(t('common.error'), wallet.error)
  }
}

async function handleDisconnect() {
  await wallet.disconnect()
  toast.info(t('common.disconnect'), t('wallet.disconnected'))
}

function handleSend() {
  toast.info(t('common.comingSoon'), t('wallet.sendComingSoon'))
}

function handleReceive() {
  toast.info(t('common.comingSoon'), t('wallet.receiveComingSoon'))
}
</script>

<template>
  <div 
    class="max-w-2xl mx-auto py-6 md:py-12 px-4 md:px-0 transition-all duration-700"
    :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
  >
    <!-- Page Header -->
    <div class="mb-6 md:mb-10">
      <h1 class="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">
        {{ t('wallet.title') }}
      </h1>
      <p class="text-dark-400 text-sm md:text-base">{{ t('wallet.subtitle') }}</p>
    </div>

    <!-- Connected State -->
    <div v-if="wallet.isConnected" class="space-y-3 md:space-y-4">
      <!-- Address Card -->
      <div class="card-dark p-4 md:p-6 hover:border-primary-500/30 transition-all duration-300">
        <div class="flex items-center justify-between mb-3 md:mb-4">
          <div class="flex items-center gap-2 md:gap-3">
            <div class="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary-500/20 to-primary-500/5 rounded-lg md:rounded-xl flex-center border border-primary-500/20">
              <div class="i-carbon-wallet text-base md:text-lg text-primary-400"></div>
            </div>
            <span class="text-dark-400 font-medium text-sm md:text-base">{{ t('wallet.address') }}</span>
          </div>
          <button
            @click="copyAddress"
            class="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors"
          >
            <div class="i-carbon-copy"></div>
            <span class="hidden sm:inline">{{ t('common.copy') }}</span>
          </button>
        </div>
        <p class="font-mono text-xs md:text-sm bg-dark-800/50 rounded-lg md:rounded-xl p-3 md:p-4 break-all text-dark-300 border border-dark-700/50">
          {{ wallet.address }}
        </p>
      </div>

      <!-- Balance Card -->
      <div class="card-dark p-4 md:p-6 hover:border-accent-500/30 transition-all duration-300">
        <div class="flex items-center justify-between mb-3 md:mb-4">
          <div class="flex items-center gap-2 md:gap-3">
            <div class="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-accent-500/20 to-accent-500/5 rounded-lg md:rounded-xl flex-center border border-accent-500/20">
              <div class="i-carbon-currency-dollar text-base md:text-lg text-accent-400"></div>
            </div>
            <span class="text-dark-400 font-medium text-sm md:text-base">{{ t('wallet.balance') }}</span>
          </div>
          <button
            @click="refreshBalance"
            :disabled="isRefreshing"
            class="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm text-accent-400 hover:bg-accent-500/10 rounded-lg transition-colors disabled:opacity-50"
          >
            <div class="i-carbon-renew" :class="{ 'animate-spin': isRefreshing }"></div>
            <span class="hidden sm:inline">{{ t('common.refresh') }}</span>
          </button>
        </div>
        <div class="flex items-baseline gap-2 md:gap-3">
          <span class="text-3xl md:text-4xl font-bold text-gradient">
            {{ formattedBalance }}
          </span>
          <span class="text-lg md:text-xl text-dark-500 font-medium">ETH</span>
        </div>
        <div class="mt-1 md:mt-2 text-xs md:text-sm text-dark-500">
          ≈ ${{ usdBalance }} USD
        </div>
      </div>

      <!-- Network Card -->
      <div class="card-dark p-4 md:p-6 hover:border-dark-600 transition-all duration-300">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2 md:gap-3">
            <div class="w-8 h-8 md:w-10 md:h-10 bg-dark-800 rounded-lg md:rounded-xl flex-center border border-dark-700">
              <div class="i-carbon-network-3 text-base md:text-lg text-dark-400"></div>
            </div>
            <span class="text-dark-400 font-medium text-sm md:text-base">{{ t('wallet.network') }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            <span class="font-medium text-white text-sm md:text-base">{{ wallet.networkName }}</span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="grid grid-cols-2 gap-3 md:gap-4 pt-2 md:pt-4">
        <button
          @click="handleSend"
          class="flex items-center justify-center gap-2 px-4 md:px-6 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all duration-200 text-sm md:text-base active:scale-[0.98]"
        >
          <div class="i-carbon-send-alt"></div>
          {{ t('wallet.send') }}
        </button>
        <button
          @click="handleReceive"
          class="flex items-center justify-center gap-2 px-4 md:px-6 py-3 md:py-4 border border-dark-700 text-dark-300 font-semibold rounded-xl hover:border-dark-500 hover:text-white transition-all duration-200 text-sm md:text-base active:scale-[0.98]"
        >
          <div class="i-carbon-download"></div>
          {{ t('wallet.receive') }}
        </button>
      </div>

      <!-- Disconnect Button -->
      <button
        @click="handleDisconnect"
        class="w-full mt-2 md:mt-4 flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 text-dark-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors font-medium text-sm md:text-base"
      >
        <div class="i-carbon-logout"></div>
        {{ t('common.disconnect') }}
      </button>
    </div>

    <!-- Not Connected State -->
    <div v-else class="text-center py-12 md:py-20">
      <div class="relative inline-block mb-6 md:mb-8">
        <div class="w-24 h-24 md:w-32 md:h-32 bg-dark-800/50 rounded-2xl md:rounded-3xl flex-center border border-dark-700/50">
          <div class="i-carbon-wallet text-5xl md:text-6xl text-dark-600"></div>
        </div>
        <div class="absolute -bottom-1.5 -right-1.5 md:-bottom-2 md:-right-2 w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg md:rounded-xl flex-center">
          <div class="i-carbon-add text-xl md:text-2xl text-dark-950"></div>
        </div>
      </div>
      
      <h2 class="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
        {{ t('wallet.notConnected') }}
      </h2>
      <p class="text-dark-400 mb-6 md:mb-8 max-w-md mx-auto text-sm md:text-base px-4">
        {{ t('wallet.connectPrompt') }}
      </p>
      
      <button
        @click="handleConnect"
        :disabled="wallet.isConnecting"
        class="w-full sm:w-auto inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all duration-200 disabled:opacity-70"
      >
        <div v-if="wallet.isConnecting" class="i-carbon-rotate-360 animate-spin text-lg md:text-xl"></div>
        <div v-else class="i-carbon-wallet text-lg md:text-xl"></div>
        {{ wallet.isConnecting ? t('common.loading') : t('common.connect') }}
      </button>

      <!-- MetaMask hint -->
      <div class="mt-6 md:mt-8 flex items-center justify-center gap-2 text-xs md:text-sm text-dark-500">
        <div class="i-carbon-information"></div>
        <span>{{ t('wallet.metamaskRequired') }}</span>
      </div>
    </div>
  </div>
</template>
