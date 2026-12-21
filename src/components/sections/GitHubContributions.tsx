import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowUp, Flame, Github, RefreshCw, Star, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { summarizeActivity, todayInKolkata, type Activity, type Contribution } from '../../data/contributions'
import { site } from '../../data/site'

const endpoint = 'https://github-contributions-api.jogruber.de/v4/' + site.handle
const weekdayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const calendarDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })

type MetricProps = {
  label: string
  count: number
  step: number
  icon: LucideIcon
  caption: string
  color: string
  bestDate?: string
}

function Metric({ label, count, step, icon: Icon, caption, color, bestDate }: MetricProps) {
  const gauge = bestDate !== undefined
  const scale = Math.max(1, Math.ceil(count / step)) * step
  const fraction = count / scale
  const angle = gauge ? 240 : 360
  const cy = gauge ? 66 : 60
  const r = gauge ? 50 : 55
  const unit = label.includes('Streak') ? 'days' : 'contributions'
  const scaleText = label + ' · Scale 0–' + scale + ' ' + unit
  return (
    <div className={'github-metric ' + color} title={bestDate ? scaleText + ' · ' + calendarDate.format(Date.parse(bestDate)) : scaleText}>
      <div className={gauge ? 'github-dial gauge' : 'github-dial'}>
        <svg viewBox="0 0 120 120" fill="none" strokeWidth="6" strokeLinecap="round" aria-hidden="true">
          <g transform={'rotate(' + (gauge ? 150 : -90) + ' 60 ' + cy + ')'}>
            <circle cx="60" cy={cy} r={r} pathLength="360" stroke="var(--track)" strokeDasharray={angle + ' 360'} />
            {count > 0 && <circle cx="60" cy={cy} r={r} pathLength="360" stroke="currentColor" strokeDasharray={angle * fraction + ' 360'} />}
            {!gauge && count > 0 && <circle cx="115" cy="60" r="4.5" fill="currentColor" transform={'rotate(' + 360 * fraction + ' 60 60)'} />}
          </g>
          {gauge && <g transform={'rotate(' + (240 * fraction - 120) + ' 60 62)'} className="needle">
            <path d="M60 62V24" stroke="currentColor" strokeWidth="2" />
            <circle cx="60" cy="62" r="3.5" fill="currentColor" />
          </g>}
        </svg>
        <div className="github-reading">
          <strong>{count.toLocaleString('en-US')}</strong>
          <span>{label}</span>
        </div>
      </div>
      <div className="github-caption"><Icon size={17} aria-hidden="true" />{caption}</div>
    </div>
  )
}

function Overview({ activity }: { activity: Activity }) {
  const { total, current, longest, best, year, thisYear, change } = activity
  return (
    <div className="github-overview">
      <Metric label="Total Contributions" count={total} step={50} color="blue" icon={Users} caption="All time" />
      <Metric label="Current Streak" count={current} step={7} color="amber" icon={Flame} caption="Keep it up!" />
      <Metric label="Longest Streak" count={longest} step={7} color="green" icon={TrendingUp} caption="Keep building!" />
      <Metric label="Best Day" count={best.count} step={20} color="purple" bestDate={best.date} icon={Star} caption="Great work!" />
      <div className="github-year">
        <div><strong>{year}</strong><span>{thisYear} contribution{thisYear !== 1 && 's'} this year</span></div>
        {change !== null && <div>
          <b className={change < 0 ? 'decline' : ''}>
            {change > 0 && <ArrowUp size={17} aria-label="Up" />}
            {change < 0 && <ArrowDown size={17} aria-label="Down" />}
            {Math.abs(change).toLocaleString('en-US')}%
          </b>
          <span>vs. this time last year</span>
        </div>}
      </div>
    </div>
  )
}

function dayLabel({ date, count }: Contribution) {
  return count + (count === 1 ? ' contribution on ' : ' contributions on ') + calendarDate.format(Date.parse(date))
}

function Calendar({ days }: { days: Contribution[] }) {
  const [active, setActive] = useState(days.length - 1)
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState(false)
  const selected = hovered ?? (focused ? active : null)
  function move(event: KeyboardEvent<HTMLDivElement>) {
    const offsets: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }
    const offset = offsets[event.key]
    if (!offset) return
    event.preventDefault()
    const next = Math.max(0, Math.min(active + offset, days.length - 1))
    const target = event.currentTarget.children[next] as HTMLButtonElement
    target.focus()
  }

  // Reuse the grid when only the date readout changes on pointer movement.
  const cells = useMemo(() => days.map((day, index) => {
    const month = day.date.slice(5, 7)
    const showMonth = index === 0 ? month === days[7].date.slice(5, 7)
      : index % 7 === 0 && month !== days[index - 7].date.slice(5, 7)
    return (
      <button key={day.date} className="github-cell" data-level={day.level}
        data-month={showMonth ? monthName.format(Date.parse(day.date)) : undefined}
        aria-label={dayLabel(day)} tabIndex={index === active ? 0 : -1}
        onMouseEnter={() => setHovered(index)}
        onFocus={() => { setFocused(true); setActive(index); setHovered(null) }}
        onClick={event => event.currentTarget.focus()}
        onBlur={() => setFocused(false)}
      />
    )
  }), [days, active])

  return (
    <div className="github-calendar" role="group" aria-label="Daily GitHub contributions. Use the arrow keys to explore dates.">
      <div className="github-chart">
        <div className="github-weekdays" aria-hidden="true">{weekdayNames.map(name => <span key={name}>{name}</span>)}</div>
        <div className="github-scroll" onMouseLeave={() => setHovered(null)}>
          <div className="github-weeks" onKeyDown={move}>{cells}</div>
        </div>
      </div>
      <div className="github-key">
        <span>{selected !== null && dayLabel(days[selected])}</span>
        <div>Less {[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)} More</div>
      </div>
    </div>
  )
}

export function GitHubContributions() {
  const section = useRef<HTMLElement>(null)
  const [activity, setActivity] = useState<Activity | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [synced, setSynced] = useState<Date | null>(null)
  const load = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(12000) })
      if (!response.ok) throw new Error('GitHub activity unavailable')
      const data = await response.json()
      setActivity(summarizeActivity(data.contributions, todayInKolkata()))
      setSynced(new Date())
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let timer: number
    function start() {
      load()
      timer = window.setInterval(() => {
        if (!document.hidden) load()
      }, 5 * 60 * 1000)
    }
    if (!('IntersectionObserver' in window)) {
      start()
      return () => clearInterval(timer)
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect()
        start()
      }
    }, { rootMargin: '600px' })
    observer.observe(section.current!)
    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [load])

  return (
    <section id="github" ref={section} aria-label="GitHub activity">
      {activity ? <>
        <Overview activity={activity} />
        <Calendar key={activity.calendar.at(-1)!.date} days={activity.calendar} />
      </> : (
        <div role="status" className="github-status">
          {loading ? <><RefreshCw className="animate-spin" size={20} /> Loading GitHub activity…</> : 'GitHub activity is temporarily unavailable.'}
        </div>
      )}
      <div className="github-footer">
        <a href={site.github} target="_blank" rel="me noreferrer"><Github size={18} />@{site.handle}</a>
        {activity && error && <span role="status">Couldn’t refresh activity</span>}
        {synced && !error && <span>Synced {synced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>}
        <button className="btn outline" onClick={load} disabled={loading} aria-label={error ? 'Retry loading GitHub contributions' : 'Sync GitHub contributions'}>
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />{error ? 'Retry' : 'Sync'}
        </button>
      </div>
    </section>
  )
}
