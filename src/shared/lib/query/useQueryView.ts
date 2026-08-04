import { useEffect } from 'react'
import { UseQueryResult } from '@tanstack/react-query'

export interface QueryViewState {
  hasData: boolean
  showInitialLoading: boolean
  showErrorState: boolean
  showEmptyFallback: boolean
  retry: () => void
}

/**
 * Сводит состояние запроса к четырём взаимоисключающим состояниям экрана.
 * Пустой результат без загрузки и ошибки возможен, когда кэш сброшен во время
 * навигации, — в этом случае запрос перезапускается, а не показывается пустой экран.
 */
export const useQueryView = <TData, TError>(query: UseQueryResult<TData, TError>): QueryViewState => {
  const { refetch } = query

  const hasData = query.data !== undefined
  const showInitialLoading = !hasData && (query.isPending || query.isFetching)
  const showErrorState = !hasData && query.isError
  const showEmptyFallback = !hasData && !showInitialLoading && !showErrorState

  useEffect(() => {
    if (showEmptyFallback) {
      void refetch()
    }
  }, [showEmptyFallback, refetch])

  const retry = () => {
    void refetch()
  }

  return {
    hasData,
    showInitialLoading,
    showErrorState,
    showEmptyFallback,
    retry,
  }
}
