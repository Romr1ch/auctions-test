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

/**
 * На самом деле, я бы предпочёл использовать уже готовое решение - react-hot-toast библиотеку. Однако, в задании было
 * сказано, чтобы для UI был использован zustand, поэтому решил пойти таким образом.
 */
export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, variant) => {
    const id = crypto.randomUUID()

    set((state) => ({
      toasts: [...state.toasts, { id, message, variant }],
    }))

    window.setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((toast) => toast.id !== id),
      }))
    }, toastDurationMs)
  },
  dismiss: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }))
  },
}))
