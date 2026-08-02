import { ChangeEvent, FC, useEffect, useState } from 'react'
import { Input } from '@heroui/react'
import { Search, X } from 'lucide-react'

import { useDebouncedCallback } from '@/shared/lib'

const cargoSearchDelayMs = 1000

const normalizeCargoNum = (value: string) => value.trim()

export interface AuctionFilterListCargoSearchProps {
  value: string
  onValueChange: (cargoNum: string) => void
  onSearch: (cargoNum: string) => void
}

export const AuctionFilterListCargoSearch: FC<AuctionFilterListCargoSearchProps> = ({
  value,
  onValueChange,
  onSearch,
}) => {
  const [localValue, setLocalValue] = useState(value)
  const debouncedSearch = useDebouncedCallback(onSearch, cargoSearchDelayMs)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const cargoNumChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value

    setLocalValue(nextValue)
    onValueChange(nextValue)
    debouncedSearch(normalizeCargoNum(nextValue))
  }

  const clearValue = () => {
    setLocalValue('')
    onValueChange('')
    onSearch('')
  }

  const hasValue = localValue.trim() !== ''

  return (
    <div className='relative'>
      <Search
        className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted'
        aria-hidden='true'
      />
      <Input
        aria-label='Номер заявки'
        placeholder='№ заявки'
        className='pl-9 pr-9'
        value={localValue}
        onChange={cargoNumChange}
        fullWidth
      />
      {hasValue ? (
        <button
          type='button'
          aria-label='Очистить поиск'
          onClick={clearValue}
          className='absolute top-1/2 right-3 inline-flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground'
        >
          <X
            className='size-4'
            aria-hidden='true'
          />
        </button>
      ) : null}
    </div>
  )
}
