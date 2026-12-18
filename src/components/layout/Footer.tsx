import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'

export function Footer() {
  return (
    <footer className="wrap">
      <span suppressHydrationWarning>© {new Date().getFullYear()} {site.displayName}</span>
      <a href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  )
}
