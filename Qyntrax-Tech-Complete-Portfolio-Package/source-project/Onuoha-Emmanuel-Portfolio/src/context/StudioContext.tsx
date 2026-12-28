import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type Lenis from 'lenis'

type SoundKind = 'hover' | 'click' | 'open' | 'ripple' | 'success'

interface StudioContextValue {
  soundEnabled: boolean
  toggleSound: () => void
  playSound: (kind: SoundKind) => void
  motionEnabled: boolean
  toggleMotion: () => void
  lenisRef: { current: Lenis | null }
  scrollTo: (target: string | number) => void
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const audioRef = useRef<AudioContext | null>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const lastHoverRef = useRef(0)

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'full' : 'calm'
  }, [motionEnabled])

  const tone = useCallback((freq: number, duration: number, gainValue: number, delay = 0, type: OscillatorType = 'sine') => {
    const ctx = audioRef.current
    if (!ctx) return
    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.985, start + duration)
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.018)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.02)
  }, [])

  const playSound = useCallback((kind: SoundKind) => {
    if (!soundEnabled || !audioRef.current) return
    if (audioRef.current.state === 'suspended') void audioRef.current.resume()
    const now = performance.now()
    if (kind === 'hover') {
      if (now - lastHoverRef.current < 85) return
      lastHoverRef.current = now
      tone(587.33, 0.16, 0.025)
    } else if (kind === 'click') {
      tone(440, 0.2, 0.045)
      tone(659.25, 0.26, 0.03, 0.035)
    } else if (kind === 'open') {
      tone(293.66, 0.5, 0.055)
      tone(440, 0.55, 0.04, 0.07)
      tone(587.33, 0.65, 0.03, 0.14)
    } else if (kind === 'ripple') {
      tone(196, 0.9, 0.07, 0, 'triangle')
      tone(392, 0.8, 0.04, 0.05)
      tone(587.33, 0.75, 0.025, 0.12)
    } else {
      tone(523.25, 0.3, 0.04)
      tone(659.25, 0.35, 0.04, 0.07)
      tone(783.99, 0.45, 0.035, 0.14)
    }
  }, [soundEnabled, tone])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      if (next) {
        if (!audioRef.current) {
          const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
          audioRef.current = new AudioContextClass()
        }
        void audioRef.current.resume()
        setTimeout(() => {
          tone(392, 0.35, 0.05)
          tone(587.33, 0.45, 0.04, 0.08)
          tone(783.99, 0.55, 0.03, 0.16)
        }, 20)
      }
      return next
    })
  }, [tone])

  const toggleMotion = useCallback(() => {
    setMotionEnabled((prev) => !prev)
  }, [])

  const scrollTo = useCallback((target: string | number) => {
    const lenis = lenisRef.current
    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { duration: motionEnabled ? 1.1 : 0 })
      else window.scrollTo({ top: target, behavior: motionEnabled ? 'smooth' : 'auto' })
      return
    }
    const el = document.querySelector(target)
    if (!el) return
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72, duration: motionEnabled ? 1.2 : 0 })
    else {
      const y = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: y, behavior: motionEnabled ? 'smooth' : 'auto' })
    }
  }, [motionEnabled])

  const value = useMemo(() => ({
    soundEnabled,
    toggleSound,
    playSound,
    motionEnabled,
    toggleMotion,
    lenisRef,
    scrollTo,
  }), [soundEnabled, toggleSound, playSound, motionEnabled, toggleMotion, scrollTo])

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const ctx = useContext(StudioContext)
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider')
  return ctx
}
