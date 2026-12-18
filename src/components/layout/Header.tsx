import { useEffect, useRef } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import { PillNav } from './PillNav'
import { ThemeToggle } from '../ui/ThemeToggle'

export function Header() {
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 940px)')
    const onBreakpoint = () => {
      if (!mobile.matches) menu.current?.close()
    }
    mobile.addEventListener('change', onBreakpoint)
    return () => mobile.removeEventListener('change', onBreakpoint)
  }, [])

  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <a className="logo" href="#home" aria-label="Lakshya, home">laksh<span>.</span></a>
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn dark-btn" href="#contact">Let’s talk <ArrowUpRight size={17} /></a>
          <button className="circle menu" aria-label="Open menu" aria-haspopup="dialog"
            aria-controls="mobile-menu" onClick={() => menu.current?.showModal()}>
            <Menu />
          </button>
        </div>
        <PillNav menu={menu} />
      </div>
    </header>
  )
}
