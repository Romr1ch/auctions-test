import { FC, Key } from 'react'
import { ListBox, Select } from '@heroui/react'

export interface AuctionFilterListCitySelectProps {
  label: string
  placeholder: string
  value: string
  cities: string[]
  onChange: (value: string) => void
}

export const AuctionFilterListCitySelect: FC<AuctionFilterListCitySelectProps> = ({
  label,
  placeholder,
  value,
  cities,
  onChange,
}) => {
  const selectionChange = (key: Key | null) => {
    onChange(String(key ?? ''))
  }

  return (
    <div className='flex flex-col gap-2'>
      <label className='text-xs text-muted'>{label}</label>
      <Select
        aria-label={label}
        placeholder={placeholder}
        selectedKey={value || null}
        onSelectionChange={selectionChange}
      >
        <Select.Trigger>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            {cities.map((city) => (
              <ListBox.Item
                key={city}
                id={city}
                textValue={city}
              >
                {city}
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  )
}
