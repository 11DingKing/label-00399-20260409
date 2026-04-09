import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { BrowserProvider, formatEther } from 'ethers'

export const useWalletStore = defineStore('wallet', () => {
  const address = ref<string | null>(null)
  const balance = ref<string>('0')
  const chainId = ref<number | null>(null)
  const isConnecting = ref(false)
  const error = ref<string | null>(null)
  const ethPrice = ref<number | null>(null)

  const isConnected = computed(() => !!address.value)
  const shortAddress = computed(() => {
    if (!address.value) return ''
    return `${address.value.slice(0, 6)}...${address.value.slice(-4)}`
  })

  const networkName = computed(() => {
    const networks: Record<number, string> = {
      1: 'Ethereum Mainnet',
      5: 'Goerli Testnet',
      11155111: 'Sepolia Testnet',
      137: 'Polygon Mainnet',
      80001: 'Mumbai Testnet',
      56: 'BSC Mainnet',
      97: 'BSC Testnet',
    }
    return chainId.value ? networks[chainId.value] || `Chain ID: ${chainId.value}` : ''
  })

  async function connect() {
    if (!window.ethereum?.isMetaMask) {
      error.value = 'MetaMask not installed'
      return false
    }

    isConnecting.value = true
    error.value = null

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      }) as string[]

      if (accounts.length > 0) {
        address.value = accounts[0]
        await updateBalance()
        await updateChainId()
        setupListeners()
        return true
      }
    } catch (e: unknown) {
      error.value = (e as Error).message || 'Connection failed'
    } finally {
      isConnecting.value = false
    }
    return false
  }

  async function disconnect() {
    address.value = null
    balance.value = '0'
    chainId.value = null
    error.value = null
  }

  async function updateBalance() {
    if (!address.value || !window.ethereum) return

    try {
      const provider = new BrowserProvider(window.ethereum)
      const bal = await provider.getBalance(address.value)
      balance.value = formatEther(bal)
    } catch (e) {
      console.error('Failed to get balance:', e)
    }
  }

  async function updateChainId() {
    if (!window.ethereum) return

    try {
      const id = await window.ethereum.request({ method: 'eth_chainId' }) as string
      chainId.value = parseInt(id, 16)
    } catch (e) {
      console.error('Failed to get chain ID:', e)
    }
  }

  function setupListeners() {
    if (!window.ethereum) return

    window.ethereum.on('accountsChanged', (accounts: unknown) => {
      const accs = accounts as string[]
      if (accs.length === 0) {
        disconnect()
      } else {
        address.value = accs[0]
        updateBalance()
      }
    })

    window.ethereum.on('chainChanged', () => {
      updateChainId()
      updateBalance()
    })
  }

  return {
    address,
    balance,
    chainId,
    isConnecting,
    error,
    ethPrice,
    isConnected,
    shortAddress,
    networkName,
    connect,
    disconnect,
    updateBalance,
  }
})
