import { ChangeEvent, FC } from 'react'
import { Checkbox, CheckboxGroup, Input, Separator, Switch } from '@heroui/react'

import { useAuctionCityListQuery } from '@/entities/Auction'
import {
  AuctionFilterListCargoSearch,
  AuctionFilterListCitySelect,
  AuctionFilterListPanelActions,
  AuctionListSearch,
  auctionStatusFilterOptions,
  auctionTypeFilterOptions,
  userStatusFilterOptions,
} from '@/features/Auction/FilterList'
import { parseCsv } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionFilterListPanelProps {
  draft: AuctionListSearch
  onDraftChange: (draft: AuctionListSearch) => void
  onCargoNumSearch: (cargoNum: string) => void
  onApply: () => void
  onReset: () => void
  showActions?: boolean
}

export const AuctionFilterListPanel: FC<AuctionFilterListPanelProps> = ({
  draft,
  onDraftChange,
  onCargoNumSearch,
  onApply,
  onReset,
  showActions = true,
}) => {
  const cities = useAuctionCityListQuery()

  const selectedStatuses = parseCsv(draft.statuses)
  const selectedAucTypes = parseCsv(draft.auc_types)
  const selectedUserStatuses = parseCsv(draft.user_status)

  const cargoNumChange = (cargoNum: string) => {
    onDraftChange({ ...draft, cargo_num: cargoNum })
  }

  const statusesChange = (values: string[]) => {
    onDraftChange({ ...draft, statuses: values.join(',') })
  }

  const aucTypesChange = (values: string[]) => {
    onDraftChange({ ...draft, auc_types: values.join(',') })
  }

  const userStatusChange = (values: string[]) => {
    onDraftChange({ ...draft, user_status: values.join(',') })
  }

  const loadCityChange = (value: string) => {
    onDraftChange({ ...draft, load_city: value })
  }

  const unloadCityChange = (value: string) => {
    onDraftChange({ ...draft, unload_city: value })
  }

  const loadDateFromChange = (event: ChangeEvent<HTMLInputElement>) => {
    onDraftChange({ ...draft, load_date_from: event.target.value })
  }

  const loadDateToChange = (event: ChangeEvent<HTMLInputElement>) => {
    onDraftChange({ ...draft, load_date_to: event.target.value })
  }

  const isAvailableChange = (selected: boolean) => {
    onDraftChange({ ...draft, is_available: selected })
  }

  const isBidderChange = (selected: boolean) => {
    onDraftChange({ ...draft, is_bidder: selected })
  }

  const priceFromChange = (event: ChangeEvent<HTMLInputElement>) => {
    onDraftChange({
      ...draft,
      price_from: event.target.value ? Number(event.target.value) : undefined,
    })
  }

  const priceToChange = (event: ChangeEvent<HTMLInputElement>) => {
    onDraftChange({
      ...draft,
      price_to: event.target.value ? Number(event.target.value) : undefined,
    })
  }

  return (
    <div className='flex flex-col gap-6'>
      <section className='flex flex-col gap-3'>
        <SectionTitle>Заявка</SectionTitle>
        <AuctionFilterListCargoSearch
          value={draft.cargo_num}
          onValueChange={cargoNumChange}
          onSearch={onCargoNumSearch}
        />
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Статус аукциона</SectionTitle>
        <CheckboxGroup
          aria-label='Статус аукциона'
          className='gap-2.5'
          value={selectedStatuses}
          onChange={statusesChange}
        >
          {auctionStatusFilterOptions.map((option) => (
            <Checkbox
              key={option.value}

              value={String(option.value)}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>

                {option.label}
              </Checkbox.Content>
            </Checkbox>
          ))}
        </CheckboxGroup>
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Тип аукциона</SectionTitle>
        <CheckboxGroup
          aria-label='Тип аукциона'
          className='gap-2.5'
          value={selectedAucTypes}
          onChange={aucTypesChange}
        >
          {auctionTypeFilterOptions.map((option) => (
            <Checkbox
              key={option.value}
              value={option.value}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                {option.label}
              </Checkbox.Content>
            </Checkbox>
          ))}
        </CheckboxGroup>
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Мой статус в торгах</SectionTitle>
        <CheckboxGroup
          aria-label='Мой статус в торгах'
          className='gap-2.5'
          value={selectedUserStatuses}
          onChange={userStatusChange}
        >
          {userStatusFilterOptions.map((option) => (
            <Checkbox
              key={option.value}
              value={option.value}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                {option.label}
              </Checkbox.Content>
            </Checkbox>
          ))}
        </CheckboxGroup>
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Маршрут</SectionTitle>
        <AuctionFilterListCitySelect
          label='Город погрузки'
          placeholder='Выберите город'
          value={draft.load_city}
          cities={cities.data ?? []}
          onChange={loadCityChange}
        />
        <AuctionFilterListCitySelect
          label='Город выгрузки'
          placeholder='Выберите город'
          value={draft.unload_city}
          cities={cities.data ?? []}
          onChange={unloadCityChange}
        />
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Даты погрузки</SectionTitle>
        <div className='grid grid-cols-2 gap-2'>
          <Input
            type='date'
            aria-label='Дата погрузки с'
            value={draft.load_date_from}
            onChange={loadDateFromChange}
          />
          <Input
            type='date'
            aria-label='Дата погрузки по'
            value={draft.load_date_to}
            onChange={loadDateToChange}
          />
        </div>
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Доступность</SectionTitle>
        <Switch
          isSelected={draft.is_available}
          onChange={isAvailableChange}
        >
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <span className='text-sm'>Только доступные</span>
          </Switch.Content>
        </Switch>
        <Switch
          isSelected={draft.is_bidder}
          onChange={isBidderChange}
        >
          <Switch.Content>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <span className='text-sm'>Только где я участвую</span>
          </Switch.Content>
        </Switch>
      </section>
      <Separator />
      <section className='flex flex-col gap-3'>
        <SectionTitle>Цена, ₽</SectionTitle>
        <div className='grid grid-cols-2 gap-2'>
          <Input
            type='number'
            inputMode='numeric'
            aria-label='Цена от'
            placeholder='от'
            value={draft.price_from?.toString() ?? ''}
            onChange={priceFromChange}
          />
          <Input
            type='number'
            inputMode='numeric'
            aria-label='Цена до'
            placeholder='до'
            value={draft.price_to?.toString() ?? ''}
            onChange={priceToChange}
          />
        </div>
      </section>
      {showActions ? (
        <>
          <Separator />
          <AuctionFilterListPanelActions
            onApply={onApply}
            onReset={onReset}
          />
        </>
      ) : null}
    </div>
  )
}
