import { ref } from 'vue'

export interface Toast {
  id: number
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration: number
}

const toasts = ref<Toast[]>([])
let toastId = 0

export function useToast() {
  function addToast(options: Omit<Toast, 'id'>) {
    const id = ++toastId
    const toast: Toast = { id, ...options }
    toasts.value.push(toast)

    setTimeout(() => {
      removeToast(id)
    }, options.duration)

    return id
  }

  function removeToast(id: number) {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  function success(title: string, message?: string, duration = 3000) {
    return addToast({ type: 'success', title, message, duration })
  }

  function error(title: string, message?: string, duration = 4000) {
    return addToast({ type: 'error', title, message, duration })
  }

  function warning(title: string, message?: string, duration = 3500) {
    return addToast({ type: 'warning', title, message, duration })
  }

  function info(title: string, message?: string, duration = 3000) {
    return addToast({ type: 'info', title, message, duration })
  }

  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  }
}
