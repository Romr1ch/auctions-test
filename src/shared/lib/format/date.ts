const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
})

export const formatShortDate = (value?: string) => {
  if (!value) {
    return '—'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return shortDateFormatter.format(date)
}

export const formatDateTime = (value?: string) => {
  if (!value) {
    return '—'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export const formatRouteDates = (loadDate?: string, unloadDate?: string) => {
  const load = formatShortDate(loadDate)
  const unload = formatShortDate(unloadDate)

  if (load === '—' && unload === '—') {
    return '—'
  }

  return `${load} — ${unload}`
}
