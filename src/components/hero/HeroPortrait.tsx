import { site } from '../../data/site'
import { DecorativeShapes } from './DecorativeShapes'

export function HeroPortrait() {
  return (
    <div className="portrait">
      <DecorativeShapes />
      <img src="/portrait.webp" alt={site.displayName} width={1000} height={1420} fetchPriority="high" />
    </div>
  )
}
