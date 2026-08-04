import { create } from 'zustand'

export type ToastVariant = 'success' | 'error'

export interface ToastItem {
  id: string
  message: string
  variant: ToastVariant
}

interface ToastState {
  toasts: ToastItem[]
  push: (message: string, variant: ToastVariant) => void
  dismiss: (id: string) => void
}

const toastDurationMs = 4000

const autoDismissTimers = new Map<string, number>()

/**
 * На самом деле, я бы предпочёл использовать уже готовое решение - react-hot-toast библиотеку. Однако, в задании было
 * сказано, чтобы для UI был использован zustand, поэтому решил пойти таким образом.
 */
export const useToastStore = create<ToastState>((set) => {
  const dismiss = (id: string) => {
    const timer = autoDismissTimers.get(id)

    if (timer !== undefined) {
      window.clearTimeout(timer)
      autoDismissTimers.delete(id)
    }

    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }))
  }

  return {
    toasts: [],
    push: (message, variant) => {
      const id = crypto.randomUUID()

      set((state) => ({
        toasts: [...state.toasts, { id, message, variant }],
      }))

      autoDismissTimers.set(
        id,
        window.setTimeout(() => dismiss(id), toastDurationMs),
      )
    },
    dismiss,
  }
})
