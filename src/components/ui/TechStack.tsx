import { Github } from 'lucide-react'

const rows = [
  ['C++', 'Python', 'JavaScript', 'React', 'TypeScript', 'Next.js'],
  ['Tailwind CSS', 'Git & GitHub', 'Figma', 'HTML', 'CSS', 'C'],
] as const
type Tool = typeof rows[number][number]

function Mark({ tool }: { tool: Tool }) {
  switch (tool) {
    case 'React':
      return <svg viewBox="0 0 40 40" fill="none" stroke="#16b8e3" strokeWidth="1.8">
        <circle cx="20" cy="20" r="3.6" stroke="none" fill="#16b8e3" />
        {[0, 60, 120].map(angle => <ellipse key={angle} cx="20" cy="20" rx="19" ry="7.4" transform={'rotate(' + angle + ' 20 20)'} />)}
      </svg>
    case 'Python':
      return <svg viewBox="0 0 40 40">
        {['#3776ab', '#ffca35'].map((fill, i) => <g key={fill} transform={'rotate(' + i * 180 + ' 20 20)'}>
          <path fill={fill} d="M10.5 10V6C10.5 0 29 0 29 6V14Q29 19 24 19H15Q9 19 9 25V29H6C0 29 0 11.5 6 11.5H20V10Z" />
          <circle fill="white" cx="15" cy="6.5" r="1.6" />
        </g>)}
      </svg>
    case 'Figma':
      return <svg viewBox="0 0 40 40">
        <path d="M20 2h-6a6 6 0 0 0 0 12h6" fill="#f24e1e" />
        <path d="M20 2h6a6 6 0 0 1 0 12h-6" fill="#ff7262" />
        <path d="M20 14h-6a6 6 0 0 0 0 12h6" fill="#a259ff" />
        <circle cx="26" cy="20" r="6" fill="#1abcfe" />
        <path d="M20 26h-6a6 6 0 1 0 6 6" fill="#0acf83" />
      </svg>
    case 'Tailwind CSS':
      return <svg viewBox="0 0 40 40" fill="#06b6d4">
        <path d="M10 16q2-8 10-8c8 0 9 6 13 6q4 0 7-4-2 8-10 8c-8 0-9-6-13-6q-4 0-7 4ZM0 28q2-8 10-8c8 0 9 6 13 6q4 0 7-4-2 8-10 8c-8 0-9-6-13-6q-4 0-7 4Z" />
      </svg>
    case 'Git & GitHub':
      return <Github fill="currentColor" strokeWidth={1.5} />
    case 'Next.js':
      return <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="19" fill="currentColor" />
        <path d="M12 29V11L30 36M27 11V25" fill="none" stroke="var(--color-surface)" strokeWidth="2.7" />
      </svg>
    case 'C':
    case 'C++':
      return <svg viewBox="0 0 40 40">
        <path d="M20 1 37 10.5V29.5L20 39 3 29.5V10.5Z" fill={tool === 'C' ? '#6485bf' : '#1763a6'} />
        <path d="M3 29.5 37 10.5V29.5L20 39Z" fill="#122565" opacity=".38" />
        <path d="M26 14a9 9 0 1 0 0 12" stroke="white" strokeWidth="5" fill="none" />
        {tool === 'C++' && <path d="M24 20h5m-2.5-2.5v5M30 20h5m-2.5-2.5v5" stroke="white" strokeWidth="1.5" />}
      </svg>
    case 'HTML':
    case 'CSS':
      return <svg viewBox="0 0 40 40">
        <path d="m4 2 3 32 13 4 13-4 3-32Z" fill={tool === 'HTML' ? '#e44d26' : '#1672b6'} />
        <path d="M20 5h13l-2.6 27L20 35Z" fill="white" opacity=".15" />
        <path d={tool === 'HTML' ? 'M29 10H12l1 8h14l-1 9-6 2-6-2-.4-4' : 'M11 10h18l-1 8H15m13 0-1 9-7 2-6-2-.5-4'} fill="none" stroke="white" strokeWidth="3.5" />
      </svg>
    case 'JavaScript':
    case 'TypeScript':
      return <span className={tool === 'JavaScript' ? 'js-mark' : 'ts-mark'}>{tool === 'JavaScript' ? 'JS' : 'TS'}</span>
  }
}

export function TechStack({ animated = false }: { animated?: boolean }) {
  return (
    <div className={'tech-stack' + (animated ? ' moving' : '')}>
      {rows.map(row => (
        <div className="tech-row" key={row[0]}>
          {(animated ? [false, true] : [false]).map(copy => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {row.map(tool => (
                <li key={tool}>
                  <span className="tech-mark" aria-hidden="true"><Mark tool={tool} /></span>
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}
