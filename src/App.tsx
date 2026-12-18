import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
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
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('main > section:not(#home)').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [reduced])

  return (
    <>
      <motion.div aria-hidden="true" className="progress" style={{ scaleX: scrollYProgress }} />
      <Header />
      <main>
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
