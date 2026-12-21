import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'

export function Footer({ top = '#home' }: { top?: string }) {
  return (
    <footer className="wrap">
      <span suppressHydrationWarning>© {new Date().getFullYear()} {site.displayName}</span>
      <nav aria-label="Explore the portfolio">{site.pages.map(([label, href]) => (
        <a href={href} key={href}>{label}</a>
      ))}</nav>
      <a href={top}>Back to top <ArrowUp size={16} /></a>
    </footer>
  )
}
