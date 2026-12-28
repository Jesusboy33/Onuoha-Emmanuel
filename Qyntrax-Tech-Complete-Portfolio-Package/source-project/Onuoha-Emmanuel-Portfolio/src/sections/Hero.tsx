import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, RotateCw } from 'lucide-react'
import portraitUrl from '@/assets/portrait.jpg'
import { HERO_ROLES, PROFILE } from '@/data/portfolio'
import { useStudio } from '@/context/StudioContext'
import { SilkPortrait } from '@/components/SilkPortrait'
import type { SilkPortraitHandle } from '@/components/SilkPortrait'
import { HeroThreads } from '@/components/LivingField'
import { Magnetic, SealButton, SplitText } from '@/components/UIControls'

function EmbroideryOrnament() {
  return (
    <svg viewBox="0 0 800 800" className="embroidery-ornament" aria-hidden="true">
      <defs>
        <g id="petal-unit">
          <path d="M0,-58 C24,-34 24,-12 0,0 C-24,-12 -24,-34 0,-58Z" fill="none" />
          <path d="M0,0 C24,12 24,34 0,58 C-24,34 -24,12 0,0Z" fill="none" />
          <circle cx="0" cy="0" r="5" />
        </g>
      </defs>
      <circle cx="400" cy="400" r="330" fill="none" strokeDasharray="2 9" />
      <circle cx="400" cy="400" r="268" fill="none" />
      <circle cx="400" cy="400" r="186" fill="none" strokeDasharray="1 7" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`translate(400 400) rotate(${i * 45}) translate(0 -225)`}>
          <path d="M0,-34 L28,0 L0,34 L-28,0Z" fill="none" />
          <circle cx="0" cy="0" r="4" />
          <path d="M0,-62 C22,-50 22,-40 0,-34 C-22,-40 -22,-50 0,-62Z" fill="none" />
        </g>
      ))}
    </svg>
  )
}

export function Hero() {
  const portraitRef = useRef<SilkPortraitHandle>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const { motionEnabled, scrollTo, playSound } = useStudio()

  useEffect(() => {
    if (!motionEnabled) return
    const timer = window.setInterval(() => setRoleIndex((i) => (i + 1) % HERO_ROLES.length), 2900)
    return () => window.clearInterval(timer)
  }, [motionEnabled])

  const onPortraitRipple = useCallback(() => playSound('ripple'), [playSound])

  return (
    <section id="top" className="hero-section" data-theme-section data-surface="dark" data-nav="">
      <HeroThreads />
      <div className="hero-ornament-wrap" aria-hidden="true"><EmbroideryOrnament /></div>

      <div className="hero-inner">
        <div className="hero-top-meta">
          <div className="availability-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Open to junior software roles</span>
          </div>
          <p className="hero-location mono-label">{PROFILE.location} · WAT (UTC+1)</p>
        </div>

        <div className="hero-stage">
          <div className="hero-name-block" aria-label="Onuoha Emmanuel">
            <motion.h1
              className="hero-surname"
              initial={{ y: 42, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: motionEnabled ? 0.85 : 0, ease: [0.4, 0, 0.2, 1] }}
            >
              ONUOHA
            </motion.h1>
            <motion.div
              className="hero-first-row"
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: motionEnabled ? 0.85 : 0, delay: motionEnabled ? 0.12 : 0 }}
            >
              <span className="hero-first-name">Emmanuel</span>
            </motion.div>
          </div>

          <div className="hero-portrait-zone">
            <div className="portrait-frame-holder">
              <div className="portrait-arch-outline" aria-hidden="true" />
              <div className="portrait-arch-frame">
                <SilkPortrait ref={portraitRef} src={portraitUrl} alt="Onuoha Emmanuel wearing a burgundy embroidered agbada and white cap" onRipple={onPortraitRipple} />
              </div>
            </div>
            <div className="portrait-caption">
              <span className="mono-label">THE ENGINEER BEHIND THE SYSTEMS</span>
              <button
                type="button"
                className="ripple-trigger-btn"
                onClick={() => portraitRef.current?.ripple()}
                aria-label="Send another ripple through the portrait"
                data-cursor="Ripple"
              >
                <RotateCw size={14} aria-hidden="true" />
                <span>Send a ripple</span>
              </button>
            </div>
          </div>

          <div className="hero-intro-block">
            <p className="hero-kicker mono-label">SOFTWARE DEVELOPER · NIGERIA</p>
            <h2 className="hero-statement">
              Crafting systems with <em>structure,</em><br />interfaces with <em>feeling.</em>
            </h2>
            <p className="hero-summary">
              Full-stack and backend developer and Computer Science graduate building web platforms, REST APIs and practical software—currently contributing across two engineering roles in Nigeria.
            </p>

            <div className="hero-specialty">
              <span className="mono-label">FOCUS</span>
              <button
                type="button"
                className="specialty-cycle"
                onClick={() => { setRoleIndex((i) => (i + 1) % HERO_ROLES.length); playSound('hover') }}
                aria-label={`Current focus ${HERO_ROLES[roleIndex]}. Click to show next focus.`}
                data-cursor="Next"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_ROLES[roleIndex]}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {HERO_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="hero-cta-row">
              <Magnetic>
                <button type="button" className="pill-btn pill-gold" onClick={() => { playSound('click'); scrollTo('#work') }} data-cursor="Enter">
                  <SplitText>Enter the studio</SplitText>
                  <ArrowDown size={16} aria-hidden="true" />
                </button>
              </Magnetic>
              <a href={PROFILE.cvUrl} download="Onuoha-Emmanuel-CV.pdf" className="hero-cv-link underline-grow" data-cursor="Save PDF">
                <Download size={15} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <button type="button" className="scroll-cue" onClick={() => { playSound('click'); scrollTo('#work') }} data-cursor="Scroll">
            <span className="scroll-thread" aria-hidden="true" />
            <span className="mono-label">SCROLL TO AWAKEN</span>
          </button>
          <p className="hero-stack-line mono-label">PYTHON · JAVASCRIPT · SQL · NODE.JS · REST APIS</p>
          <SealButton
            size="sm"
            tone="gold"
            text="SELECTED WORK · SIX PROJECTS · OPEN CASE · "
            onClick={() => scrollTo('#work')}
          />
        </div>
      </div>
    </section>
  )
}
