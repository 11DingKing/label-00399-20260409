<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useWalletStore } from '@/stores/wallet'
import { useToast } from '@/composables/useToast'

const { t } = useI18n()
const wallet = useWalletStore()
const toast = useToast()

async function handleClick() {
  if (wallet.isConnected) {
    await wallet.disconnect()
    toast.info(t('common.disconnect'), t('wallet.disconnected'))
  } else {
    const success = await wallet.connect()
    if (success) {
      toast.success(t('common.success'), t('wallet.connected'))
    } else if (wallet.error) {
      toast.error(t('common.error'), wallet.error)
    }
  }
}
</script>

<template>
  <button
    @click="handleClick"
    :disabled="wallet.isConnecting"
    class="flex items-center justify-center gap-2 px-3 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl text-sm font-medium transition-all duration-200"
    :class="[
      wallet.isConnected
        ? 'bg-dark-800 text-primary-400 border border-primary-500/30 hover:border-primary-500/50'
        : 'bg-gradient-to-r from-primary-500 to-accent-500 text-dark-950 hover:opacity-90'
    ]"
  >
    <template v-if="wallet.isConnecting">
      <div class="i-carbon-rotate-360 animate-spin"></div>
      <span class="hidden sm:inline">{{ t('common.loading') }}</span>
    </template>
    <template v-else-if="wallet.isConnected">
      <span class="relative flex h-2 w-2">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-primary-400"></span>
      </span>
      <span class="font-mono text-xs md:text-sm">{{ wallet.shortAddress }}</span>
    </template>
    <template v-else>
      <span>{{ t('common.connect') }}</span>
    </template>
  </button>
</template>
