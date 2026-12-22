import assert from 'node:assert/strict'
import test from 'node:test'
import { summarizeActivity } from '../src/data/contributions.ts'

const day = (date, count) => ({ date, count, level: count ? 1 : 0 })

test('streaks cross year boundaries and ignore future dates', () => {
  const result = summarizeActivity([
    day('2026-01-01', 3), day('2026-01-02', 0), day('2026-01-03', 8),
    day('2025-01-01', 2), day('2025-01-03', 4), day('2025-12-31', 1),
  ], '2026-01-02')

  assert.equal(result.total, 10)
  assert.equal(result.thisYear, 3)
  assert.equal(result.change, 50)
  assert.equal(result.current, 2)
  assert.equal(result.longest, 2)
  assert.equal(result.best.date, '2025-01-03')
})

test('a streak stays active until the first missed day has ended', () => {
  const days = [day('2025-12-31', 1), day('2026-01-01', 3)]
  assert.equal(summarizeActivity(days, '2026-01-02').current, 2)
  assert.equal(summarizeActivity(days, '2026-01-03').current, 0)
})

test('missing days break streaks and a zero baseline has no percentage', () => {
  const result = summarizeActivity([
    day('2024-02-14', 2), day('2024-02-16', 1), day('2024-02-17', 1),
    day('2023-03-01', 5),
  ], '2024-02-29')

  assert.equal(result.longest, 2)
  assert.equal(result.current, 0)
  assert.equal(result.change, null)
  assert.equal(result.calendar[0].date, '2023-02-27')
  assert.equal(result.calendar.at(-1).date, '2024-02-29')
  assert.equal(result.calendar.at(-1).count, 0)
})

test('a valid quiet day is distinct from a failed data load', () => {
  const today = '2026-12-21'
  const result = summarizeActivity([day(today, 0)], today)
  assert.equal(result.total, 0)
  assert.equal(result.calendar.length, 365)
  assert.throws(() => summarizeActivity([], today))
  assert.throws(() => summarizeActivity([day('invalid', 1)], today))
})
