import { HeroIntro } from './HeroIntro'
import { HeroPortrait } from './HeroPortrait'
import { ServiceCards } from './ServiceCards'
import type { Category } from '../../data/site'

export function Hero({ choose }: { choose: (value: Category | 'All') => void }) {
  return (
    <section id="home" onPointerMove={event => {
      if (event.pointerType !== 'mouse') return
      const box = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty('--x', event.clientX - box.left + 'px')
      event.currentTarget.style.setProperty('--y', event.clientY - box.top + 'px')
    }}>
      <div className="wrap hero">
        <HeroIntro showAll={() => choose('All')} />
        <HeroPortrait />
        <ServiceCards choose={choose} />
      </div>
    </section>
  )
}
