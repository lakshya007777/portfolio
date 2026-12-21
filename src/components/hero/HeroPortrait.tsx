import { site } from '../../data/site'
import { DecorativeShapes } from './DecorativeShapes'

export function HeroPortrait() {
  return (
    <div className="portrait">
      <DecorativeShapes />
      <img src="/portrait.webp" alt={site.displayName} width={1000} height={1420} fetchPriority="high"
        srcSet={import.meta.env.PROD ? '/small/portrait.webp 520w, /portrait.webp 1000w' : undefined}
        sizes="(max-width: 700px) min(63vw, 282px), (max-width: 940px) 40vw, min(32vw, 450px)" />
    </div>
  )
}
