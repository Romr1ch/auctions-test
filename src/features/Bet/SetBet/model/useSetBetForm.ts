import { useMemo } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'

import { AuctionShowResponse } from '@/openapi/Api'
import {
  errorResponseToMessage,
  getApiErrorBody,
  isValidationProblem,
  validationProblemToFieldErrors,
} from '@/shared/api'
import { to, useToastStore } from '@/shared/lib'

import { createSetBetSchema, getSetBetDefaultPrice, SetBetFormValues } from './setBetSchema'
import { useSetBetMutation } from './useSetBetMutation'

export const useSetBetForm = (auctionUuid: string, detail: AuctionShowResponse) => {
  const navigate = useNavigate()
  const pushToast = useToastStore((state) => state.push)
  const schema = useMemo(() => createSetBetSchema(detail), [detail])
  const mutation = useSetBetMutation(auctionUuid)

  const form = useForm<SetBetFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      price: getSetBetDefaultPrice(detail) ?? Number.NaN,
    },
  })

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync({ price: values.price })
      pushToast('Ставка успешно отправлена', 'success')
      void navigate(to.auctionDetail(auctionUuid))
    } catch (error) {
      const apiError = getApiErrorBody(error)

      if (apiError && isValidationProblem(apiError)) {
        const fieldErrors = validationProblemToFieldErrors(apiError)

        Object.entries(fieldErrors).forEach(([field, fieldError]) => {
          if (field === 'price') {
            form.setError('price', { message: fieldError.message })
          }
        })

        return
      }

      pushToast(errorResponseToMessage(apiError), 'error')
    }
  })

  return {
    form,
    submit,
    isSubmitting: mutation.isPending,
  }
}
