export const CITIES = [
  { name: 'Москва', gc_id: 100 },
  { name: 'Санкт-Петербург', gc_id: 101 },
  { name: 'Пермь', gc_id: 59 },
  { name: 'Екатеринбург', gc_id: 102 },
  { name: 'Новосибирск', gc_id: 103 },
  { name: 'Казань', gc_id: 104 },
] as const

export type City = (typeof CITIES)[number]

export const CITY_NAMES = CITIES.map((city) => city.name)
