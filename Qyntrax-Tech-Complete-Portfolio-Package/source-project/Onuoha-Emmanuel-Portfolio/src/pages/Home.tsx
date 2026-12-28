import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { Pause, Play } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'
import type { Project } from '@/data/portfolio'
import { CustomCursor } from '@/components/UIControls'
import { TouchBlooms } from '@/components/LivingField'
import { Navbar } from '@/sections/Navbar'
import { Hero } from '@/sections/Hero'
import { Work } from '@/sections/Work'
import { Journey } from '@/sections/Journey'
import { Craft } from '@/sections/Craft'
import { Contact } from '@/sections/Contact'
import type { InquiryPreset } from '@/sections/Contact'

const SURFACE_THEMES = {
  dark: { bg: '#1b0b14', fg: '#f5f0ea' },
  light: { bg: '#eeeae5', fg: '#3d1027' },
  burgundy: { bg: '#751545', fg: '#f5f0ea' },
  gold: { bg: '#cfc481', fg: '#381021' },
  contact: { bg: '#240c18', fg: '#f5f0ea' },
}

const MARQUEE_ITEMS = ['BACKEND SYSTEMS', 'FULL-STACK WEB', 'PYTHON', 'REST APIS', 'SQL DATABASES', 'ANDROID SUPPORT', 'NIGERIA TO THE WORLD']

export default function Home() {
  const { motionEnabled, lenisRef, playSound } = useStudio()
  const [theme, setTheme] = useState(SURFACE_THEMES.dark)
  const [activeSection, setActiveSection] = useState('')
  const [marqueePaused, setMarqueePaused] = useState(false)
  const [inquiry, setInquiry] = useState<InquiryPreset | null>(null)

  useEffect(() => {
    if (!motionEnabled) {
      lenisRef.current?.destroy()
      lenisRef.current = null
      return
    }
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      if (lenisRef.current === lenis) lenisRef.current = null
    }
  }, [motionEnabled, lenisRef])

  useEffect(() => {
    let ticking = false
    const updateFromScroll = () => {
      ticking = false
      const probe = window.innerHeight * 0.34
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme-section]'))
      let active = sections[0]
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) { active = sec; break }
        if (rect.top <= probe) active = sec
      }
      if (active) {
        const surface = (active.dataset.surface || 'dark') as keyof typeof SURFACE_THEMES
        const nextTheme = SURFACE_THEMES[surface] || SURFACE_THEMES.dark
        setTheme((prev) => prev.bg === nextTheme.bg ? prev : nextTheme)
        setActiveSection(active.dataset.nav || '')
      }
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateFromScroll) }
    }
    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const { scrollTo } = useStudio()

  const handleDiscuss = useCallback((project: Project) => {
    setInquiry({ topic: project.title, stamp: Date.now() })
    scrollTo('#contact')
  }, [scrollTo])

  return (
    <div
      className="site-shell"
      style={{ '--page-bg': theme.bg, '--page-fg': theme.fg } as React.CSSProperties}
    >
      <CustomCursor />
      <TouchBlooms />
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />

        <div className={`silk-marquee ${marqueePaused ? 'is-paused' : ''}`}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee-sequence" key={copy}>
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${copy}-${item}`} className="marquee-item">{item}<i className="marquee-diamond" /></span>
                ))}
              </div>
            ))}
          </div>
          <button
            type="button"
            className="marquee-toggle"
            onClick={() => { setMarqueePaused((p) => !p); playSound('click') }}
            aria-label={marqueePaused ? 'Resume scrolling banner' : 'Pause scrolling banner'}
            data-cursor={marqueePaused ? 'Play' : 'Pause'}
          >
            {marqueePaused ? <Play size={13} /> : <Pause size={13} />}
            <span>{marqueePaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        <Work onDiscuss={handleDiscuss} />
        <Journey />
        <Craft />
      </main>

      <Contact inquiry={inquiry} />
    </div>
  )
}
