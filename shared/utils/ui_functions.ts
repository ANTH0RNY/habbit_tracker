export function truncateString(str: string, n: number): string {
  if (str.length <= n) return str
  return str.slice(0, n) + '...'
}

export function formatMonthYear(dateString: string): string {
  const date = new Date(dateString)

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric'
  }).format(date)
}

export function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatDate2(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date) // 'Mon, 13 Jul 2026'
}

export function isoToMonthInput(isoDate: string): string {
  const date = new Date(isoDate)

  if (isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date: ${isoDate}`)
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${year}-${month}`
}

export function dateToYearMonth(date: Date): string {
  return isoToMonthInput(date.toISOString())
}

export function formatDate3(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date) // formats to '13 Jul 2026'
}

export function formatDate4(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(date) // formats to 'Jul 2026'
}

export function daysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}
