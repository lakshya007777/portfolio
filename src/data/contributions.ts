export type Contribution = { date: string; count: number; level: number }

const DAY = 86_400_000
const isoDate = (time: number) => new Date(time).toISOString().slice(0, 10)

// Use the portfolio owner's calendar day, even for visitors in another time zone.
export function todayInKolkata() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
}

export function summarizeActivity(days: Contribution[], today: string) {
  if (!Array.isArray(days) || !days.length) throw new Error('No GitHub activity data')
  const end = Date.parse(today)
  const year = Number(today.slice(0, 4))
  const previousCutoff = (year - 1) + today.slice(4)
  const byDate = new Map<string, Contribution>()
  for (const day of days) {
    if (/^\d{4}-\d\d-\d\d$/.test(day.date) && Date.parse(day.date) <= end && Number.isInteger(day.count) && day.count >= 0) {
      byDate.set(day.date, day)
    }
  }
  if (!byDate.size) throw new Error('Missing daily contribution counts')

  // The API returns calendar years newest first, with days ascending within each year.
  const active = [...byDate.values()].filter(day => day.count > 0).sort((a, b) => a.date.localeCompare(b.date))
  let total = 0, thisYear = 0, lastYear = 0, streak = 0, longest = 0
  let lastActive = -Infinity
  let best = { count: 0, date: '' }
  for (const day of active) {
    const { date } = day
    total += day.count
    if (date.startsWith(String(year))) thisYear += day.count
    if (date.startsWith(String(year - 1)) && date <= previousCutoff) lastYear += day.count
    if (day.count >= best.count) best = day
    const time = Date.parse(date)
    streak = time - lastActive === DAY ? streak + 1 : 1
    longest = Math.max(longest, streak)
    lastActive = time
  }
  // Give today until midnight to continue yesterday's streak.
  const current = end - lastActive <= DAY ? streak : 0
  const change = lastYear ? Math.round((thisYear - lastYear) * 100 / lastYear) : null

  // 52 complete Monday–Sunday columns, then the current week up to today.
  const weekday = (new Date(end).getUTCDay() + 6) % 7
  const first = end - (52 * 7 + weekday) * DAY
  const calendar = Array.from({ length: 52 * 7 + weekday + 1 }, (_, index) => {
    const date = isoDate(first + index * DAY)
    return byDate.get(date) ?? { date, count: 0, level: 0 }
  })
  return { total, current, longest, best, year, thisYear, change, calendar }
}

export type Activity = ReturnType<typeof summarizeActivity>
