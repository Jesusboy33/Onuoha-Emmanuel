import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useStudio } from '@/context/StudioContext'

export function SplitText({ children }: { children: string }) {
  return (
    <span className="split-text">
      <span className="split-text-back">{children}</span>
      <span className="split-text-front" aria-hidden="true">{children}</span>
    </span>
  )
}

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className = '', strength = 0.22 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { motionEnabled } = useStudio()

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled || !ref.current || e.pointerType === 'touch') return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0,0,0)'
  }

  return (
    <div ref={ref} className={`magnetic ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  )
}

interface SealButtonProps {
  text?: string
  label?: string
  onClick: () => void
  tone?: 'gold' | 'wine' | 'light'
  size?: 'sm' | 'md' | 'lg'
}

export function SealButton({
  text = 'EXPLORE SELECTED WORK · TOUCH TO OPEN · ',
  label = 'Explore selected work',
  onClick,
  tone = 'gold',
  size = 'md',
}: SealButtonProps) {
  const id = useId().replace(/:/g, '')
  const { playSound } = useStudio()

  return (
    <button
      type="button"
      className={`seal-btn seal-${tone} seal-${size}`}
      onClick={() => { playSound('open'); onClick() }}
      onPointerEnter={() => playSound('hover')}
      aria-label={label}
      data-cursor="Open"
    >
      <svg viewBox="0 0 160 160" className="seal-svg" aria-hidden="true">
        <defs>
          <path id={id} d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
        </defs>
        <circle cx="80" cy="80" r="77" className="seal-ring-outer" />
        <circle cx="80" cy="80" r="42" className="seal-ring-inner" />
        <g className="seal-text-spin">
          <text className="seal-circle-text">
            <textPath href={`#${id}`} startOffset="0%">{text}</textPath>
          </text>
        </g>
      </svg>
      <span className="seal-iris" aria-hidden="true">
        <ArrowUpRight size={size === 'lg' ? 28 : 22} strokeWidth={1.5} />
      </span>
    </button>
  )
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const { motionEnabled } = useStudio()

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    const pos = { x: -100, y: -100, rx: -100, ry: -100 }
    let raf = 0

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      setVisible(true)
      const target = e.target as HTMLElement | null
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null
      setLabel(cursorTarget?.dataset.cursor || '')
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    const loop = () => {
      const ease = motionEnabled ? 0.18 : 1
      pos.rx += (pos.x - pos.rx) * ease
      pos.ry += (pos.y - pos.ry) * ease
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [motionEnabled])

  return (
    <div className={`custom-cursor ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <div ref={ringRef} className={`cursor-ring ${label ? 'has-label' : ''} ${pressed ? 'is-pressed' : ''}`}>
        {label && <span>{label}</span>}
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  )
}
