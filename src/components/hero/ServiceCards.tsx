import { ArrowUpRight, Gamepad2, Globe2, Smartphone } from 'lucide-react'
import type { Category } from '../../data/site'

const links = [
  ['Web', 'Web development', Globe2],
  ['Apps', 'App development', Smartphone],
  ['Games', '2D game design', Gamepad2],
] as const

export function ServiceCards({ choose }: { choose: (value: Category) => void }) {
  return (
    <div className="disciplines">
      {links.map(([key, title, Icon]) => (
        <a key={key} href="#works" onClick={() => choose(key)}>
          <span className="tile"><Icon size={23} /></span>
          {title}<ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  )
}
