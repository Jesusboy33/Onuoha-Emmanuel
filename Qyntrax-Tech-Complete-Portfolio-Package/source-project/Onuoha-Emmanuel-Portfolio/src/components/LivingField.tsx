import { useEffect, useRef } from 'react'
import { useStudio } from '@/context/StudioContext'

export function HeroThreads() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { motionEnabled } = useStudio()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1
    const pointer = { x: -1000, y: -1000, tx: -1000, ty: -1000 }
    const sparks: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - rect.left
      pointer.ty = e.clientY - rect.top
    }
    const onLeave = () => { pointer.tx = -1000; pointer.ty = -1000 }
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.2
        const speed = 0.7 + Math.random() * 2.4
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, size: 1 + Math.random() * 2 })
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    canvas.parentElement?.addEventListener('pointerdown', onDown)

    let t = 0
    const draw = () => {
      t += motionEnabled ? 0.008 : 0
      pointer.x += (pointer.tx - pointer.x) * 0.08
      pointer.y += (pointer.ty - pointer.y) * 0.08
      ctx.clearRect(0, 0, width, height)

      const lines = 7
      for (let j = 0; j < lines; j++) {
        const baseY = height * (0.16 + j * 0.115)
        ctx.beginPath()
        for (let x = -40; x <= width + 40; x += 32) {
          const dx = x - pointer.x
          const influence = Math.exp(-(dx * dx) / 65000)
          const pull = (pointer.y - baseY) * influence * 0.42
          const wave = Math.sin(x * 0.0045 + t * (1 + j * 0.1) + j * 0.9) * (28 + j * 3)
          const y = baseY + wave + pull
          if (x === -40) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = j % 2 === 0 ? 'rgba(207,196,129,0.13)' : 'rgba(238,234,229,0.075)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx * (motionEnabled ? 1 : 0.2)
        s.y += s.vy * (motionEnabled ? 1 : 0.2)
        s.vx *= 0.97
        s.vy *= 0.97
        s.life -= motionEnabled ? 0.018 : 0.08
        if (s.life <= 0) {
          sparks.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(207,196,129,${s.life * 0.75})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      canvas.parentElement?.removeEventListener('pointerdown', onDown)
    }
  }, [motionEnabled])

  return <canvas ref={canvasRef} className="hero-threads" aria-hidden="true" />
}

export function TouchBlooms() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { motionEnabled } = useStudio()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    const blooms: { x: number; y: number; life: number }[] = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const down = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select')) return
      blooms.push({ x: e.clientX, y: e.clientY, life: 1 })
      if (blooms.length > 10) blooms.shift()
    }
    window.addEventListener('pointerdown', down, { passive: true })

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i]
        b.life -= motionEnabled ? 0.026 : 0.12
        if (b.life <= 0) { blooms.splice(i, 1); continue }
        const progress = 1 - b.life
        const r = 8 + progress * 68
        ctx.beginPath()
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(207, 178, 102, ${b.life * 0.42})`
        ctx.lineWidth = 1.2
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(b.x, b.y, r * 0.55, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(117, 21, 69, ${b.life * 0.2})`
        ctx.stroke()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', down)
    }
  }, [motionEnabled])

  return <canvas ref={ref} className="touch-blooms" aria-hidden="true" />
}
