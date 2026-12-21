import { useEffect, useState } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/hero/Hero'
import { Works } from './components/sections/Works'
import { Services } from './components/sections/Services'
import { About } from './components/sections/About'
import { Achievements } from './components/sections/Achievements'
import { GitHubContributions } from './components/sections/GitHubContributions'
import { Contact } from './components/sections/Contact'
import type { Category } from './data/site'

export default function App() {
  const [category, setCategory] = useState<Category | 'All'>('All')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('main > section:not(#home)').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (CSS.supports('animation-timeline: scroll()')) return
    const bar = document.querySelector<HTMLElement>('.progress')!
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight
      bar.style.transform = 'scaleX(' + (height > 0 ? scrollY / height : 0) + ')'
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <div aria-hidden="true" className="progress" />
      <Header />
      <main id="main">
        <Hero choose={setCategory} />
        <Works category={category} choose={setCategory} />
        <About />
        <Services />
        <Achievements />
        <GitHubContributions />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
