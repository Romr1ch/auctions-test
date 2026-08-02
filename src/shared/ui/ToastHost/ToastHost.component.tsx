import { FC } from 'react'
import { cn } from '@heroui/styles'
import { X } from 'lucide-react'

import { ToastVariant, useToastStore } from '@/shared/lib'

const variantClassName: Record<ToastVariant, string> = {
  success: 'border-success/30 bg-success-soft text-success-soft-foreground',
  error: 'border-danger/30 bg-danger-soft text-danger-soft-foreground',
}

export const ToastHost: FC = () => {
  const toasts = useToastStore((state) => state.toasts)
  const dismiss = useToastStore((state) => state.dismiss)

  if (toasts.length === 0) {
    return null
  }

  return (
    <div
      aria-live='polite'
      className='pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96'
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm',
            variantClassName[toast.variant],
          )}
        >
          <p className='flex-1 text-sm font-medium'>{toast.message}</p>
          <button
            type='button'
            aria-label='Закрыть'
            className='shrink-0 opacity-70 transition-opacity hover:opacity-100'
            onClick={() => dismiss(toast.id)}
          >
            <X
              className='size-4'
              aria-hidden='true'
            />
          </button>
        </div>
      ))}
    </div>
  )
}
