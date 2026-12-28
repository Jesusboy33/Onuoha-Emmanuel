import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Sparkles, Volume2, VolumeX, Wind, X } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { SplitText } from '@/components/UIControls'

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'craft', label: 'Craft' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const { soundEnabled, toggleSound, motionEnabled, toggleMotion, scrollTo, playSound, lenisRef } = useStudio()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('modal-open')
    lenisRef.current?.stop()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('modal-open')
      lenisRef.current?.start()
    }
  }, [menuOpen, lenisRef])

  const go = (id: string) => {
    playSound('click')
    setMenuOpen(false)
    scrollTo(`#${id}`)
  }

  return (
    <>
      <header className="site-nav-wrap">
        <nav className={`site-nav ${activeSection === 'work' || activeSection === 'craft' ? 'nav-light' : ''}`} aria-label="Primary navigation">
          <a
            href="#top"
            className="brand-mark"
            onClick={(e) => { e.preventDefault(); playSound('click'); scrollTo(0) }}
            aria-label="Onuoha Emmanuel — back to top"
          >
            <span className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 36 36"><path d="M18 3l4.2 10.8L33 18l-10.8 4.2L18 33l-4.2-10.8L3 18l10.8-4.2Z" fill="currentColor" /><circle cx="18" cy="18" r="4" className="brand-emblem-core" /></svg>
            </span>
            <span className="brand-words"><strong>OE</strong><small>Atelier of code</small></span>
          </a>

          <div className="desktop-nav-links" onPointerLeave={() => setHovered(null)}>
            {NAV_ITEMS.map((item, i) => {
              const distance = hovered === null ? 0 : Math.abs(i - hovered)
              const scale = hovered === i ? 1.13 : distance === 1 ? 1.05 : 1
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link underline-grow ${activeSection === item.id ? 'is-active' : ''}`}
                  style={{ transform: `scale(${scale})` }}
                  onPointerEnter={() => { setHovered(i); playSound('hover') }}
                  onClick={(e) => { e.preventDefault(); go(item.id) }}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className={`nav-icon-btn ${soundEnabled ? 'is-on' : ''}`}
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
              title={soundEnabled ? 'Sound on' : 'Turn sound on'}
              data-cursor={soundEnabled ? 'Mute' : 'Sound'}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span className="nav-action-label">{soundEnabled ? 'Sound on' : 'Sound off'}</span>
            </button>
            <button
              type="button"
              className="nav-icon-btn nav-motion-btn"
              onClick={toggleMotion}
              aria-pressed={motionEnabled}
              aria-label={motionEnabled ? 'Switch to calm motion' : 'Enable full motion'}
              title={motionEnabled ? 'Motion: full — click for calm' : 'Motion: calm — click for full'}
              data-cursor="Motion"
            >
              {motionEnabled ? <Sparkles size={15} /> : <Wind size={15} />}
            </button>
            <a href={PROFILE.cvUrl} download="Onuoha-Emmanuel-CV.pdf" className="nav-cv-btn" data-cursor="Save PDF">
              <SplitText>CV</SplitText>
              <Download size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => { playSound('open'); setMenuOpen(true) }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => { if (e.target === e.currentTarget) setMenuOpen(false) }}
          >
            <motion.div
              className="mobile-menu-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
              animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
              exit={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
              transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="mobile-menu-top">
                <span className="mono-label">ONUOHA EMMANUEL · MENU</span>
                <button type="button" className="close-btn" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu" autoFocus>
                  <X size={24} />
                </button>
              </div>
              <div className="mobile-menu-links">
                {NAV_ITEMS.map((item, i) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); go(item.id) }}
                    className="mobile-menu-link"
                  >
                    <span className="mono-label">0{i + 1}</span>
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
              <div className="mobile-menu-footer">
                <a href={PROFILE.cvUrl} download="Onuoha-Emmanuel-CV.pdf" className="pill-btn pill-gold">
                  <span>Download CV</span><Download size={16} />
                </a>
                <p>{PROFILE.location} · Open to software engineering roles</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
