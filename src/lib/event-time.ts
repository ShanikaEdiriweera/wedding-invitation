export type CountdownParts = {
  days: number
  hours: number
  minutes: number
  seconds: number
  complete: boolean
}

export function getCountdownParts(eventDateTime: string, now = Date.now()): CountdownParts {
  const eventTime = Date.parse(eventDateTime)
  const remainingMilliseconds = Math.max(0, eventTime - now)
  const totalSeconds = Math.floor(remainingMilliseconds / 1000)

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    complete: remainingMilliseconds <= 0,
  }
}

export function formatEventDate(eventDateTime: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(new Date(eventDateTime))
}

export function isDatePastInTimeZone(date: string, timeZone: string, now = new Date()): boolean {
  const [year, month, day] = date.split('-').map(Number)
  if (!year || !month || !day) return false
  const todayParts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone,
  }).formatToParts(now)
  const part = (type: string) => Number(todayParts.find((item) => item.type === type)?.value)
  const today = part('year') * 10_000 + part('month') * 100 + part('day')
  return today > year * 10_000 + month * 100 + day
}

export function formatRsvpDeadline(date: string): string {
  const [year, month, day] = date.split('-').map(Number)
  const value = new Date(Date.UTC(year, month - 1, day))
  const ordinal = (number: number) => {
    const remainder = number % 100
    if (remainder >= 11 && remainder <= 13) return `${number}th`
    return `${number}${number % 10 === 1 ? 'st' : number % 10 === 2 ? 'nd' : number % 10 === 3 ? 'rd' : 'th'}`
  }
  return `${ordinal(day)} of ${new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' }).format(value)}`
}
