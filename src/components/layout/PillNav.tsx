import { useEffect, useState, type RefObject } from 'react'
import { site } from '../../data/site'

export function PillNav({ menu }: { menu: RefObject<HTMLDialogElement | null> }) {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section, #github')]
    function update() {
      const current = sections.filter(section => {
        // Keep About active until its nested chart reaches the header.
        const threshold = section.id === 'github' ? 130 : innerHeight * 0.36
        return section.getBoundingClientRect().top <= threshold
      }).at(-1)
      setActive(current?.id === 'services' ? 'about' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const links = site.nav.map(([id, name]) => (
    <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{name}</a>
  ))
  const close = () => menu.current?.close()

  return (
    <>
      <nav className="nav" aria-label="Main navigation">{links}</nav>
      <dialog ref={menu} id="mobile-menu" aria-label="Site menu">
        <div className="menu-bar">
          <button className="menu-close" aria-label="Close menu" onClick={close}>
            <span /><span /><span />
          </button>
        </div>
        <nav aria-label="Main navigation" onClick={event => {
          if (event.target instanceof HTMLAnchorElement) close()
        }}>
          {links}
          <a href="#contact" aria-current={active === 'contact' ? 'location' : undefined}>Let’s talk</a>
        </nav>
      </dialog>
    </>
  )
}
