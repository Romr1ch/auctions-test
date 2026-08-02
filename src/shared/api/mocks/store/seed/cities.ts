export interface City {
  readonly name: string
  readonly gc_id: number
}

export const cities = [
  { name: 'Москва', gc_id: 100 },
  { name: 'Санкт-Петербург', gc_id: 101 },
  { name: 'Пермь', gc_id: 59 },
  { name: 'Екатеринбург', gc_id: 102 },
  { name: 'Новосибирск', gc_id: 103 },
  { name: 'Казань', gc_id: 104 },
  { name: 'Ростов-на-Дону', gc_id: 105 },
  { name: 'Краснодар', gc_id: 106 },
  { name: 'Нижний Новгород', gc_id: 107 },
  { name: 'Омск', gc_id: 108 },
  { name: 'Мурманск', gc_id: 109 },
] as const satisfies readonly City[]

export const cityNames = cities.map((city) => city.name)
